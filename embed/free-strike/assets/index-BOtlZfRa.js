(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2023 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const mo="160",Mc=0,Bo=1,yc=2,Ml=1,yl=2,Cn=3,qn=0,qe=1,fn=2,Hn=0,Ci=1,ko=2,Go=3,Ho=4,Sc=5,ei=100,Ec=101,wc=102,Vo=103,Wo=104,bc=200,Tc=201,Ac=202,Rc=203,eo=204,no=205,Cc=206,Lc=207,Pc=208,Dc=209,Uc=210,Ic=211,Nc=212,Oc=213,Fc=214,zc=0,Bc=1,kc=2,Ws=3,Gc=4,Hc=5,Vc=6,Wc=7,Sl=0,Xc=1,qc=2,Vn=0,Yc=1,$c=2,Kc=3,El=4,Jc=5,jc=6,wl=300,Pi=301,Di=302,io=303,so=304,er=306,Xs=1e3,pn=1001,ts=1002,We=1003,Xo=1004,vr=1005,an=1006,Zc=1007,es=1008,Wn=1009,Qc=1010,th=1011,go=1012,bl=1013,kn=1014,Gn=1015,ns=1016,Tl=1017,Al=1018,ri=1020,eh=1021,mn=1023,nh=1024,ih=1025,oi=1026,Ui=1027,sh=1028,Rl=1029,rh=1030,Cl=1031,Ll=1033,_r=33776,xr=33777,Mr=33778,yr=33779,qo=35840,Yo=35841,$o=35842,Ko=35843,Pl=36196,Jo=37492,jo=37496,Zo=37808,Qo=37809,ta=37810,ea=37811,na=37812,ia=37813,sa=37814,ra=37815,oa=37816,aa=37817,la=37818,ca=37819,ha=37820,da=37821,Sr=36492,ua=36494,fa=36495,oh=36283,pa=36284,ma=36285,ga=36286,Dl=3e3,ai=3001,ah=3200,lh=3201,Ul=0,ch=1,ln="",Ee="srgb",Dn="srgb-linear",vo="display-p3",nr="display-p3-linear",qs="linear",ve="srgb",Ys="rec709",$s="p3",hi=7680,va=519,hh=512,dh=513,uh=514,Il=515,fh=516,ph=517,mh=518,gh=519,_a=35044,xa="300 es",ro=1035,Ln=2e3,Ks=2001;class Oi{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}}const Oe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Er=Math.PI/180,Js=180/Math.PI;function os(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Oe[i&255]+Oe[i>>8&255]+Oe[i>>16&255]+Oe[i>>24&255]+"-"+Oe[t&255]+Oe[t>>8&255]+"-"+Oe[t>>16&15|64]+Oe[t>>24&255]+"-"+Oe[e&63|128]+Oe[e>>8&255]+"-"+Oe[e>>16&255]+Oe[e>>24&255]+Oe[n&255]+Oe[n>>8&255]+Oe[n>>16&255]+Oe[n>>24&255]).toLowerCase()}function Ie(i,t,e){return Math.max(t,Math.min(e,i))}function vh(i,t){return(i%t+t)%t}function wr(i,t,e){return(1-e)*i+e*t}function Ma(i){return(i&i-1)===0&&i!==0}function oo(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Vi(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ke(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}class Dt{constructor(t=0,e=0){Dt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ie(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class se{constructor(t,e,n,s,r,a,o,l,c){se.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],p=n[2],m=n[5],g=n[8],v=s[0],u=s[3],f=s[6],y=s[1],_=s[4],R=s[7],C=s[2],w=s[5],b=s[8];return r[0]=a*v+o*y+l*C,r[3]=a*u+o*_+l*w,r[6]=a*f+o*R+l*b,r[1]=c*v+h*y+d*C,r[4]=c*u+h*_+d*w,r[7]=c*f+h*R+d*b,r[2]=p*v+m*y+g*C,r[5]=p*u+m*_+g*w,r[8]=p*f+m*R+g*b,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,p=o*l-h*r,m=c*r-a*l,g=e*d+n*p+s*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=d*v,t[1]=(s*c-h*n)*v,t[2]=(o*n-s*a)*v,t[3]=p*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-o*e)*v,t[6]=m*v,t[7]=(n*l-c*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(br.makeScale(t,e)),this}rotate(t){return this.premultiply(br.makeRotation(-t)),this}translate(t,e){return this.premultiply(br.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const br=new se;function Nl(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function is(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function _h(){const i=is("canvas");return i.style.display="block",i}const ya={};function ji(i){i in ya||(ya[i]=!0,console.warn(i))}const Sa=new se().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Ea=new se().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),hs={[Dn]:{transfer:qs,primaries:Ys,toReference:i=>i,fromReference:i=>i},[Ee]:{transfer:ve,primaries:Ys,toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[nr]:{transfer:qs,primaries:$s,toReference:i=>i.applyMatrix3(Ea),fromReference:i=>i.applyMatrix3(Sa)},[vo]:{transfer:ve,primaries:$s,toReference:i=>i.convertSRGBToLinear().applyMatrix3(Ea),fromReference:i=>i.applyMatrix3(Sa).convertLinearToSRGB()}},xh=new Set([Dn,nr]),fe={enabled:!0,_workingColorSpace:Dn,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!xh.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,t,e){if(this.enabled===!1||t===e||!t||!e)return i;const n=hs[t].toReference,s=hs[e].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,t){return this.convert(i,this._workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this._workingColorSpace)},getPrimaries:function(i){return hs[i].primaries},getTransfer:function(i){return i===ln?qs:hs[i].transfer}};function Li(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Tr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let di;class Ol{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{di===void 0&&(di=is("canvas")),di.width=t.width,di.height=t.height;const n=di.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=di}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=is("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Li(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Li(e[n]/255)*255):e[n]=Li(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Mh=0;class Fl{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Mh++}),this.uuid=os(),this.data=t,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ar(s[a].image)):r.push(Ar(s[a]))}else r=Ar(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function Ar(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ol.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let yh=0;class Ye extends Oi{constructor(t=Ye.DEFAULT_IMAGE,e=Ye.DEFAULT_MAPPING,n=pn,s=pn,r=an,a=es,o=mn,l=Wn,c=Ye.DEFAULT_ANISOTROPY,h=ln){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:yh++}),this.uuid=os(),this.name="",this.source=new Fl(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Dt(0,0),this.repeat=new Dt(1,1),this.center=new Dt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new se,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(ji("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===ai?Ee:ln),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==wl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Xs:t.x=t.x-Math.floor(t.x);break;case pn:t.x=t.x<0?0:1;break;case ts:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Xs:t.y=t.y-Math.floor(t.y);break;case pn:t.y=t.y<0?0:1;break;case ts:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return ji("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===Ee?ai:Dl}set encoding(t){ji("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=t===ai?Ee:ln}}Ye.DEFAULT_IMAGE=null;Ye.DEFAULT_MAPPING=wl;Ye.DEFAULT_ANISOTROPY=1;class ye{constructor(t=0,e=0,n=0,s=1){ye.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const l=t.elements,c=l[0],h=l[4],d=l[8],p=l[1],m=l[5],g=l[9],v=l[2],u=l[6],f=l[10];if(Math.abs(h-p)<.01&&Math.abs(d-v)<.01&&Math.abs(g-u)<.01){if(Math.abs(h+p)<.1&&Math.abs(d+v)<.1&&Math.abs(g+u)<.1&&Math.abs(c+m+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const _=(c+1)/2,R=(m+1)/2,C=(f+1)/2,w=(h+p)/4,b=(d+v)/4,B=(g+u)/4;return _>R&&_>C?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=w/n,r=b/n):R>C?R<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(R),n=w/s,r=B/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=b/r,s=B/r),this.set(n,s,r,e),this}let y=Math.sqrt((u-g)*(u-g)+(d-v)*(d-v)+(p-h)*(p-h));return Math.abs(y)<.001&&(y=1),this.x=(u-g)/y,this.y=(d-v)/y,this.z=(p-h)/y,this.w=Math.acos((c+m+f-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Sh extends Oi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ye(0,0,t,e),this.scissorTest=!1,this.viewport=new ye(0,0,t,e);const s={width:t,height:e,depth:1};n.encoding!==void 0&&(ji("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===ai?Ee:ln),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:an,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new Ye(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(t,e,n=1){(this.width!==t||this.height!==e||this.depth!==n)&&(this.width=t,this.height=e,this.depth=n,this.texture.image.width=t,this.texture.image.height=e,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.texture=t.texture.clone(),this.texture.isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Fl(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class li extends Sh{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class zl extends Ye{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=We,this.minFilter=We,this.wrapR=pn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Eh extends Ye{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=We,this.minFilter=We,this.wrapR=pn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class as{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3];const p=r[a+0],m=r[a+1],g=r[a+2],v=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d;return}if(o===1){t[e+0]=p,t[e+1]=m,t[e+2]=g,t[e+3]=v;return}if(d!==v||l!==p||c!==m||h!==g){let u=1-o;const f=l*p+c*m+h*g+d*v,y=f>=0?1:-1,_=1-f*f;if(_>Number.EPSILON){const C=Math.sqrt(_),w=Math.atan2(C,f*y);u=Math.sin(u*w)/C,o=Math.sin(o*w)/C}const R=o*y;if(l=l*u+p*R,c=c*u+m*R,h=h*u+g*R,d=d*u+v*R,u===1-o){const C=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=C,c*=C,h*=C,d*=C}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,a){const o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[a],p=r[a+1],m=r[a+2],g=r[a+3];return t[e]=o*g+h*d+l*m-c*p,t[e+1]=l*g+h*p+c*d-o*m,t[e+2]=c*g+h*m+o*p-l*d,t[e+3]=h*g-o*d-l*p-c*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),d=o(r/2),p=l(n/2),m=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=p*h*d+c*m*g,this._y=c*m*d-p*h*g,this._z=c*h*g+p*m*d,this._w=c*h*d-p*m*g;break;case"YXZ":this._x=p*h*d+c*m*g,this._y=c*m*d-p*h*g,this._z=c*h*g-p*m*d,this._w=c*h*d+p*m*g;break;case"ZXY":this._x=p*h*d-c*m*g,this._y=c*m*d+p*h*g,this._z=c*h*g+p*m*d,this._w=c*h*d-p*m*g;break;case"ZYX":this._x=p*h*d-c*m*g,this._y=c*m*d+p*h*g,this._z=c*h*g-p*m*d,this._w=c*h*d+p*m*g;break;case"YZX":this._x=p*h*d+c*m*g,this._y=c*m*d+p*h*g,this._z=c*h*g-p*m*d,this._w=c*h*d-p*m*g;break;case"XZY":this._x=p*h*d-c*m*g,this._y=c*m*d-p*h*g,this._z=c*h*g+p*m*d,this._w=c*h*d+p*m*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],p=n+o+d;if(p>0){const m=.5/Math.sqrt(p+1);this._w=.25/m,this._x=(h-l)*m,this._y=(r-c)*m,this._z=(a-s)*m}else if(n>o&&n>d){const m=2*Math.sqrt(1+n-o-d);this._w=(h-l)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+c)/m}else if(o>d){const m=2*Math.sqrt(1+o-n-d);this._w=(r-c)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(l+h)/m}else{const m=2*Math.sqrt(1+d-n-o);this._w=(a-s)/m,this._x=(r+c)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ie(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,a=this._w;let o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const m=1-e;return this._w=m*a+e*this._w,this._x=m*n+e*this._x,this._y=m*s+e*this._y,this._z=m*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),d=Math.sin((1-e)*h)/c,p=Math.sin(e*h)/c;return this._w=a*d+this._w*p,this._x=n*d+this._x*p,this._y=s*d+this._y*p,this._z=r*d+this._z*p,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=Math.random(),e=Math.sqrt(1-t),n=Math.sqrt(t),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(e*Math.cos(s),n*Math.sin(r),n*Math.cos(r),e*Math.sin(s))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class D{constructor(t=0,e=0,n=0){D.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(wa.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(wa.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),d=2*(r*n-a*e);return this.x=e+l*c+a*d-o*h,this.y=n+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Rr.copy(this).projectOnVector(t),this.sub(Rr)}reflect(t){return this.sub(Rr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ie(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=(Math.random()-.5)*2,e=Math.random()*Math.PI*2,n=Math.sqrt(1-t**2);return this.x=n*Math.cos(e),this.y=n*Math.sin(e),this.z=t,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Rr=new D,wa=new as;class Fi{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(cn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(cn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=cn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,cn):cn.fromBufferAttribute(r,a),cn.applyMatrix4(t.matrixWorld),this.expandByPoint(cn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ds.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ds.copy(n.boundingBox)),ds.applyMatrix4(t.matrixWorld),this.union(ds)}const s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,cn),cn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Wi),us.subVectors(this.max,Wi),ui.subVectors(t.a,Wi),fi.subVectors(t.b,Wi),pi.subVectors(t.c,Wi),In.subVectors(fi,ui),Nn.subVectors(pi,fi),Kn.subVectors(ui,pi);let e=[0,-In.z,In.y,0,-Nn.z,Nn.y,0,-Kn.z,Kn.y,In.z,0,-In.x,Nn.z,0,-Nn.x,Kn.z,0,-Kn.x,-In.y,In.x,0,-Nn.y,Nn.x,0,-Kn.y,Kn.x,0];return!Cr(e,ui,fi,pi,us)||(e=[1,0,0,0,1,0,0,0,1],!Cr(e,ui,fi,pi,us))?!1:(fs.crossVectors(In,Nn),e=[fs.x,fs.y,fs.z],Cr(e,ui,fi,pi,us))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,cn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(cn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(En[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),En[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),En[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),En[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),En[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),En[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),En[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),En[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(En),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const En=[new D,new D,new D,new D,new D,new D,new D,new D],cn=new D,ds=new Fi,ui=new D,fi=new D,pi=new D,In=new D,Nn=new D,Kn=new D,Wi=new D,us=new D,fs=new D,Jn=new D;function Cr(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Jn.fromArray(i,r);const o=s.x*Math.abs(Jn.x)+s.y*Math.abs(Jn.y)+s.z*Math.abs(Jn.z),l=t.dot(Jn),c=e.dot(Jn),h=n.dot(Jn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const wh=new Fi,Xi=new D,Lr=new D;class ir{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):wh.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Xi.subVectors(t,this.center);const e=Xi.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Xi,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Lr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Xi.copy(t.center).add(Lr)),this.expandByPoint(Xi.copy(t.center).sub(Lr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const wn=new D,Pr=new D,ps=new D,On=new D,Dr=new D,ms=new D,Ur=new D;class _o{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,wn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=wn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(wn.copy(this.origin).addScaledVector(this.direction,e),wn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Pr.copy(t).add(e).multiplyScalar(.5),ps.copy(e).sub(t).normalize(),On.copy(this.origin).sub(Pr);const r=t.distanceTo(e)*.5,a=-this.direction.dot(ps),o=On.dot(this.direction),l=-On.dot(ps),c=On.lengthSq(),h=Math.abs(1-a*a);let d,p,m,g;if(h>0)if(d=a*l-o,p=a*o-l,g=r*h,d>=0)if(p>=-g)if(p<=g){const v=1/h;d*=v,p*=v,m=d*(d+a*p+2*o)+p*(a*d+p+2*l)+c}else p=r,d=Math.max(0,-(a*p+o)),m=-d*d+p*(p+2*l)+c;else p=-r,d=Math.max(0,-(a*p+o)),m=-d*d+p*(p+2*l)+c;else p<=-g?(d=Math.max(0,-(-a*r+o)),p=d>0?-r:Math.min(Math.max(-r,-l),r),m=-d*d+p*(p+2*l)+c):p<=g?(d=0,p=Math.min(Math.max(-r,-l),r),m=p*(p+2*l)+c):(d=Math.max(0,-(a*r+o)),p=d>0?r:Math.min(Math.max(-r,-l),r),m=-d*d+p*(p+2*l)+c);else p=a>0?-r:r,d=Math.max(0,-(a*p+o)),m=-d*d+p*(p+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Pr).addScaledVector(ps,p),m}intersectSphere(t,e){wn.subVectors(t.center,this.origin);const n=wn.dot(this.direction),s=wn.dot(wn)-n*n,r=t.radius*t.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,p=this.origin;return c>=0?(n=(t.min.x-p.x)*c,s=(t.max.x-p.x)*c):(n=(t.max.x-p.x)*c,s=(t.min.x-p.x)*c),h>=0?(r=(t.min.y-p.y)*h,a=(t.max.y-p.y)*h):(r=(t.max.y-p.y)*h,a=(t.min.y-p.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-p.z)*d,l=(t.max.z-p.z)*d):(o=(t.max.z-p.z)*d,l=(t.min.z-p.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,wn)!==null}intersectTriangle(t,e,n,s,r){Dr.subVectors(e,t),ms.subVectors(n,t),Ur.crossVectors(Dr,ms);let a=this.direction.dot(Ur),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;On.subVectors(this.origin,t);const l=o*this.direction.dot(ms.crossVectors(On,ms));if(l<0)return null;const c=o*this.direction.dot(Dr.cross(On));if(c<0||l+c>a)return null;const h=-o*On.dot(Ur);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class be{constructor(t,e,n,s,r,a,o,l,c,h,d,p,m,g,v,u){be.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,d,p,m,g,v,u)}set(t,e,n,s,r,a,o,l,c,h,d,p,m,g,v,u){const f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=l,f[2]=c,f[6]=h,f[10]=d,f[14]=p,f[3]=m,f[7]=g,f[11]=v,f[15]=u,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new be().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/mi.setFromMatrixColumn(t,0).length(),r=1/mi.setFromMatrixColumn(t,1).length(),a=1/mi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){const p=a*h,m=a*d,g=o*h,v=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=m+g*c,e[5]=p-v*c,e[9]=-o*l,e[2]=v-p*c,e[6]=g+m*c,e[10]=a*l}else if(t.order==="YXZ"){const p=l*h,m=l*d,g=c*h,v=c*d;e[0]=p+v*o,e[4]=g*o-m,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=m*o-g,e[6]=v+p*o,e[10]=a*l}else if(t.order==="ZXY"){const p=l*h,m=l*d,g=c*h,v=c*d;e[0]=p-v*o,e[4]=-a*d,e[8]=g+m*o,e[1]=m+g*o,e[5]=a*h,e[9]=v-p*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const p=a*h,m=a*d,g=o*h,v=o*d;e[0]=l*h,e[4]=g*c-m,e[8]=p*c+v,e[1]=l*d,e[5]=v*c+p,e[9]=m*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const p=a*l,m=a*c,g=o*l,v=o*c;e[0]=l*h,e[4]=v-p*d,e[8]=g*d+m,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=m*d+g,e[10]=p-v*d}else if(t.order==="XZY"){const p=a*l,m=a*c,g=o*l,v=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=p*d+v,e[5]=a*h,e[9]=m*d-g,e[2]=g*d-m,e[6]=o*h,e[10]=v*d+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(bh,t,Th)}lookAt(t,e,n){const s=this.elements;return Ze.subVectors(t,e),Ze.lengthSq()===0&&(Ze.z=1),Ze.normalize(),Fn.crossVectors(n,Ze),Fn.lengthSq()===0&&(Math.abs(n.z)===1?Ze.x+=1e-4:Ze.z+=1e-4,Ze.normalize(),Fn.crossVectors(n,Ze)),Fn.normalize(),gs.crossVectors(Ze,Fn),s[0]=Fn.x,s[4]=gs.x,s[8]=Ze.x,s[1]=Fn.y,s[5]=gs.y,s[9]=Ze.y,s[2]=Fn.z,s[6]=gs.z,s[10]=Ze.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],p=n[9],m=n[13],g=n[2],v=n[6],u=n[10],f=n[14],y=n[3],_=n[7],R=n[11],C=n[15],w=s[0],b=s[4],B=s[8],x=s[12],T=s[1],H=s[5],$=s[9],ot=s[13],U=s[2],G=s[6],j=s[10],nt=s[14],Z=s[3],Q=s[7],rt=s[11],dt=s[15];return r[0]=a*w+o*T+l*U+c*Z,r[4]=a*b+o*H+l*G+c*Q,r[8]=a*B+o*$+l*j+c*rt,r[12]=a*x+o*ot+l*nt+c*dt,r[1]=h*w+d*T+p*U+m*Z,r[5]=h*b+d*H+p*G+m*Q,r[9]=h*B+d*$+p*j+m*rt,r[13]=h*x+d*ot+p*nt+m*dt,r[2]=g*w+v*T+u*U+f*Z,r[6]=g*b+v*H+u*G+f*Q,r[10]=g*B+v*$+u*j+f*rt,r[14]=g*x+v*ot+u*nt+f*dt,r[3]=y*w+_*T+R*U+C*Z,r[7]=y*b+_*H+R*G+C*Q,r[11]=y*B+_*$+R*j+C*rt,r[15]=y*x+_*ot+R*nt+C*dt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],p=t[10],m=t[14],g=t[3],v=t[7],u=t[11],f=t[15];return g*(+r*l*d-s*c*d-r*o*p+n*c*p+s*o*m-n*l*m)+v*(+e*l*m-e*c*p+r*a*p-s*a*m+s*c*h-r*l*h)+u*(+e*c*d-e*o*m-r*a*d+n*a*m+r*o*h-n*c*h)+f*(-s*o*h-e*l*d+e*o*p+s*a*d-n*a*p+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],p=t[10],m=t[11],g=t[12],v=t[13],u=t[14],f=t[15],y=d*u*c-v*p*c+v*l*m-o*u*m-d*l*f+o*p*f,_=g*p*c-h*u*c-g*l*m+a*u*m+h*l*f-a*p*f,R=h*v*c-g*d*c+g*o*m-a*v*m-h*o*f+a*d*f,C=g*d*l-h*v*l-g*o*p+a*v*p+h*o*u-a*d*u,w=e*y+n*_+s*R+r*C;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const b=1/w;return t[0]=y*b,t[1]=(v*p*r-d*u*r-v*s*m+n*u*m+d*s*f-n*p*f)*b,t[2]=(o*u*r-v*l*r+v*s*c-n*u*c-o*s*f+n*l*f)*b,t[3]=(d*l*r-o*p*r-d*s*c+n*p*c+o*s*m-n*l*m)*b,t[4]=_*b,t[5]=(h*u*r-g*p*r+g*s*m-e*u*m-h*s*f+e*p*f)*b,t[6]=(g*l*r-a*u*r-g*s*c+e*u*c+a*s*f-e*l*f)*b,t[7]=(a*p*r-h*l*r+h*s*c-e*p*c-a*s*m+e*l*m)*b,t[8]=R*b,t[9]=(g*d*r-h*v*r-g*n*m+e*v*m+h*n*f-e*d*f)*b,t[10]=(a*v*r-g*o*r+g*n*c-e*v*c-a*n*f+e*o*f)*b,t[11]=(h*o*r-a*d*r-h*n*c+e*d*c+a*n*m-e*o*m)*b,t[12]=C*b,t[13]=(h*v*s-g*d*s+g*n*p-e*v*p-h*n*u+e*d*u)*b,t[14]=(g*o*s-a*v*s-g*n*l+e*v*l+a*n*u-e*o*u)*b,t[15]=(a*d*s-h*o*s+h*n*l-e*d*l-a*n*p+e*o*p)*b,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,d=o+o,p=r*c,m=r*h,g=r*d,v=a*h,u=a*d,f=o*d,y=l*c,_=l*h,R=l*d,C=n.x,w=n.y,b=n.z;return s[0]=(1-(v+f))*C,s[1]=(m+R)*C,s[2]=(g-_)*C,s[3]=0,s[4]=(m-R)*w,s[5]=(1-(p+f))*w,s[6]=(u+y)*w,s[7]=0,s[8]=(g+_)*b,s[9]=(u-y)*b,s[10]=(1-(p+v))*b,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=mi.set(s[0],s[1],s[2]).length();const a=mi.set(s[4],s[5],s[6]).length(),o=mi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],hn.copy(this);const c=1/r,h=1/a,d=1/o;return hn.elements[0]*=c,hn.elements[1]*=c,hn.elements[2]*=c,hn.elements[4]*=h,hn.elements[5]*=h,hn.elements[6]*=h,hn.elements[8]*=d,hn.elements[9]*=d,hn.elements[10]*=d,e.setFromRotationMatrix(hn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=Ln){const l=this.elements,c=2*r/(e-t),h=2*r/(n-s),d=(e+t)/(e-t),p=(n+s)/(n-s);let m,g;if(o===Ln)m=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Ks)m=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Ln){const l=this.elements,c=1/(e-t),h=1/(n-s),d=1/(a-r),p=(e+t)*c,m=(n+s)*h;let g,v;if(o===Ln)g=(a+r)*d,v=-2*d;else if(o===Ks)g=r*d,v=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-p,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-m,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const mi=new D,hn=new be,bh=new D(0,0,0),Th=new D(1,1,1),Fn=new D,gs=new D,Ze=new D,ba=new be,Ta=new as;class sr{constructor(t=0,e=0,n=0,s=sr.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],p=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(Ie(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ie(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ie(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-d,m),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ie(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(p,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ie(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-Ie(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return ba.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ba,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ta.setFromEuler(this),this.setFromQuaternion(Ta,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}sr.DEFAULT_ORDER="XYZ";class xo{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Ah=0;const Aa=new D,gi=new as,bn=new be,vs=new D,qi=new D,Rh=new D,Ch=new as,Ra=new D(1,0,0),Ca=new D(0,1,0),La=new D(0,0,1),Lh={type:"added"},Ph={type:"removed"};class Re extends Oi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ah++}),this.uuid=os(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Re.DEFAULT_UP.clone();const t=new D,e=new sr,n=new as,s=new D(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new be},normalMatrix:{value:new se}}),this.matrix=new be,this.matrixWorld=new be,this.matrixAutoUpdate=Re.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Re.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new xo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return gi.setFromAxisAngle(t,e),this.quaternion.multiply(gi),this}rotateOnWorldAxis(t,e){return gi.setFromAxisAngle(t,e),this.quaternion.premultiply(gi),this}rotateX(t){return this.rotateOnAxis(Ra,t)}rotateY(t){return this.rotateOnAxis(Ca,t)}rotateZ(t){return this.rotateOnAxis(La,t)}translateOnAxis(t,e){return Aa.copy(t).applyQuaternion(this.quaternion),this.position.add(Aa.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ra,t)}translateY(t){return this.translateOnAxis(Ca,t)}translateZ(t){return this.translateOnAxis(La,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(bn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?vs.copy(t):vs.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),qi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?bn.lookAt(qi,vs,this.up):bn.lookAt(vs,qi,this.up),this.quaternion.setFromRotationMatrix(bn),s&&(bn.extractRotation(s.matrixWorld),gi.setFromRotationMatrix(bn),this.quaternion.premultiply(gi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(Lh)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Ph)),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),bn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),bn.multiply(t.parent.matrixWorld)),t.applyMatrix4(bn),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qi,t,Rh),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qi,Ch,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++){const r=e[n];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++){const o=s[r];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),p=a(t.skeletons),m=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),p.length>0&&(n.skeletons=p),m.length>0&&(n.animations=m),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}Re.DEFAULT_UP=new D(0,1,0);Re.DEFAULT_MATRIX_AUTO_UPDATE=!0;Re.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const dn=new D,Tn=new D,Ir=new D,An=new D,vi=new D,_i=new D,Pa=new D,Nr=new D,Or=new D,Fr=new D;let _s=!1;class un{constructor(t=new D,e=new D,n=new D){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),dn.subVectors(t,e),s.cross(dn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){dn.subVectors(s,e),Tn.subVectors(n,e),Ir.subVectors(t,e);const a=dn.dot(dn),o=dn.dot(Tn),l=dn.dot(Ir),c=Tn.dot(Tn),h=Tn.dot(Ir),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;const p=1/d,m=(c*l-o*h)*p,g=(a*h-o*l)*p;return r.set(1-m-g,g,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,An)===null?!1:An.x>=0&&An.y>=0&&An.x+An.y<=1}static getUV(t,e,n,s,r,a,o,l){return _s===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),_s=!0),this.getInterpolation(t,e,n,s,r,a,o,l)}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,An)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,An.x),l.addScaledVector(a,An.y),l.addScaledVector(o,An.z),l)}static isFrontFacing(t,e,n,s){return dn.subVectors(n,e),Tn.subVectors(t,e),dn.cross(Tn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return dn.subVectors(this.c,this.b),Tn.subVectors(this.a,this.b),dn.cross(Tn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return un.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return un.getBarycoord(t,this.a,this.b,this.c,e)}getUV(t,e,n,s,r){return _s===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),_s=!0),un.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}getInterpolation(t,e,n,s,r){return un.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return un.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return un.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let a,o;vi.subVectors(s,n),_i.subVectors(r,n),Nr.subVectors(t,n);const l=vi.dot(Nr),c=_i.dot(Nr);if(l<=0&&c<=0)return e.copy(n);Or.subVectors(t,s);const h=vi.dot(Or),d=_i.dot(Or);if(h>=0&&d<=h)return e.copy(s);const p=l*d-h*c;if(p<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(vi,a);Fr.subVectors(t,r);const m=vi.dot(Fr),g=_i.dot(Fr);if(g>=0&&m<=g)return e.copy(r);const v=m*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(_i,o);const u=h*g-m*d;if(u<=0&&d-h>=0&&m-g>=0)return Pa.subVectors(r,s),o=(d-h)/(d-h+(m-g)),e.copy(s).addScaledVector(Pa,o);const f=1/(u+v+p);return a=v*f,o=p*f,e.copy(n).addScaledVector(vi,a).addScaledVector(_i,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Bl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},zn={h:0,s:0,l:0},xs={h:0,s:0,l:0};function zr(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class ne{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ee){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,fe.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=fe.workingColorSpace){return this.r=t,this.g=e,this.b=n,fe.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=fe.workingColorSpace){if(t=vh(t,1),e=Ie(e,0,1),n=Ie(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=zr(a,r,t+1/3),this.g=zr(a,r,t),this.b=zr(a,r,t-1/3)}return fe.toWorkingColorSpace(this,s),this}setStyle(t,e=Ee){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ee){const n=Bl[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Li(t.r),this.g=Li(t.g),this.b=Li(t.b),this}copyLinearToSRGB(t){return this.r=Tr(t.r),this.g=Tr(t.g),this.b=Tr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ee){return fe.fromWorkingColorSpace(Fe.copy(this),t),Math.round(Ie(Fe.r*255,0,255))*65536+Math.round(Ie(Fe.g*255,0,255))*256+Math.round(Ie(Fe.b*255,0,255))}getHexString(t=Ee){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=fe.workingColorSpace){fe.fromWorkingColorSpace(Fe.copy(this),e);const n=Fe.r,s=Fe.g,r=Fe.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=fe.workingColorSpace){return fe.fromWorkingColorSpace(Fe.copy(this),e),t.r=Fe.r,t.g=Fe.g,t.b=Fe.b,t}getStyle(t=Ee){fe.fromWorkingColorSpace(Fe.copy(this),t);const e=Fe.r,n=Fe.g,s=Fe.b;return t!==Ee?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(zn),this.setHSL(zn.h+t,zn.s+e,zn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(zn),t.getHSL(xs);const n=wr(zn.h,xs.h,e),s=wr(zn.s,xs.s,e),r=wr(zn.l,xs.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Fe=new ne;ne.NAMES=Bl;let Dh=0;class zi extends Oi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Dh++}),this.uuid=os(),this.name="",this.type="Material",this.blending=Ci,this.side=qn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=eo,this.blendDst=no,this.blendEquation=ei,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ne(0,0,0),this.blendAlpha=0,this.depthFunc=Ws,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=va,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=hi,this.stencilZFail=hi,this.stencilZPass=hi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ci&&(n.blending=this.blending),this.side!==qn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==eo&&(n.blendSrc=this.blendSrc),this.blendDst!==no&&(n.blendDst=this.blendDst),this.blendEquation!==ei&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ws&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==va&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==hi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==hi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==hi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(e){const r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class de extends zi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Sl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ce=new D,Ms=new Dt;class tn{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=_a,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Gn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ms.fromBufferAttribute(this,e),Ms.applyMatrix3(t),this.setXY(e,Ms.x,Ms.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.applyMatrix3(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.applyMatrix4(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.applyNormalMatrix(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.transformDirection(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Vi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ke(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Vi(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ke(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Vi(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ke(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Vi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ke(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Vi(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ke(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ke(e,this.array),n=Ke(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Ke(e,this.array),n=Ke(n,this.array),s=Ke(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Ke(e,this.array),n=Ke(n,this.array),s=Ke(s,this.array),r=Ke(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==_a&&(t.usage=this.usage),t}}class kl extends tn{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Gl extends tn{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class _e extends tn{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Uh=0;const nn=new be,Br=new Re,xi=new D,Qe=new Fi,Yi=new Fi,Ue=new D;class $e extends Oi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Uh++}),this.uuid=os(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Nl(t)?Gl:kl)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new se().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return nn.makeRotationFromQuaternion(t),this.applyMatrix4(nn),this}rotateX(t){return nn.makeRotationX(t),this.applyMatrix4(nn),this}rotateY(t){return nn.makeRotationY(t),this.applyMatrix4(nn),this}rotateZ(t){return nn.makeRotationZ(t),this.applyMatrix4(nn),this}translate(t,e,n){return nn.makeTranslation(t,e,n),this.applyMatrix4(nn),this}scale(t,e,n){return nn.makeScale(t,e,n),this.applyMatrix4(nn),this}lookAt(t){return Br.lookAt(t),Br.updateMatrix(),this.applyMatrix4(Br.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(xi).negate(),this.translate(xi.x,xi.y,xi.z),this}setFromPoints(t){const e=[];for(let n=0,s=t.length;n<s;n++){const r=t[n];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new _e(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Fi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];Qe.setFromBufferAttribute(r),this.morphTargetsRelative?(Ue.addVectors(this.boundingBox.min,Qe.min),this.boundingBox.expandByPoint(Ue),Ue.addVectors(this.boundingBox.max,Qe.max),this.boundingBox.expandByPoint(Ue)):(this.boundingBox.expandByPoint(Qe.min),this.boundingBox.expandByPoint(Qe.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ir);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new D,1/0);return}if(t){const n=this.boundingSphere.center;if(Qe.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];Yi.setFromBufferAttribute(o),this.morphTargetsRelative?(Ue.addVectors(Qe.min,Yi.min),Qe.expandByPoint(Ue),Ue.addVectors(Qe.max,Yi.max),Qe.expandByPoint(Ue)):(Qe.expandByPoint(Yi.min),Qe.expandByPoint(Yi.max))}Qe.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Ue.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ue));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ue.fromBufferAttribute(o,c),l&&(xi.fromBufferAttribute(t,c),Ue.add(xi)),s=Math.max(s,n.distanceToSquared(Ue))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.array,s=e.position.array,r=e.normal.array,a=e.uv.array,o=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new tn(new Float32Array(4*o),4));const l=this.getAttribute("tangent").array,c=[],h=[];for(let T=0;T<o;T++)c[T]=new D,h[T]=new D;const d=new D,p=new D,m=new D,g=new Dt,v=new Dt,u=new Dt,f=new D,y=new D;function _(T,H,$){d.fromArray(s,T*3),p.fromArray(s,H*3),m.fromArray(s,$*3),g.fromArray(a,T*2),v.fromArray(a,H*2),u.fromArray(a,$*2),p.sub(d),m.sub(d),v.sub(g),u.sub(g);const ot=1/(v.x*u.y-u.x*v.y);isFinite(ot)&&(f.copy(p).multiplyScalar(u.y).addScaledVector(m,-v.y).multiplyScalar(ot),y.copy(m).multiplyScalar(v.x).addScaledVector(p,-u.x).multiplyScalar(ot),c[T].add(f),c[H].add(f),c[$].add(f),h[T].add(y),h[H].add(y),h[$].add(y))}let R=this.groups;R.length===0&&(R=[{start:0,count:n.length}]);for(let T=0,H=R.length;T<H;++T){const $=R[T],ot=$.start,U=$.count;for(let G=ot,j=ot+U;G<j;G+=3)_(n[G+0],n[G+1],n[G+2])}const C=new D,w=new D,b=new D,B=new D;function x(T){b.fromArray(r,T*3),B.copy(b);const H=c[T];C.copy(H),C.sub(b.multiplyScalar(b.dot(H))).normalize(),w.crossVectors(B,H);const ot=w.dot(h[T])<0?-1:1;l[T*4]=C.x,l[T*4+1]=C.y,l[T*4+2]=C.z,l[T*4+3]=ot}for(let T=0,H=R.length;T<H;++T){const $=R[T],ot=$.start,U=$.count;for(let G=ot,j=ot+U;G<j;G+=3)x(n[G+0]),x(n[G+1]),x(n[G+2])}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new tn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,m=n.count;p<m;p++)n.setXYZ(p,0,0,0);const s=new D,r=new D,a=new D,o=new D,l=new D,c=new D,h=new D,d=new D;if(t)for(let p=0,m=t.count;p<m;p+=3){const g=t.getX(p+0),v=t.getX(p+1),u=t.getX(p+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,u),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,u),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(u,c.x,c.y,c.z)}else for(let p=0,m=e.count;p<m;p+=3)s.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),a.fromBufferAttribute(e,p+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(p+0,h.x,h.y,h.z),n.setXYZ(p+1,h.x,h.y,h.z),n.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ue.fromBufferAttribute(t,e),Ue.normalize(),t.setXYZ(e,Ue.x,Ue.y,Ue.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,d=o.normalized,p=new c.constructor(l.length*h);let m=0,g=0;for(let v=0,u=l.length;v<u;v++){o.isInterleavedBufferAttribute?m=l[v]*o.data.stride+o.offset:m=l[v]*h;for(let f=0;f<h;f++)p[g++]=c[m++]}return new tn(p,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new $e,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=t(l,n);e.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){const p=c[h],m=t(p,n);l.push(m)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let d=0,p=c.length;d<p;d++){const m=c[d];h.push(m.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],d=r[c];for(let p=0,m=d.length;p<m;p++)h.push(d[p].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,h=a.length;c<h;c++){const d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Da=new be,jn=new _o,ys=new ir,Ua=new D,Mi=new D,yi=new D,Si=new D,kr=new D,Ss=new D,Es=new Dt,ws=new Dt,bs=new Dt,Ia=new D,Na=new D,Oa=new D,Ts=new D,As=new D;class Rt extends Re{constructor(t=new $e,e=new de){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(r&&o){Ss.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=o[l],d=r[l];h!==0&&(kr.fromBufferAttribute(d,t),a?Ss.addScaledVector(kr,h):Ss.addScaledVector(kr.sub(e),h))}e.add(Ss)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ys.copy(n.boundingSphere),ys.applyMatrix4(r),jn.copy(t.ray).recast(t.near),!(ys.containsPoint(jn.origin)===!1&&(jn.intersectSphere(ys,Ua)===null||jn.origin.distanceToSquared(Ua)>(t.far-t.near)**2))&&(Da.copy(r).invert(),jn.copy(t.ray).applyMatrix4(Da),!(n.boundingBox!==null&&jn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,jn)))}_computeIntersections(t,e,n){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,p=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=p.length;g<v;g++){const u=p[g],f=a[u.materialIndex],y=Math.max(u.start,m.start),_=Math.min(o.count,Math.min(u.start+u.count,m.start+m.count));for(let R=y,C=_;R<C;R+=3){const w=o.getX(R),b=o.getX(R+1),B=o.getX(R+2);s=Rs(this,f,t,n,c,h,d,w,b,B),s&&(s.faceIndex=Math.floor(R/3),s.face.materialIndex=u.materialIndex,e.push(s))}}else{const g=Math.max(0,m.start),v=Math.min(o.count,m.start+m.count);for(let u=g,f=v;u<f;u+=3){const y=o.getX(u),_=o.getX(u+1),R=o.getX(u+2);s=Rs(this,a,t,n,c,h,d,y,_,R),s&&(s.faceIndex=Math.floor(u/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,v=p.length;g<v;g++){const u=p[g],f=a[u.materialIndex],y=Math.max(u.start,m.start),_=Math.min(l.count,Math.min(u.start+u.count,m.start+m.count));for(let R=y,C=_;R<C;R+=3){const w=R,b=R+1,B=R+2;s=Rs(this,f,t,n,c,h,d,w,b,B),s&&(s.faceIndex=Math.floor(R/3),s.face.materialIndex=u.materialIndex,e.push(s))}}else{const g=Math.max(0,m.start),v=Math.min(l.count,m.start+m.count);for(let u=g,f=v;u<f;u+=3){const y=u,_=u+1,R=u+2;s=Rs(this,a,t,n,c,h,d,y,_,R),s&&(s.faceIndex=Math.floor(u/3),e.push(s))}}}}function Ih(i,t,e,n,s,r,a,o){let l;if(t.side===qe?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===qn,o),l===null)return null;As.copy(o),As.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(As);return c<e.near||c>e.far?null:{distance:c,point:As.clone(),object:i}}function Rs(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,Mi),i.getVertexPosition(l,yi),i.getVertexPosition(c,Si);const h=Ih(i,t,e,n,Mi,yi,Si,Ts);if(h){s&&(Es.fromBufferAttribute(s,o),ws.fromBufferAttribute(s,l),bs.fromBufferAttribute(s,c),h.uv=un.getInterpolation(Ts,Mi,yi,Si,Es,ws,bs,new Dt)),r&&(Es.fromBufferAttribute(r,o),ws.fromBufferAttribute(r,l),bs.fromBufferAttribute(r,c),h.uv1=un.getInterpolation(Ts,Mi,yi,Si,Es,ws,bs,new Dt),h.uv2=h.uv1),a&&(Ia.fromBufferAttribute(a,o),Na.fromBufferAttribute(a,l),Oa.fromBufferAttribute(a,c),h.normal=un.getInterpolation(Ts,Mi,yi,Si,Ia,Na,Oa,new D),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a:o,b:l,c,normal:new D,materialIndex:0};un.getNormal(Mi,yi,Si,d.normal),h.face=d}return h}class at extends $e{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],d=[];let p=0,m=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new _e(c,3)),this.setAttribute("normal",new _e(h,3)),this.setAttribute("uv",new _e(d,2));function g(v,u,f,y,_,R,C,w,b,B,x){const T=R/b,H=C/B,$=R/2,ot=C/2,U=w/2,G=b+1,j=B+1;let nt=0,Z=0;const Q=new D;for(let rt=0;rt<j;rt++){const dt=rt*H-ot;for(let St=0;St<G;St++){const P=St*T-$;Q[v]=P*y,Q[u]=dt*_,Q[f]=U,c.push(Q.x,Q.y,Q.z),Q[v]=0,Q[u]=0,Q[f]=w>0?1:-1,h.push(Q.x,Q.y,Q.z),d.push(St/b),d.push(1-rt/B),nt+=1}}for(let rt=0;rt<B;rt++)for(let dt=0;dt<b;dt++){const St=p+dt+G*rt,P=p+dt+G*(rt+1),O=p+(dt+1)+G*(rt+1),K=p+(dt+1)+G*rt;l.push(St,P,K),l.push(P,O,K),Z+=6}o.addGroup(m,Z,x),m+=Z,p+=nt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new at(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Ii(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function ke(i){const t={};for(let e=0;e<i.length;e++){const n=Ii(i[e]);for(const s in n)t[s]=n[s]}return t}function Nh(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Hl(i){return i.getRenderTarget()===null?i.outputColorSpace:fe.workingColorSpace}const Oh={clone:Ii,merge:ke};var Fh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,zh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ci extends zi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Fh,this.fragmentShader=zh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ii(t.uniforms),this.uniformsGroups=Nh(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Vl extends Re{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new be,this.projectionMatrix=new be,this.projectionMatrixInverse=new be,this.coordinateSystem=Ln}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}class ze extends Vl{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Js*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Er*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Js*2*Math.atan(Math.tan(Er*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Er*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Ei=-90,wi=1;class Bh extends Re{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new ze(Ei,wi,t,e);s.layers=this.layers,this.add(s);const r=new ze(Ei,wi,t,e);r.layers=this.layers,this.add(r);const a=new ze(Ei,wi,t,e);a.layers=this.layers,this.add(a);const o=new ze(Ei,wi,t,e);o.layers=this.layers,this.add(o);const l=new ze(Ei,wi,t,e);l.layers=this.layers,this.add(l);const c=new ze(Ei,wi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(const c of e)this.remove(c);if(t===Ln)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ks)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,d=t.getRenderTarget(),p=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(d,p,m),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Wl extends Ye{constructor(t,e,n,s,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Pi,super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class kh extends li{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];e.encoding!==void 0&&(ji("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),e.colorSpace=e.encoding===ai?Ee:ln),this.texture=new Wl(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:an}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new at(5,5,5),r=new ci({name:"CubemapFromEquirect",uniforms:Ii(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:qe,blending:Hn});r.uniforms.tEquirect.value=e;const a=new Rt(s,r),o=e.minFilter;return e.minFilter===es&&(e.minFilter=an),new Bh(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}}const Gr=new D,Gh=new D,Hh=new se;class Qn{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Gr.subVectors(n,e).cross(Gh.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Gr),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Hh.getNormalMatrix(t),s=this.coplanarPoint(Gr).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Zn=new ir,Cs=new D;class Mo{constructor(t=new Qn,e=new Qn,n=new Qn,s=new Qn,r=new Qn,a=new Qn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ln){const n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],d=s[6],p=s[7],m=s[8],g=s[9],v=s[10],u=s[11],f=s[12],y=s[13],_=s[14],R=s[15];if(n[0].setComponents(l-r,p-c,u-m,R-f).normalize(),n[1].setComponents(l+r,p+c,u+m,R+f).normalize(),n[2].setComponents(l+a,p+h,u+g,R+y).normalize(),n[3].setComponents(l-a,p-h,u-g,R-y).normalize(),n[4].setComponents(l-o,p-d,u-v,R-_).normalize(),e===Ln)n[5].setComponents(l+o,p+d,u+v,R+_).normalize();else if(e===Ks)n[5].setComponents(o,d,v,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Zn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Zn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Zn)}intersectsSprite(t){return Zn.center.set(0,0,0),Zn.radius=.7071067811865476,Zn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Zn)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Cs.x=s.normal.x>0?t.max.x:t.min.x,Cs.y=s.normal.y>0?t.max.y:t.min.y,Cs.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Cs)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Xl(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Vh(i,t){const e=t.isWebGL2,n=new WeakMap;function s(c,h){const d=c.array,p=c.usage,m=d.byteLength,g=i.createBuffer();i.bindBuffer(h,g),i.bufferData(h,d,p),c.onUploadCallback();let v;if(d instanceof Float32Array)v=i.FLOAT;else if(d instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(e)v=i.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else v=i.UNSIGNED_SHORT;else if(d instanceof Int16Array)v=i.SHORT;else if(d instanceof Uint32Array)v=i.UNSIGNED_INT;else if(d instanceof Int32Array)v=i.INT;else if(d instanceof Int8Array)v=i.BYTE;else if(d instanceof Uint8Array)v=i.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)v=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:g,type:v,bytesPerElement:d.BYTES_PER_ELEMENT,version:c.version,size:m}}function r(c,h,d){const p=h.array,m=h._updateRange,g=h.updateRanges;if(i.bindBuffer(d,c),m.count===-1&&g.length===0&&i.bufferSubData(d,0,p),g.length!==0){for(let v=0,u=g.length;v<u;v++){const f=g[v];e?i.bufferSubData(d,f.start*p.BYTES_PER_ELEMENT,p,f.start,f.count):i.bufferSubData(d,f.start*p.BYTES_PER_ELEMENT,p.subarray(f.start,f.start+f.count))}h.clearUpdateRanges()}m.count!==-1&&(e?i.bufferSubData(d,m.offset*p.BYTES_PER_ELEMENT,p,m.offset,m.count):i.bufferSubData(d,m.offset*p.BYTES_PER_ELEMENT,p.subarray(m.offset,m.offset+m.count)),m.count=-1),h.onUploadCallback()}function a(c){return c.isInterleavedBufferAttribute&&(c=c.data),n.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);const h=n.get(c);h&&(i.deleteBuffer(h.buffer),n.delete(c))}function l(c,h){if(c.isGLBufferAttribute){const p=n.get(c);(!p||p.version<c.version)&&n.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);const d=n.get(c);if(d===void 0)n.set(c,s(c,h));else if(d.version<c.version){if(d.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(d.buffer,c,h),d.version=c.version}}return{get:a,remove:o,update:l}}class Pn extends $e{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,d=t/o,p=e/l,m=[],g=[],v=[],u=[];for(let f=0;f<h;f++){const y=f*p-a;for(let _=0;_<c;_++){const R=_*d-r;g.push(R,-y,0),v.push(0,0,1),u.push(_/o),u.push(1-f/l)}}for(let f=0;f<l;f++)for(let y=0;y<o;y++){const _=y+c*f,R=y+c*(f+1),C=y+1+c*(f+1),w=y+1+c*f;m.push(_,R,w),m.push(R,C,w)}this.setIndex(m),this.setAttribute("position",new _e(g,3)),this.setAttribute("normal",new _e(v,3)),this.setAttribute("uv",new _e(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Pn(t.width,t.height,t.widthSegments,t.heightSegments)}}var Wh=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Xh=`#ifdef USE_ALPHAHASH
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
#endif`,qh=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Yh=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,$h=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,Kh=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Jh=`#ifdef USE_AOMAP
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
#endif`,jh=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Zh=`#ifdef USE_BATCHING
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
#endif`,Qh=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,td=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ed=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,nd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,id=`#ifdef USE_IRIDESCENCE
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
#endif`,sd=`#ifdef USE_BUMPMAP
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
#endif`,rd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,od=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ad=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ld=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,cd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,hd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,dd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,ud=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,fd=`#define PI 3.141592653589793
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
} // validated`,pd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,md=`vec3 transformedNormal = objectNormal;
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
#endif`,gd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,vd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,_d=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,xd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Md="gl_FragColor = linearToOutputTexel( gl_FragColor );",yd=`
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
}`,Sd=`#ifdef USE_ENVMAP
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
#endif`,Ed=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,wd=`#ifdef USE_ENVMAP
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
#endif`,bd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Td=`#ifdef USE_ENVMAP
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
#endif`,Ad=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Rd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Cd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ld=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Pd=`#ifdef USE_GRADIENTMAP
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
}`,Dd=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,Ud=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Id=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Nd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Od=`uniform bool receiveShadow;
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
#endif`,Fd=`#ifdef USE_ENVMAP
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
#endif`,zd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Bd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,kd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Gd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Hd=`PhysicalMaterial material;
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
#endif`,Vd=`struct PhysicalMaterial {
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
}`,Wd=`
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
#endif`,Xd=`#if defined( RE_IndirectDiffuse )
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
#endif`,qd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Yd=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,$d=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Kd=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,Jd=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,jd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Zd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Qd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,tu=`#if defined( USE_POINTS_UV )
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
#endif`,eu=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,nu=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,iu=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,su=`#ifdef USE_MORPHNORMALS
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
#endif`,ru=`#ifdef USE_MORPHTARGETS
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
#endif`,ou=`#ifdef USE_MORPHTARGETS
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
#endif`,au=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,lu=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,cu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,du=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,uu=`#ifdef USE_NORMALMAP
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
#endif`,fu=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,pu=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,mu=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,gu=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,vu=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,_u=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,xu=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Mu=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,yu=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Su=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Eu=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,wu=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,bu=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Tu=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Au=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ru=`float getShadowMask() {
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
}`,Cu=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Lu=`#ifdef USE_SKINNING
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
#endif`,Pu=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Du=`#ifdef USE_SKINNING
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
#endif`,Uu=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Iu=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Nu=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ou=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Fu=`#ifdef USE_TRANSMISSION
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
#endif`,zu=`#ifdef USE_TRANSMISSION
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
#endif`,Bu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ku=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hu=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Vu=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Wu=`uniform sampler2D t2D;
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
}`,Xu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qu=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Yu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$u=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ku=`#include <common>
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
}`,Ju=`#if DEPTH_PACKING == 3200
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
}`,ju=`#define DISTANCE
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
}`,Zu=`#define DISTANCE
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
}`,Qu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,tf=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ef=`uniform float scale;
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
}`,nf=`uniform vec3 diffuse;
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
}`,sf=`#include <common>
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
}`,rf=`uniform vec3 diffuse;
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
}`,of=`#define LAMBERT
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
}`,af=`#define LAMBERT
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
}`,lf=`#define MATCAP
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
}`,cf=`#define MATCAP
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
}`,hf=`#define NORMAL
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
}`,df=`#define NORMAL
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
}`,uf=`#define PHONG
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
}`,ff=`#define PHONG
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
}`,pf=`#define STANDARD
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
}`,mf=`#define STANDARD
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
}`,gf=`#define TOON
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
}`,vf=`#define TOON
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
}`,_f=`uniform float size;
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
}`,xf=`uniform vec3 diffuse;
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
}`,Mf=`#include <common>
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
}`,yf=`uniform vec3 color;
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
}`,Sf=`uniform float rotation;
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
}`,Ef=`uniform vec3 diffuse;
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
}`,Qt={alphahash_fragment:Wh,alphahash_pars_fragment:Xh,alphamap_fragment:qh,alphamap_pars_fragment:Yh,alphatest_fragment:$h,alphatest_pars_fragment:Kh,aomap_fragment:Jh,aomap_pars_fragment:jh,batching_pars_vertex:Zh,batching_vertex:Qh,begin_vertex:td,beginnormal_vertex:ed,bsdfs:nd,iridescence_fragment:id,bumpmap_pars_fragment:sd,clipping_planes_fragment:rd,clipping_planes_pars_fragment:od,clipping_planes_pars_vertex:ad,clipping_planes_vertex:ld,color_fragment:cd,color_pars_fragment:hd,color_pars_vertex:dd,color_vertex:ud,common:fd,cube_uv_reflection_fragment:pd,defaultnormal_vertex:md,displacementmap_pars_vertex:gd,displacementmap_vertex:vd,emissivemap_fragment:_d,emissivemap_pars_fragment:xd,colorspace_fragment:Md,colorspace_pars_fragment:yd,envmap_fragment:Sd,envmap_common_pars_fragment:Ed,envmap_pars_fragment:wd,envmap_pars_vertex:bd,envmap_physical_pars_fragment:Fd,envmap_vertex:Td,fog_vertex:Ad,fog_pars_vertex:Rd,fog_fragment:Cd,fog_pars_fragment:Ld,gradientmap_pars_fragment:Pd,lightmap_fragment:Dd,lightmap_pars_fragment:Ud,lights_lambert_fragment:Id,lights_lambert_pars_fragment:Nd,lights_pars_begin:Od,lights_toon_fragment:zd,lights_toon_pars_fragment:Bd,lights_phong_fragment:kd,lights_phong_pars_fragment:Gd,lights_physical_fragment:Hd,lights_physical_pars_fragment:Vd,lights_fragment_begin:Wd,lights_fragment_maps:Xd,lights_fragment_end:qd,logdepthbuf_fragment:Yd,logdepthbuf_pars_fragment:$d,logdepthbuf_pars_vertex:Kd,logdepthbuf_vertex:Jd,map_fragment:jd,map_pars_fragment:Zd,map_particle_fragment:Qd,map_particle_pars_fragment:tu,metalnessmap_fragment:eu,metalnessmap_pars_fragment:nu,morphcolor_vertex:iu,morphnormal_vertex:su,morphtarget_pars_vertex:ru,morphtarget_vertex:ou,normal_fragment_begin:au,normal_fragment_maps:lu,normal_pars_fragment:cu,normal_pars_vertex:hu,normal_vertex:du,normalmap_pars_fragment:uu,clearcoat_normal_fragment_begin:fu,clearcoat_normal_fragment_maps:pu,clearcoat_pars_fragment:mu,iridescence_pars_fragment:gu,opaque_fragment:vu,packing:_u,premultiplied_alpha_fragment:xu,project_vertex:Mu,dithering_fragment:yu,dithering_pars_fragment:Su,roughnessmap_fragment:Eu,roughnessmap_pars_fragment:wu,shadowmap_pars_fragment:bu,shadowmap_pars_vertex:Tu,shadowmap_vertex:Au,shadowmask_pars_fragment:Ru,skinbase_vertex:Cu,skinning_pars_vertex:Lu,skinning_vertex:Pu,skinnormal_vertex:Du,specularmap_fragment:Uu,specularmap_pars_fragment:Iu,tonemapping_fragment:Nu,tonemapping_pars_fragment:Ou,transmission_fragment:Fu,transmission_pars_fragment:zu,uv_pars_fragment:Bu,uv_pars_vertex:ku,uv_vertex:Gu,worldpos_vertex:Hu,background_vert:Vu,background_frag:Wu,backgroundCube_vert:Xu,backgroundCube_frag:qu,cube_vert:Yu,cube_frag:$u,depth_vert:Ku,depth_frag:Ju,distanceRGBA_vert:ju,distanceRGBA_frag:Zu,equirect_vert:Qu,equirect_frag:tf,linedashed_vert:ef,linedashed_frag:nf,meshbasic_vert:sf,meshbasic_frag:rf,meshlambert_vert:of,meshlambert_frag:af,meshmatcap_vert:lf,meshmatcap_frag:cf,meshnormal_vert:hf,meshnormal_frag:df,meshphong_vert:uf,meshphong_frag:ff,meshphysical_vert:pf,meshphysical_frag:mf,meshtoon_vert:gf,meshtoon_frag:vf,points_vert:_f,points_frag:xf,shadow_vert:Mf,shadow_frag:yf,sprite_vert:Sf,sprite_frag:Ef},_t={common:{diffuse:{value:new ne(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new se},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new se}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new se}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new se}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new se},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new se},normalScale:{value:new Dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new se},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new se}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new se}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new se}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ne(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ne(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0},uvTransform:{value:new se}},sprite:{diffuse:{value:new ne(16777215)},opacity:{value:1},center:{value:new Dt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new se},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0}}},_n={basic:{uniforms:ke([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.fog]),vertexShader:Qt.meshbasic_vert,fragmentShader:Qt.meshbasic_frag},lambert:{uniforms:ke([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new ne(0)}}]),vertexShader:Qt.meshlambert_vert,fragmentShader:Qt.meshlambert_frag},phong:{uniforms:ke([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new ne(0)},specular:{value:new ne(1118481)},shininess:{value:30}}]),vertexShader:Qt.meshphong_vert,fragmentShader:Qt.meshphong_frag},standard:{uniforms:ke([_t.common,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.roughnessmap,_t.metalnessmap,_t.fog,_t.lights,{emissive:{value:new ne(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag},toon:{uniforms:ke([_t.common,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.gradientmap,_t.fog,_t.lights,{emissive:{value:new ne(0)}}]),vertexShader:Qt.meshtoon_vert,fragmentShader:Qt.meshtoon_frag},matcap:{uniforms:ke([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,{matcap:{value:null}}]),vertexShader:Qt.meshmatcap_vert,fragmentShader:Qt.meshmatcap_frag},points:{uniforms:ke([_t.points,_t.fog]),vertexShader:Qt.points_vert,fragmentShader:Qt.points_frag},dashed:{uniforms:ke([_t.common,_t.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qt.linedashed_vert,fragmentShader:Qt.linedashed_frag},depth:{uniforms:ke([_t.common,_t.displacementmap]),vertexShader:Qt.depth_vert,fragmentShader:Qt.depth_frag},normal:{uniforms:ke([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,{opacity:{value:1}}]),vertexShader:Qt.meshnormal_vert,fragmentShader:Qt.meshnormal_frag},sprite:{uniforms:ke([_t.sprite,_t.fog]),vertexShader:Qt.sprite_vert,fragmentShader:Qt.sprite_frag},background:{uniforms:{uvTransform:{value:new se},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qt.background_vert,fragmentShader:Qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Qt.backgroundCube_vert,fragmentShader:Qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qt.cube_vert,fragmentShader:Qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qt.equirect_vert,fragmentShader:Qt.equirect_frag},distanceRGBA:{uniforms:ke([_t.common,_t.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qt.distanceRGBA_vert,fragmentShader:Qt.distanceRGBA_frag},shadow:{uniforms:ke([_t.lights,_t.fog,{color:{value:new ne(0)},opacity:{value:1}}]),vertexShader:Qt.shadow_vert,fragmentShader:Qt.shadow_frag}};_n.physical={uniforms:ke([_n.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new se},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new se},clearcoatNormalScale:{value:new Dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new se},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new se},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new se},sheen:{value:0},sheenColor:{value:new ne(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new se},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new se},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new se},transmissionSamplerSize:{value:new Dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new se},attenuationDistance:{value:0},attenuationColor:{value:new ne(0)},specularColor:{value:new ne(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new se},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new se},anisotropyVector:{value:new Dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new se}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag};const Ls={r:0,b:0,g:0};function wf(i,t,e,n,s,r,a){const o=new ne(0);let l=r===!0?0:1,c,h,d=null,p=0,m=null;function g(u,f){let y=!1,_=f.isScene===!0?f.background:null;_&&_.isTexture&&(_=(f.backgroundBlurriness>0?e:t).get(_)),_===null?v(o,l):_&&_.isColor&&(v(_,1),y=!0);const R=i.xr.getEnvironmentBlendMode();R==="additive"?n.buffers.color.setClear(0,0,0,1,a):R==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||y)&&i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil),_&&(_.isCubeTexture||_.mapping===er)?(h===void 0&&(h=new Rt(new at(1,1,1),new ci({name:"BackgroundCubeMaterial",uniforms:Ii(_n.backgroundCube.uniforms),vertexShader:_n.backgroundCube.vertexShader,fragmentShader:_n.backgroundCube.fragmentShader,side:qe,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(C,w,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=f.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=f.backgroundIntensity,h.material.toneMapped=fe.getTransfer(_.colorSpace)!==ve,(d!==_||p!==_.version||m!==i.toneMapping)&&(h.material.needsUpdate=!0,d=_,p=_.version,m=i.toneMapping),h.layers.enableAll(),u.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new Rt(new Pn(2,2),new ci({name:"BackgroundMaterial",uniforms:Ii(_n.background.uniforms),vertexShader:_n.background.vertexShader,fragmentShader:_n.background.fragmentShader,side:qn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=f.backgroundIntensity,c.material.toneMapped=fe.getTransfer(_.colorSpace)!==ve,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(d!==_||p!==_.version||m!==i.toneMapping)&&(c.material.needsUpdate=!0,d=_,p=_.version,m=i.toneMapping),c.layers.enableAll(),u.unshift(c,c.geometry,c.material,0,0,null))}function v(u,f){u.getRGB(Ls,Hl(i)),n.buffers.color.setClear(Ls.r,Ls.g,Ls.b,f,a)}return{getClearColor:function(){return o},setClearColor:function(u,f=1){o.set(u),l=f,v(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(u){l=u,v(o,l)},render:g}}function bf(i,t,e,n){const s=i.getParameter(i.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:t.get("OES_vertex_array_object"),a=n.isWebGL2||r!==null,o={},l=u(null);let c=l,h=!1;function d(U,G,j,nt,Z){let Q=!1;if(a){const rt=v(nt,j,G);c!==rt&&(c=rt,m(c.object)),Q=f(U,nt,j,Z),Q&&y(U,nt,j,Z)}else{const rt=G.wireframe===!0;(c.geometry!==nt.id||c.program!==j.id||c.wireframe!==rt)&&(c.geometry=nt.id,c.program=j.id,c.wireframe=rt,Q=!0)}Z!==null&&e.update(Z,i.ELEMENT_ARRAY_BUFFER),(Q||h)&&(h=!1,B(U,G,j,nt),Z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(Z).buffer))}function p(){return n.isWebGL2?i.createVertexArray():r.createVertexArrayOES()}function m(U){return n.isWebGL2?i.bindVertexArray(U):r.bindVertexArrayOES(U)}function g(U){return n.isWebGL2?i.deleteVertexArray(U):r.deleteVertexArrayOES(U)}function v(U,G,j){const nt=j.wireframe===!0;let Z=o[U.id];Z===void 0&&(Z={},o[U.id]=Z);let Q=Z[G.id];Q===void 0&&(Q={},Z[G.id]=Q);let rt=Q[nt];return rt===void 0&&(rt=u(p()),Q[nt]=rt),rt}function u(U){const G=[],j=[],nt=[];for(let Z=0;Z<s;Z++)G[Z]=0,j[Z]=0,nt[Z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:G,enabledAttributes:j,attributeDivisors:nt,object:U,attributes:{},index:null}}function f(U,G,j,nt){const Z=c.attributes,Q=G.attributes;let rt=0;const dt=j.getAttributes();for(const St in dt)if(dt[St].location>=0){const O=Z[St];let K=Q[St];if(K===void 0&&(St==="instanceMatrix"&&U.instanceMatrix&&(K=U.instanceMatrix),St==="instanceColor"&&U.instanceColor&&(K=U.instanceColor)),O===void 0||O.attribute!==K||K&&O.data!==K.data)return!0;rt++}return c.attributesNum!==rt||c.index!==nt}function y(U,G,j,nt){const Z={},Q=G.attributes;let rt=0;const dt=j.getAttributes();for(const St in dt)if(dt[St].location>=0){let O=Q[St];O===void 0&&(St==="instanceMatrix"&&U.instanceMatrix&&(O=U.instanceMatrix),St==="instanceColor"&&U.instanceColor&&(O=U.instanceColor));const K={};K.attribute=O,O&&O.data&&(K.data=O.data),Z[St]=K,rt++}c.attributes=Z,c.attributesNum=rt,c.index=nt}function _(){const U=c.newAttributes;for(let G=0,j=U.length;G<j;G++)U[G]=0}function R(U){C(U,0)}function C(U,G){const j=c.newAttributes,nt=c.enabledAttributes,Z=c.attributeDivisors;j[U]=1,nt[U]===0&&(i.enableVertexAttribArray(U),nt[U]=1),Z[U]!==G&&((n.isWebGL2?i:t.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](U,G),Z[U]=G)}function w(){const U=c.newAttributes,G=c.enabledAttributes;for(let j=0,nt=G.length;j<nt;j++)G[j]!==U[j]&&(i.disableVertexAttribArray(j),G[j]=0)}function b(U,G,j,nt,Z,Q,rt){rt===!0?i.vertexAttribIPointer(U,G,j,Z,Q):i.vertexAttribPointer(U,G,j,nt,Z,Q)}function B(U,G,j,nt){if(n.isWebGL2===!1&&(U.isInstancedMesh||nt.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;_();const Z=nt.attributes,Q=j.getAttributes(),rt=G.defaultAttributeValues;for(const dt in Q){const St=Q[dt];if(St.location>=0){let P=Z[dt];if(P===void 0&&(dt==="instanceMatrix"&&U.instanceMatrix&&(P=U.instanceMatrix),dt==="instanceColor"&&U.instanceColor&&(P=U.instanceColor)),P!==void 0){const O=P.normalized,K=P.itemSize,it=e.get(P);if(it===void 0)continue;const lt=it.buffer,bt=it.type,vt=it.bytesPerElement,Tt=n.isWebGL2===!0&&(bt===i.INT||bt===i.UNSIGNED_INT||P.gpuType===bl);if(P.isInterleavedBufferAttribute){const Ht=P.data,z=Ht.stride,xe=P.offset;if(Ht.isInstancedInterleavedBuffer){for(let Ot=0;Ot<St.locationSize;Ot++)C(St.location+Ot,Ht.meshPerAttribute);U.isInstancedMesh!==!0&&nt._maxInstanceCount===void 0&&(nt._maxInstanceCount=Ht.meshPerAttribute*Ht.count)}else for(let Ot=0;Ot<St.locationSize;Ot++)R(St.location+Ot);i.bindBuffer(i.ARRAY_BUFFER,lt);for(let Ot=0;Ot<St.locationSize;Ot++)b(St.location+Ot,K/St.locationSize,bt,O,z*vt,(xe+K/St.locationSize*Ot)*vt,Tt)}else{if(P.isInstancedBufferAttribute){for(let Ht=0;Ht<St.locationSize;Ht++)C(St.location+Ht,P.meshPerAttribute);U.isInstancedMesh!==!0&&nt._maxInstanceCount===void 0&&(nt._maxInstanceCount=P.meshPerAttribute*P.count)}else for(let Ht=0;Ht<St.locationSize;Ht++)R(St.location+Ht);i.bindBuffer(i.ARRAY_BUFFER,lt);for(let Ht=0;Ht<St.locationSize;Ht++)b(St.location+Ht,K/St.locationSize,bt,O,K*vt,K/St.locationSize*Ht*vt,Tt)}}else if(rt!==void 0){const O=rt[dt];if(O!==void 0)switch(O.length){case 2:i.vertexAttrib2fv(St.location,O);break;case 3:i.vertexAttrib3fv(St.location,O);break;case 4:i.vertexAttrib4fv(St.location,O);break;default:i.vertexAttrib1fv(St.location,O)}}}}w()}function x(){$();for(const U in o){const G=o[U];for(const j in G){const nt=G[j];for(const Z in nt)g(nt[Z].object),delete nt[Z];delete G[j]}delete o[U]}}function T(U){if(o[U.id]===void 0)return;const G=o[U.id];for(const j in G){const nt=G[j];for(const Z in nt)g(nt[Z].object),delete nt[Z];delete G[j]}delete o[U.id]}function H(U){for(const G in o){const j=o[G];if(j[U.id]===void 0)continue;const nt=j[U.id];for(const Z in nt)g(nt[Z].object),delete nt[Z];delete j[U.id]}}function $(){ot(),h=!0,c!==l&&(c=l,m(c.object))}function ot(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:d,reset:$,resetDefaultState:ot,dispose:x,releaseStatesOfGeometry:T,releaseStatesOfProgram:H,initAttributes:_,enableAttribute:R,disableUnusedAttributes:w}}function Tf(i,t,e,n){const s=n.isWebGL2;let r;function a(h){r=h}function o(h,d){i.drawArrays(r,h,d),e.update(d,r,1)}function l(h,d,p){if(p===0)return;let m,g;if(s)m=i,g="drawArraysInstanced";else if(m=t.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",m===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[g](r,h,d,p),e.update(d,r,p)}function c(h,d,p){if(p===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<p;g++)this.render(h[g],d[g]);else{m.multiDrawArraysWEBGL(r,h,0,d,0,p);let g=0;for(let v=0;v<p;v++)g+=d[v];e.update(g,r,1)}}this.setMode=a,this.render=o,this.renderInstances=l,this.renderMultiDraw=c}function Af(i,t,e){let n;function s(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){const b=t.get("EXT_texture_filter_anisotropic");n=i.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(b){if(b==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}const a=typeof WebGL2RenderingContext<"u"&&i.constructor.name==="WebGL2RenderingContext";let o=e.precision!==void 0?e.precision:"highp";const l=r(o);l!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",l,"instead."),o=l);const c=a||t.has("WEBGL_draw_buffers"),h=e.logarithmicDepthBuffer===!0,d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),v=i.getParameter(i.MAX_VERTEX_ATTRIBS),u=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),f=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),_=p>0,R=a||t.has("OES_texture_float"),C=_&&R,w=a?i.getParameter(i.MAX_SAMPLES):0;return{isWebGL2:a,drawBuffers:c,getMaxAnisotropy:s,getMaxPrecision:r,precision:o,logarithmicDepthBuffer:h,maxTextures:d,maxVertexTextures:p,maxTextureSize:m,maxCubemapSize:g,maxAttributes:v,maxVertexUniforms:u,maxVaryings:f,maxFragmentUniforms:y,vertexTextures:_,floatFragmentTextures:R,floatVertexTextures:C,maxSamples:w}}function Rf(i){const t=this;let e=null,n=0,s=!1,r=!1;const a=new Qn,o=new se,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,p){const m=d.length!==0||p||n!==0||s;return s=p,n=d.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,p){e=h(d,p,0)},this.setState=function(d,p,m){const g=d.clippingPlanes,v=d.clipIntersection,u=d.clipShadows,f=i.get(d);if(!s||g===null||g.length===0||r&&!u)r?h(null):c();else{const y=r?0:n,_=y*4;let R=f.clippingState||null;l.value=R,R=h(g,p,_,m);for(let C=0;C!==_;++C)R[C]=e[C];f.clippingState=R,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,p,m,g){const v=d!==null?d.length:0;let u=null;if(v!==0){if(u=l.value,g!==!0||u===null){const f=m+v*4,y=p.matrixWorldInverse;o.getNormalMatrix(y),(u===null||u.length<f)&&(u=new Float32Array(f));for(let _=0,R=m;_!==v;++_,R+=4)a.copy(d[_]).applyMatrix4(y,o),a.normal.toArray(u,R),u[R+3]=a.constant}l.value=u,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,u}}function Cf(i){let t=new WeakMap;function e(a,o){return o===io?a.mapping=Pi:o===so&&(a.mapping=Di),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===io||o===so)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new kh(l.height/2);return c.fromEquirectangularTexture(i,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}class ql extends Vl{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const Ai=4,Fa=[.125,.215,.35,.446,.526,.582],ni=20,Hr=new ql,za=new ne;let Vr=null,Wr=0,Xr=0;const ti=(1+Math.sqrt(5))/2,bi=1/ti,Ba=[new D(1,1,1),new D(-1,1,1),new D(1,1,-1),new D(-1,1,-1),new D(0,ti,bi),new D(0,ti,-bi),new D(bi,0,ti),new D(-bi,0,ti),new D(ti,bi,0),new D(-ti,bi,0)];class ka{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Vr=this._renderer.getRenderTarget(),Wr=this._renderer.getActiveCubeFace(),Xr=this._renderer.getActiveMipmapLevel(),this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Va(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ha(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Vr,Wr,Xr),t.scissorTest=!1,Ps(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Pi||t.mapping===Di?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Vr=this._renderer.getRenderTarget(),Wr=this._renderer.getActiveCubeFace(),Xr=this._renderer.getActiveMipmapLevel();const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:an,minFilter:an,generateMipmaps:!1,type:ns,format:mn,colorSpace:Dn,depthBuffer:!1},s=Ga(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ga(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Lf(r)),this._blurMaterial=Pf(r,t,e)}return s}_compileMaterial(t){const e=new Rt(this._lodPlanes[0],t);this._renderer.compile(e,Hr)}_sceneToCubeUV(t,e,n,s){const o=new ze(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,p=h.toneMapping;h.getClearColor(za),h.toneMapping=Vn,h.autoClear=!1;const m=new de({name:"PMREM.Background",side:qe,depthWrite:!1,depthTest:!1}),g=new Rt(new at,m);let v=!1;const u=t.background;u?u.isColor&&(m.color.copy(u),t.background=null,v=!0):(m.color.copy(za),v=!0);for(let f=0;f<6;f++){const y=f%3;y===0?(o.up.set(0,l[f],0),o.lookAt(c[f],0,0)):y===1?(o.up.set(0,0,l[f]),o.lookAt(0,c[f],0)):(o.up.set(0,l[f],0),o.lookAt(0,0,c[f]));const _=this._cubeSize;Ps(s,y*_,f>2?_:0,_,_),h.setRenderTarget(s),v&&h.render(g,o),h.render(t,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=p,h.autoClear=d,t.background=u}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===Pi||t.mapping===Di;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Va()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ha());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new Rt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const l=this._cubeSize;Ps(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,Hr)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){const r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Ba[(s-1)%Ba.length];this._blur(t,s-1,s,r,a)}e.autoClear=n}_blur(t,e,n,s,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,d=new Rt(this._lodPlanes[s],c),p=c.uniforms,m=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*ni-1),v=r/g,u=isFinite(r)?1+Math.floor(h*v):ni;u>ni&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${u} samples when the maximum is set to ${ni}`);const f=[];let y=0;for(let b=0;b<ni;++b){const B=b/v,x=Math.exp(-B*B/2);f.push(x),b===0?y+=x:b<u&&(y+=2*x)}for(let b=0;b<f.length;b++)f[b]=f[b]/y;p.envMap.value=t.texture,p.samples.value=u,p.weights.value=f,p.latitudinal.value=a==="latitudinal",o&&(p.poleAxis.value=o);const{_lodMax:_}=this;p.dTheta.value=g,p.mipInt.value=_-n;const R=this._sizeLods[s],C=3*R*(s>_-Ai?s-_+Ai:0),w=4*(this._cubeSize-R);Ps(e,C,w,3*R,2*R),l.setRenderTarget(e),l.render(d,Hr)}}function Lf(i){const t=[],e=[],n=[];let s=i;const r=i-Ai+1+Fa.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);e.push(o);let l=1/o;a>i-Ai?l=Fa[a-i+Ai-1]:a===0&&(l=0),n.push(l);const c=1/(o-2),h=-c,d=1+c,p=[h,h,d,h,d,d,h,h,d,d,h,d],m=6,g=6,v=3,u=2,f=1,y=new Float32Array(v*g*m),_=new Float32Array(u*g*m),R=new Float32Array(f*g*m);for(let w=0;w<m;w++){const b=w%3*2/3-1,B=w>2?0:-1,x=[b,B,0,b+2/3,B,0,b+2/3,B+1,0,b,B,0,b+2/3,B+1,0,b,B+1,0];y.set(x,v*g*w),_.set(p,u*g*w);const T=[w,w,w,w,w,w];R.set(T,f*g*w)}const C=new $e;C.setAttribute("position",new tn(y,v)),C.setAttribute("uv",new tn(_,u)),C.setAttribute("faceIndex",new tn(R,f)),t.push(C),s>Ai&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Ga(i,t,e){const n=new li(i,t,e);return n.texture.mapping=er,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ps(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Pf(i,t,e){const n=new Float32Array(ni),s=new D(0,1,0);return new ci({name:"SphericalGaussianBlur",defines:{n:ni,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:yo(),fragmentShader:`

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
		`,blending:Hn,depthTest:!1,depthWrite:!1})}function Ha(){return new ci({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:yo(),fragmentShader:`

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
		`,blending:Hn,depthTest:!1,depthWrite:!1})}function Va(){return new ci({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:yo(),fragmentShader:`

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
	`}function Df(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===io||l===so,h=l===Pi||l===Di;if(c||h)if(o.isRenderTargetTexture&&o.needsPMREMUpdate===!0){o.needsPMREMUpdate=!1;let d=t.get(o);return e===null&&(e=new ka(i)),d=c?e.fromEquirectangular(o,d):e.fromCubemap(o,d),t.set(o,d),d.texture}else{if(t.has(o))return t.get(o).texture;{const d=o.image;if(c&&d&&d.height>0||h&&d&&s(d)){e===null&&(e=new ka(i));const p=c?e.fromEquirectangular(o):e.fromCubemap(o);return t.set(o,p),o.addEventListener("dispose",r),p.texture}else return null}}}return o}function s(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function Uf(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(n){n.isWebGL2?(e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance")):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(n){const s=e(n);return s===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function If(i,t,e,n){const s={},r=new WeakMap;function a(d){const p=d.target;p.index!==null&&t.remove(p.index);for(const g in p.attributes)t.remove(p.attributes[g]);for(const g in p.morphAttributes){const v=p.morphAttributes[g];for(let u=0,f=v.length;u<f;u++)t.remove(v[u])}p.removeEventListener("dispose",a),delete s[p.id];const m=r.get(p);m&&(t.remove(m),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function o(d,p){return s[p.id]===!0||(p.addEventListener("dispose",a),s[p.id]=!0,e.memory.geometries++),p}function l(d){const p=d.attributes;for(const g in p)t.update(p[g],i.ARRAY_BUFFER);const m=d.morphAttributes;for(const g in m){const v=m[g];for(let u=0,f=v.length;u<f;u++)t.update(v[u],i.ARRAY_BUFFER)}}function c(d){const p=[],m=d.index,g=d.attributes.position;let v=0;if(m!==null){const y=m.array;v=m.version;for(let _=0,R=y.length;_<R;_+=3){const C=y[_+0],w=y[_+1],b=y[_+2];p.push(C,w,w,b,b,C)}}else if(g!==void 0){const y=g.array;v=g.version;for(let _=0,R=y.length/3-1;_<R;_+=3){const C=_+0,w=_+1,b=_+2;p.push(C,w,w,b,b,C)}}else return;const u=new(Nl(p)?Gl:kl)(p,1);u.version=v;const f=r.get(d);f&&t.remove(f),r.set(d,u)}function h(d){const p=r.get(d);if(p){const m=d.index;m!==null&&p.version<m.version&&c(d)}else c(d);return r.get(d)}return{get:o,update:l,getWireframeAttribute:h}}function Nf(i,t,e,n){const s=n.isWebGL2;let r;function a(m){r=m}let o,l;function c(m){o=m.type,l=m.bytesPerElement}function h(m,g){i.drawElements(r,g,o,m*l),e.update(g,r,1)}function d(m,g,v){if(v===0)return;let u,f;if(s)u=i,f="drawElementsInstanced";else if(u=t.get("ANGLE_instanced_arrays"),f="drawElementsInstancedANGLE",u===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}u[f](r,g,o,m*l,v),e.update(g,r,v)}function p(m,g,v){if(v===0)return;const u=t.get("WEBGL_multi_draw");if(u===null)for(let f=0;f<v;f++)this.render(m[f]/l,g[f]);else{u.multiDrawElementsWEBGL(r,g,0,o,m,0,v);let f=0;for(let y=0;y<v;y++)f+=g[y];e.update(f,r,1)}}this.setMode=a,this.setIndex=c,this.render=h,this.renderInstances=d,this.renderMultiDraw=p}function Of(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Ff(i,t){return i[0]-t[0]}function zf(i,t){return Math.abs(t[1])-Math.abs(i[1])}function Bf(i,t,e){const n={},s=new Float32Array(8),r=new WeakMap,a=new ye,o=[];for(let c=0;c<8;c++)o[c]=[c,0];function l(c,h,d){const p=c.morphTargetInfluences;if(t.isWebGL2===!0){const m=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,g=m!==void 0?m.length:0;let v=r.get(h);if(v===void 0||v.count!==g){let U=function(){$.dispose(),r.delete(h),h.removeEventListener("dispose",U)};v!==void 0&&v.texture.dispose();const y=h.morphAttributes.position!==void 0,_=h.morphAttributes.normal!==void 0,R=h.morphAttributes.color!==void 0,C=h.morphAttributes.position||[],w=h.morphAttributes.normal||[],b=h.morphAttributes.color||[];let B=0;y===!0&&(B=1),_===!0&&(B=2),R===!0&&(B=3);let x=h.attributes.position.count*B,T=1;x>t.maxTextureSize&&(T=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);const H=new Float32Array(x*T*4*g),$=new zl(H,x,T,g);$.type=Gn,$.needsUpdate=!0;const ot=B*4;for(let G=0;G<g;G++){const j=C[G],nt=w[G],Z=b[G],Q=x*T*4*G;for(let rt=0;rt<j.count;rt++){const dt=rt*ot;y===!0&&(a.fromBufferAttribute(j,rt),H[Q+dt+0]=a.x,H[Q+dt+1]=a.y,H[Q+dt+2]=a.z,H[Q+dt+3]=0),_===!0&&(a.fromBufferAttribute(nt,rt),H[Q+dt+4]=a.x,H[Q+dt+5]=a.y,H[Q+dt+6]=a.z,H[Q+dt+7]=0),R===!0&&(a.fromBufferAttribute(Z,rt),H[Q+dt+8]=a.x,H[Q+dt+9]=a.y,H[Q+dt+10]=a.z,H[Q+dt+11]=Z.itemSize===4?a.w:1)}}v={count:g,texture:$,size:new Dt(x,T)},r.set(h,v),h.addEventListener("dispose",U)}let u=0;for(let y=0;y<p.length;y++)u+=p[y];const f=h.morphTargetsRelative?1:1-u;d.getUniforms().setValue(i,"morphTargetBaseInfluence",f),d.getUniforms().setValue(i,"morphTargetInfluences",p),d.getUniforms().setValue(i,"morphTargetsTexture",v.texture,e),d.getUniforms().setValue(i,"morphTargetsTextureSize",v.size)}else{const m=p===void 0?0:p.length;let g=n[h.id];if(g===void 0||g.length!==m){g=[];for(let _=0;_<m;_++)g[_]=[_,0];n[h.id]=g}for(let _=0;_<m;_++){const R=g[_];R[0]=_,R[1]=p[_]}g.sort(zf);for(let _=0;_<8;_++)_<m&&g[_][1]?(o[_][0]=g[_][0],o[_][1]=g[_][1]):(o[_][0]=Number.MAX_SAFE_INTEGER,o[_][1]=0);o.sort(Ff);const v=h.morphAttributes.position,u=h.morphAttributes.normal;let f=0;for(let _=0;_<8;_++){const R=o[_],C=R[0],w=R[1];C!==Number.MAX_SAFE_INTEGER&&w?(v&&h.getAttribute("morphTarget"+_)!==v[C]&&h.setAttribute("morphTarget"+_,v[C]),u&&h.getAttribute("morphNormal"+_)!==u[C]&&h.setAttribute("morphNormal"+_,u[C]),s[_]=w,f+=w):(v&&h.hasAttribute("morphTarget"+_)===!0&&h.deleteAttribute("morphTarget"+_),u&&h.hasAttribute("morphNormal"+_)===!0&&h.deleteAttribute("morphNormal"+_),s[_]=0)}const y=h.morphTargetsRelative?1:1-f;d.getUniforms().setValue(i,"morphTargetBaseInfluence",y),d.getUniforms().setValue(i,"morphTargetInfluences",s)}}return{update:l}}function kf(i,t,e,n){let s=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,d=t.get(l,h);if(s.get(d)!==c&&(t.update(d),s.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const p=l.skeleton;s.get(p)!==c&&(p.update(),s.set(p,c))}return d}function a(){s=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}class Yl extends Ye{constructor(t,e,n,s,r,a,o,l,c,h){if(h=h!==void 0?h:oi,h!==oi&&h!==Ui)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===oi&&(n=kn),n===void 0&&h===Ui&&(n=ri),super(null,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:We,this.minFilter=l!==void 0?l:We,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const $l=new Ye,Kl=new Yl(1,1);Kl.compareFunction=Il;const Jl=new zl,jl=new Eh,Zl=new Wl,Wa=[],Xa=[],qa=new Float32Array(16),Ya=new Float32Array(9),$a=new Float32Array(4);function Bi(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=Wa[s];if(r===void 0&&(r=new Float32Array(s),Wa[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Le(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Pe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function rr(i,t){let e=Xa[t];e===void 0&&(e=new Int32Array(t),Xa[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Gf(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Hf(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;i.uniform2fv(this.addr,t),Pe(e,t)}}function Vf(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Le(e,t))return;i.uniform3fv(this.addr,t),Pe(e,t)}}function Wf(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;i.uniform4fv(this.addr,t),Pe(e,t)}}function Xf(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Le(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Pe(e,t)}else{if(Le(e,n))return;$a.set(n),i.uniformMatrix2fv(this.addr,!1,$a),Pe(e,n)}}function qf(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Le(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Pe(e,t)}else{if(Le(e,n))return;Ya.set(n),i.uniformMatrix3fv(this.addr,!1,Ya),Pe(e,n)}}function Yf(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Le(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Pe(e,t)}else{if(Le(e,n))return;qa.set(n),i.uniformMatrix4fv(this.addr,!1,qa),Pe(e,n)}}function $f(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Kf(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;i.uniform2iv(this.addr,t),Pe(e,t)}}function Jf(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Le(e,t))return;i.uniform3iv(this.addr,t),Pe(e,t)}}function jf(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;i.uniform4iv(this.addr,t),Pe(e,t)}}function Zf(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Qf(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;i.uniform2uiv(this.addr,t),Pe(e,t)}}function tp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Le(e,t))return;i.uniform3uiv(this.addr,t),Pe(e,t)}}function ep(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;i.uniform4uiv(this.addr,t),Pe(e,t)}}function np(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);const r=this.type===i.SAMPLER_2D_SHADOW?Kl:$l;e.setTexture2D(t||r,s)}function ip(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||jl,s)}function sp(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Zl,s)}function rp(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Jl,s)}function op(i){switch(i){case 5126:return Gf;case 35664:return Hf;case 35665:return Vf;case 35666:return Wf;case 35674:return Xf;case 35675:return qf;case 35676:return Yf;case 5124:case 35670:return $f;case 35667:case 35671:return Kf;case 35668:case 35672:return Jf;case 35669:case 35673:return jf;case 5125:return Zf;case 36294:return Qf;case 36295:return tp;case 36296:return ep;case 35678:case 36198:case 36298:case 36306:case 35682:return np;case 35679:case 36299:case 36307:return ip;case 35680:case 36300:case 36308:case 36293:return sp;case 36289:case 36303:case 36311:case 36292:return rp}}function ap(i,t){i.uniform1fv(this.addr,t)}function lp(i,t){const e=Bi(t,this.size,2);i.uniform2fv(this.addr,e)}function cp(i,t){const e=Bi(t,this.size,3);i.uniform3fv(this.addr,e)}function hp(i,t){const e=Bi(t,this.size,4);i.uniform4fv(this.addr,e)}function dp(i,t){const e=Bi(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function up(i,t){const e=Bi(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function fp(i,t){const e=Bi(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function pp(i,t){i.uniform1iv(this.addr,t)}function mp(i,t){i.uniform2iv(this.addr,t)}function gp(i,t){i.uniform3iv(this.addr,t)}function vp(i,t){i.uniform4iv(this.addr,t)}function _p(i,t){i.uniform1uiv(this.addr,t)}function xp(i,t){i.uniform2uiv(this.addr,t)}function Mp(i,t){i.uniform3uiv(this.addr,t)}function yp(i,t){i.uniform4uiv(this.addr,t)}function Sp(i,t,e){const n=this.cache,s=t.length,r=rr(e,s);Le(n,r)||(i.uniform1iv(this.addr,r),Pe(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||$l,r[a])}function Ep(i,t,e){const n=this.cache,s=t.length,r=rr(e,s);Le(n,r)||(i.uniform1iv(this.addr,r),Pe(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||jl,r[a])}function wp(i,t,e){const n=this.cache,s=t.length,r=rr(e,s);Le(n,r)||(i.uniform1iv(this.addr,r),Pe(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Zl,r[a])}function bp(i,t,e){const n=this.cache,s=t.length,r=rr(e,s);Le(n,r)||(i.uniform1iv(this.addr,r),Pe(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Jl,r[a])}function Tp(i){switch(i){case 5126:return ap;case 35664:return lp;case 35665:return cp;case 35666:return hp;case 35674:return dp;case 35675:return up;case 35676:return fp;case 5124:case 35670:return pp;case 35667:case 35671:return mp;case 35668:case 35672:return gp;case 35669:case 35673:return vp;case 5125:return _p;case 36294:return xp;case 36295:return Mp;case 36296:return yp;case 35678:case 36198:case 36298:case 36306:case 35682:return Sp;case 35679:case 36299:case 36307:return Ep;case 35680:case 36300:case 36308:case 36293:return wp;case 36289:case 36303:case 36311:case 36292:return bp}}class Ap{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=op(e.type)}}class Rp{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Tp(e.type)}}class Cp{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(t,e[o.id],n)}}}const qr=/(\w+)(\])?(\[|\.)?/g;function Ka(i,t){i.seq.push(t),i.map[t.id]=t}function Lp(i,t,e){const n=i.name,s=n.length;for(qr.lastIndex=0;;){const r=qr.exec(n),a=qr.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Ka(e,c===void 0?new Ap(o,i,t):new Rp(o,i,t));break}else{let d=e.map[o];d===void 0&&(d=new Cp(o),Ka(e,d)),e=d}}}class zs{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);Lp(r,a,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){const o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const a=t[s];a.id in e&&n.push(a)}return n}}function Ja(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const Pp=37297;let Dp=0;function Up(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}function Ip(i){const t=fe.getPrimaries(fe.workingColorSpace),e=fe.getPrimaries(i);let n;switch(t===e?n="":t===$s&&e===Ys?n="LinearDisplayP3ToLinearSRGB":t===Ys&&e===$s&&(n="LinearSRGBToLinearDisplayP3"),i){case Dn:case nr:return[n,"LinearTransferOETF"];case Ee:case vo:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function ja(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Up(i.getShaderSource(t),a)}else return s}function Np(i,t){const e=Ip(t);return`vec4 ${i}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function Op(i,t){let e;switch(t){case Yc:e="Linear";break;case $c:e="Reinhard";break;case Kc:e="OptimizedCineon";break;case El:e="ACESFilmic";break;case jc:e="AgX";break;case Jc:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function Fp(i){return[i.extensionDerivatives||i.envMapCubeUVHeight||i.bumpMap||i.normalMapTangentSpace||i.clearcoatNormalMap||i.flatShading||i.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(i.extensionFragDepth||i.logarithmicDepthBuffer)&&i.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",i.extensionDrawBuffers&&i.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(i.extensionShaderTextureLOD||i.envMap||i.transmission)&&i.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Ri).join(`
`)}function zp(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(Ri).join(`
`)}function Bp(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function kp(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Ri(i){return i!==""}function Za(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Qa(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Gp=/^[ \t]*#include +<([\w\d./]+)>/gm;function ao(i){return i.replace(Gp,Vp)}const Hp=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function Vp(i,t){let e=Qt[t];if(e===void 0){const n=Hp.get(t);if(n!==void 0)e=Qt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return ao(e)}const Wp=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function tl(i){return i.replace(Wp,Xp)}function Xp(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function el(i){let t="precision "+i.precision+` float;
precision `+i.precision+" int;";return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function qp(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Ml?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===yl?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Cn&&(t="SHADOWMAP_TYPE_VSM"),t}function Yp(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Pi:case Di:t="ENVMAP_TYPE_CUBE";break;case er:t="ENVMAP_TYPE_CUBE_UV";break}return t}function $p(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Di:t="ENVMAP_MODE_REFRACTION";break}return t}function Kp(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Sl:t="ENVMAP_BLENDING_MULTIPLY";break;case Xc:t="ENVMAP_BLENDING_MIX";break;case qc:t="ENVMAP_BLENDING_ADD";break}return t}function Jp(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function jp(i,t,e,n){const s=i.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=qp(e),c=Yp(e),h=$p(e),d=Kp(e),p=Jp(e),m=e.isWebGL2?"":Fp(e),g=zp(e),v=Bp(r),u=s.createProgram();let f,y,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(Ri).join(`
`),f.length>0&&(f+=`
`),y=[m,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(Ri).join(`
`),y.length>0&&(y+=`
`)):(f=[el(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ri).join(`
`),y=[m,el(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Vn?"#define TONE_MAPPING":"",e.toneMapping!==Vn?Qt.tonemapping_pars_fragment:"",e.toneMapping!==Vn?Op("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Qt.colorspace_pars_fragment,Np("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ri).join(`
`)),a=ao(a),a=Za(a,e),a=Qa(a,e),o=ao(o),o=Za(o,e),o=Qa(o,e),a=tl(a),o=tl(o),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,f=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,y=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===xa?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===xa?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);const R=_+f+a,C=_+y+o,w=Ja(s,s.VERTEX_SHADER,R),b=Ja(s,s.FRAGMENT_SHADER,C);s.attachShader(u,w),s.attachShader(u,b),e.index0AttributeName!==void 0?s.bindAttribLocation(u,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(u,0,"position"),s.linkProgram(u);function B($){if(i.debug.checkShaderErrors){const ot=s.getProgramInfoLog(u).trim(),U=s.getShaderInfoLog(w).trim(),G=s.getShaderInfoLog(b).trim();let j=!0,nt=!0;if(s.getProgramParameter(u,s.LINK_STATUS)===!1)if(j=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,u,w,b);else{const Z=ja(s,w,"vertex"),Q=ja(s,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(u,s.VALIDATE_STATUS)+`

Program Info Log: `+ot+`
`+Z+`
`+Q)}else ot!==""?console.warn("THREE.WebGLProgram: Program Info Log:",ot):(U===""||G==="")&&(nt=!1);nt&&($.diagnostics={runnable:j,programLog:ot,vertexShader:{log:U,prefix:f},fragmentShader:{log:G,prefix:y}})}s.deleteShader(w),s.deleteShader(b),x=new zs(s,u),T=kp(s,u)}let x;this.getUniforms=function(){return x===void 0&&B(this),x};let T;this.getAttributes=function(){return T===void 0&&B(this),T};let H=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return H===!1&&(H=s.getProgramParameter(u,Pp)),H},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(u),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Dp++,this.cacheKey=t,this.usedTimes=1,this.program=u,this.vertexShader=w,this.fragmentShader=b,this}let Zp=0;class Qp{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new t0(t),e.set(t,n)),n}}class t0{constructor(t){this.id=Zp++,this.code=t,this.usedTimes=0}}function e0(i,t,e,n,s,r,a){const o=new xo,l=new Qp,c=[],h=s.isWebGL2,d=s.logarithmicDepthBuffer,p=s.vertexTextures;let m=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(x){return x===0?"uv":`uv${x}`}function u(x,T,H,$,ot){const U=$.fog,G=ot.geometry,j=x.isMeshStandardMaterial?$.environment:null,nt=(x.isMeshStandardMaterial?e:t).get(x.envMap||j),Z=nt&&nt.mapping===er?nt.image.height:null,Q=g[x.type];x.precision!==null&&(m=s.getMaxPrecision(x.precision),m!==x.precision&&console.warn("THREE.WebGLProgram.getParameters:",x.precision,"not supported, using",m,"instead."));const rt=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,dt=rt!==void 0?rt.length:0;let St=0;G.morphAttributes.position!==void 0&&(St=1),G.morphAttributes.normal!==void 0&&(St=2),G.morphAttributes.color!==void 0&&(St=3);let P,O,K,it;if(Q){const xt=_n[Q];P=xt.vertexShader,O=xt.fragmentShader}else P=x.vertexShader,O=x.fragmentShader,l.update(x),K=l.getVertexShaderID(x),it=l.getFragmentShaderID(x);const lt=i.getRenderTarget(),bt=ot.isInstancedMesh===!0,vt=ot.isBatchedMesh===!0,Tt=!!x.map,Ht=!!x.matcap,z=!!nt,xe=!!x.aoMap,Ot=!!x.lightMap,zt=!!x.bumpMap,Ct=!!x.normalMap,qt=!!x.displacementMap,Ut=!!x.emissiveMap,S=!!x.metalnessMap,M=!!x.roughnessMap,k=x.anisotropy>0,ht=x.clearcoat>0,ct=x.iridescence>0,ft=x.sheen>0,Nt=x.transmission>0,Et=k&&!!x.anisotropyMap,At=ht&&!!x.clearcoatMap,Ft=ht&&!!x.clearcoatNormalMap,$t=ht&&!!x.clearcoatRoughnessMap,N=ct&&!!x.iridescenceMap,tt=ct&&!!x.iridescenceThicknessMap,J=ft&&!!x.sheenColorMap,ut=ft&&!!x.sheenRoughnessMap,gt=!!x.specularMap,X=!!x.specularColorMap,wt=!!x.specularIntensityMap,Vt=Nt&&!!x.transmissionMap,ce=Nt&&!!x.thicknessMap,Yt=!!x.gradientMap,mt=!!x.alphaMap,I=x.alphaTest>0,Mt=!!x.alphaHash,yt=!!x.extensions,A=!!G.attributes.uv1,L=!!G.attributes.uv2,V=!!G.attributes.uv3;let et=Vn;return x.toneMapped&&(lt===null||lt.isXRRenderTarget===!0)&&(et=i.toneMapping),{isWebGL2:h,shaderID:Q,shaderType:x.type,shaderName:x.name,vertexShader:P,fragmentShader:O,defines:x.defines,customVertexShaderID:K,customFragmentShaderID:it,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:m,batching:vt,instancing:bt,instancingColor:bt&&ot.instanceColor!==null,supportsVertexTextures:p,outputColorSpace:lt===null?i.outputColorSpace:lt.isXRRenderTarget===!0?lt.texture.colorSpace:Dn,map:Tt,matcap:Ht,envMap:z,envMapMode:z&&nt.mapping,envMapCubeUVHeight:Z,aoMap:xe,lightMap:Ot,bumpMap:zt,normalMap:Ct,displacementMap:p&&qt,emissiveMap:Ut,normalMapObjectSpace:Ct&&x.normalMapType===ch,normalMapTangentSpace:Ct&&x.normalMapType===Ul,metalnessMap:S,roughnessMap:M,anisotropy:k,anisotropyMap:Et,clearcoat:ht,clearcoatMap:At,clearcoatNormalMap:Ft,clearcoatRoughnessMap:$t,iridescence:ct,iridescenceMap:N,iridescenceThicknessMap:tt,sheen:ft,sheenColorMap:J,sheenRoughnessMap:ut,specularMap:gt,specularColorMap:X,specularIntensityMap:wt,transmission:Nt,transmissionMap:Vt,thicknessMap:ce,gradientMap:Yt,opaque:x.transparent===!1&&x.blending===Ci,alphaMap:mt,alphaTest:I,alphaHash:Mt,combine:x.combine,mapUv:Tt&&v(x.map.channel),aoMapUv:xe&&v(x.aoMap.channel),lightMapUv:Ot&&v(x.lightMap.channel),bumpMapUv:zt&&v(x.bumpMap.channel),normalMapUv:Ct&&v(x.normalMap.channel),displacementMapUv:qt&&v(x.displacementMap.channel),emissiveMapUv:Ut&&v(x.emissiveMap.channel),metalnessMapUv:S&&v(x.metalnessMap.channel),roughnessMapUv:M&&v(x.roughnessMap.channel),anisotropyMapUv:Et&&v(x.anisotropyMap.channel),clearcoatMapUv:At&&v(x.clearcoatMap.channel),clearcoatNormalMapUv:Ft&&v(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$t&&v(x.clearcoatRoughnessMap.channel),iridescenceMapUv:N&&v(x.iridescenceMap.channel),iridescenceThicknessMapUv:tt&&v(x.iridescenceThicknessMap.channel),sheenColorMapUv:J&&v(x.sheenColorMap.channel),sheenRoughnessMapUv:ut&&v(x.sheenRoughnessMap.channel),specularMapUv:gt&&v(x.specularMap.channel),specularColorMapUv:X&&v(x.specularColorMap.channel),specularIntensityMapUv:wt&&v(x.specularIntensityMap.channel),transmissionMapUv:Vt&&v(x.transmissionMap.channel),thicknessMapUv:ce&&v(x.thicknessMap.channel),alphaMapUv:mt&&v(x.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(Ct||k),vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,vertexUv1s:A,vertexUv2s:L,vertexUv3s:V,pointsUvs:ot.isPoints===!0&&!!G.attributes.uv&&(Tt||mt),fog:!!U,useFog:x.fog===!0,fogExp2:U&&U.isFogExp2,flatShading:x.flatShading===!0,sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,skinning:ot.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:dt,morphTextureStride:St,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&H.length>0,shadowMapType:i.shadowMap.type,toneMapping:et,useLegacyLights:i._useLegacyLights,decodeVideoTexture:Tt&&x.map.isVideoTexture===!0&&fe.getTransfer(x.map.colorSpace)===ve,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===fn,flipSided:x.side===qe,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionDerivatives:yt&&x.extensions.derivatives===!0,extensionFragDepth:yt&&x.extensions.fragDepth===!0,extensionDrawBuffers:yt&&x.extensions.drawBuffers===!0,extensionShaderTextureLOD:yt&&x.extensions.shaderTextureLOD===!0,extensionClipCullDistance:yt&&x.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()}}function f(x){const T=[];if(x.shaderID?T.push(x.shaderID):(T.push(x.customVertexShaderID),T.push(x.customFragmentShaderID)),x.defines!==void 0)for(const H in x.defines)T.push(H),T.push(x.defines[H]);return x.isRawShaderMaterial===!1&&(y(T,x),_(T,x),T.push(i.outputColorSpace)),T.push(x.customProgramCacheKey),T.join()}function y(x,T){x.push(T.precision),x.push(T.outputColorSpace),x.push(T.envMapMode),x.push(T.envMapCubeUVHeight),x.push(T.mapUv),x.push(T.alphaMapUv),x.push(T.lightMapUv),x.push(T.aoMapUv),x.push(T.bumpMapUv),x.push(T.normalMapUv),x.push(T.displacementMapUv),x.push(T.emissiveMapUv),x.push(T.metalnessMapUv),x.push(T.roughnessMapUv),x.push(T.anisotropyMapUv),x.push(T.clearcoatMapUv),x.push(T.clearcoatNormalMapUv),x.push(T.clearcoatRoughnessMapUv),x.push(T.iridescenceMapUv),x.push(T.iridescenceThicknessMapUv),x.push(T.sheenColorMapUv),x.push(T.sheenRoughnessMapUv),x.push(T.specularMapUv),x.push(T.specularColorMapUv),x.push(T.specularIntensityMapUv),x.push(T.transmissionMapUv),x.push(T.thicknessMapUv),x.push(T.combine),x.push(T.fogExp2),x.push(T.sizeAttenuation),x.push(T.morphTargetsCount),x.push(T.morphAttributeCount),x.push(T.numDirLights),x.push(T.numPointLights),x.push(T.numSpotLights),x.push(T.numSpotLightMaps),x.push(T.numHemiLights),x.push(T.numRectAreaLights),x.push(T.numDirLightShadows),x.push(T.numPointLightShadows),x.push(T.numSpotLightShadows),x.push(T.numSpotLightShadowsWithMaps),x.push(T.numLightProbes),x.push(T.shadowMapType),x.push(T.toneMapping),x.push(T.numClippingPlanes),x.push(T.numClipIntersection),x.push(T.depthPacking)}function _(x,T){o.disableAll(),T.isWebGL2&&o.enable(0),T.supportsVertexTextures&&o.enable(1),T.instancing&&o.enable(2),T.instancingColor&&o.enable(3),T.matcap&&o.enable(4),T.envMap&&o.enable(5),T.normalMapObjectSpace&&o.enable(6),T.normalMapTangentSpace&&o.enable(7),T.clearcoat&&o.enable(8),T.iridescence&&o.enable(9),T.alphaTest&&o.enable(10),T.vertexColors&&o.enable(11),T.vertexAlphas&&o.enable(12),T.vertexUv1s&&o.enable(13),T.vertexUv2s&&o.enable(14),T.vertexUv3s&&o.enable(15),T.vertexTangents&&o.enable(16),T.anisotropy&&o.enable(17),T.alphaHash&&o.enable(18),T.batching&&o.enable(19),x.push(o.mask),o.disableAll(),T.fog&&o.enable(0),T.useFog&&o.enable(1),T.flatShading&&o.enable(2),T.logarithmicDepthBuffer&&o.enable(3),T.skinning&&o.enable(4),T.morphTargets&&o.enable(5),T.morphNormals&&o.enable(6),T.morphColors&&o.enable(7),T.premultipliedAlpha&&o.enable(8),T.shadowMapEnabled&&o.enable(9),T.useLegacyLights&&o.enable(10),T.doubleSided&&o.enable(11),T.flipSided&&o.enable(12),T.useDepthPacking&&o.enable(13),T.dithering&&o.enable(14),T.transmission&&o.enable(15),T.sheen&&o.enable(16),T.opaque&&o.enable(17),T.pointsUvs&&o.enable(18),T.decodeVideoTexture&&o.enable(19),x.push(o.mask)}function R(x){const T=g[x.type];let H;if(T){const $=_n[T];H=Oh.clone($.uniforms)}else H=x.uniforms;return H}function C(x,T){let H;for(let $=0,ot=c.length;$<ot;$++){const U=c[$];if(U.cacheKey===T){H=U,++H.usedTimes;break}}return H===void 0&&(H=new jp(i,T,x,r),c.push(H)),H}function w(x){if(--x.usedTimes===0){const T=c.indexOf(x);c[T]=c[c.length-1],c.pop(),x.destroy()}}function b(x){l.remove(x)}function B(){l.dispose()}return{getParameters:u,getProgramCacheKey:f,getUniforms:R,acquireProgram:C,releaseProgram:w,releaseShaderCache:b,programs:c,dispose:B}}function n0(){let i=new WeakMap;function t(r){let a=i.get(r);return a===void 0&&(a={},i.set(r,a)),a}function e(r){i.delete(r)}function n(r,a,o){i.get(r)[a]=o}function s(){i=new WeakMap}return{get:t,remove:e,update:n,dispose:s}}function i0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function nl(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function il(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(d,p,m,g,v,u){let f=i[t];return f===void 0?(f={id:d.id,object:d,geometry:p,material:m,groupOrder:g,renderOrder:d.renderOrder,z:v,group:u},i[t]=f):(f.id=d.id,f.object=d,f.geometry=p,f.material=m,f.groupOrder=g,f.renderOrder=d.renderOrder,f.z=v,f.group=u),t++,f}function o(d,p,m,g,v,u){const f=a(d,p,m,g,v,u);m.transmission>0?n.push(f):m.transparent===!0?s.push(f):e.push(f)}function l(d,p,m,g,v,u){const f=a(d,p,m,g,v,u);m.transmission>0?n.unshift(f):m.transparent===!0?s.unshift(f):e.unshift(f)}function c(d,p){e.length>1&&e.sort(d||i0),n.length>1&&n.sort(p||nl),s.length>1&&s.sort(p||nl)}function h(){for(let d=t,p=i.length;d<p;d++){const m=i[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function s0(){let i=new WeakMap;function t(n,s){const r=i.get(n);let a;return r===void 0?(a=new il,i.set(n,[a])):s>=r.length?(a=new il,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function r0(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new D,color:new ne};break;case"SpotLight":e={position:new D,direction:new D,color:new ne,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new ne,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new ne,groundColor:new ne};break;case"RectAreaLight":e={color:new ne,position:new D,halfWidth:new D,halfHeight:new D};break}return i[t.id]=e,e}}}function o0(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let a0=0;function l0(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function c0(i,t){const e=new r0,n=o0(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)s.probe.push(new D);const r=new D,a=new be,o=new be;function l(h,d){let p=0,m=0,g=0;for(let $=0;$<9;$++)s.probe[$].set(0,0,0);let v=0,u=0,f=0,y=0,_=0,R=0,C=0,w=0,b=0,B=0,x=0;h.sort(l0);const T=d===!0?Math.PI:1;for(let $=0,ot=h.length;$<ot;$++){const U=h[$],G=U.color,j=U.intensity,nt=U.distance,Z=U.shadow&&U.shadow.map?U.shadow.map.texture:null;if(U.isAmbientLight)p+=G.r*j*T,m+=G.g*j*T,g+=G.b*j*T;else if(U.isLightProbe){for(let Q=0;Q<9;Q++)s.probe[Q].addScaledVector(U.sh.coefficients[Q],j);x++}else if(U.isDirectionalLight){const Q=e.get(U);if(Q.color.copy(U.color).multiplyScalar(U.intensity*T),U.castShadow){const rt=U.shadow,dt=n.get(U);dt.shadowBias=rt.bias,dt.shadowNormalBias=rt.normalBias,dt.shadowRadius=rt.radius,dt.shadowMapSize=rt.mapSize,s.directionalShadow[v]=dt,s.directionalShadowMap[v]=Z,s.directionalShadowMatrix[v]=U.shadow.matrix,R++}s.directional[v]=Q,v++}else if(U.isSpotLight){const Q=e.get(U);Q.position.setFromMatrixPosition(U.matrixWorld),Q.color.copy(G).multiplyScalar(j*T),Q.distance=nt,Q.coneCos=Math.cos(U.angle),Q.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),Q.decay=U.decay,s.spot[f]=Q;const rt=U.shadow;if(U.map&&(s.spotLightMap[b]=U.map,b++,rt.updateMatrices(U),U.castShadow&&B++),s.spotLightMatrix[f]=rt.matrix,U.castShadow){const dt=n.get(U);dt.shadowBias=rt.bias,dt.shadowNormalBias=rt.normalBias,dt.shadowRadius=rt.radius,dt.shadowMapSize=rt.mapSize,s.spotShadow[f]=dt,s.spotShadowMap[f]=Z,w++}f++}else if(U.isRectAreaLight){const Q=e.get(U);Q.color.copy(G).multiplyScalar(j),Q.halfWidth.set(U.width*.5,0,0),Q.halfHeight.set(0,U.height*.5,0),s.rectArea[y]=Q,y++}else if(U.isPointLight){const Q=e.get(U);if(Q.color.copy(U.color).multiplyScalar(U.intensity*T),Q.distance=U.distance,Q.decay=U.decay,U.castShadow){const rt=U.shadow,dt=n.get(U);dt.shadowBias=rt.bias,dt.shadowNormalBias=rt.normalBias,dt.shadowRadius=rt.radius,dt.shadowMapSize=rt.mapSize,dt.shadowCameraNear=rt.camera.near,dt.shadowCameraFar=rt.camera.far,s.pointShadow[u]=dt,s.pointShadowMap[u]=Z,s.pointShadowMatrix[u]=U.shadow.matrix,C++}s.point[u]=Q,u++}else if(U.isHemisphereLight){const Q=e.get(U);Q.skyColor.copy(U.color).multiplyScalar(j*T),Q.groundColor.copy(U.groundColor).multiplyScalar(j*T),s.hemi[_]=Q,_++}}y>0&&(t.isWebGL2?i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=_t.LTC_FLOAT_1,s.rectAreaLTC2=_t.LTC_FLOAT_2):(s.rectAreaLTC1=_t.LTC_HALF_1,s.rectAreaLTC2=_t.LTC_HALF_2):i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=_t.LTC_FLOAT_1,s.rectAreaLTC2=_t.LTC_FLOAT_2):i.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=_t.LTC_HALF_1,s.rectAreaLTC2=_t.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=p,s.ambient[1]=m,s.ambient[2]=g;const H=s.hash;(H.directionalLength!==v||H.pointLength!==u||H.spotLength!==f||H.rectAreaLength!==y||H.hemiLength!==_||H.numDirectionalShadows!==R||H.numPointShadows!==C||H.numSpotShadows!==w||H.numSpotMaps!==b||H.numLightProbes!==x)&&(s.directional.length=v,s.spot.length=f,s.rectArea.length=y,s.point.length=u,s.hemi.length=_,s.directionalShadow.length=R,s.directionalShadowMap.length=R,s.pointShadow.length=C,s.pointShadowMap.length=C,s.spotShadow.length=w,s.spotShadowMap.length=w,s.directionalShadowMatrix.length=R,s.pointShadowMatrix.length=C,s.spotLightMatrix.length=w+b-B,s.spotLightMap.length=b,s.numSpotLightShadowsWithMaps=B,s.numLightProbes=x,H.directionalLength=v,H.pointLength=u,H.spotLength=f,H.rectAreaLength=y,H.hemiLength=_,H.numDirectionalShadows=R,H.numPointShadows=C,H.numSpotShadows=w,H.numSpotMaps=b,H.numLightProbes=x,s.version=a0++)}function c(h,d){let p=0,m=0,g=0,v=0,u=0;const f=d.matrixWorldInverse;for(let y=0,_=h.length;y<_;y++){const R=h[y];if(R.isDirectionalLight){const C=s.directional[p];C.direction.setFromMatrixPosition(R.matrixWorld),r.setFromMatrixPosition(R.target.matrixWorld),C.direction.sub(r),C.direction.transformDirection(f),p++}else if(R.isSpotLight){const C=s.spot[g];C.position.setFromMatrixPosition(R.matrixWorld),C.position.applyMatrix4(f),C.direction.setFromMatrixPosition(R.matrixWorld),r.setFromMatrixPosition(R.target.matrixWorld),C.direction.sub(r),C.direction.transformDirection(f),g++}else if(R.isRectAreaLight){const C=s.rectArea[v];C.position.setFromMatrixPosition(R.matrixWorld),C.position.applyMatrix4(f),o.identity(),a.copy(R.matrixWorld),a.premultiply(f),o.extractRotation(a),C.halfWidth.set(R.width*.5,0,0),C.halfHeight.set(0,R.height*.5,0),C.halfWidth.applyMatrix4(o),C.halfHeight.applyMatrix4(o),v++}else if(R.isPointLight){const C=s.point[m];C.position.setFromMatrixPosition(R.matrixWorld),C.position.applyMatrix4(f),m++}else if(R.isHemisphereLight){const C=s.hemi[u];C.direction.setFromMatrixPosition(R.matrixWorld),C.direction.transformDirection(f),u++}}}return{setup:l,setupView:c,state:s}}function sl(i,t){const e=new c0(i,t),n=[],s=[];function r(){n.length=0,s.length=0}function a(d){n.push(d)}function o(d){s.push(d)}function l(d){e.setup(n,d)}function c(d){e.setupView(n,d)}return{init:r,state:{lightsArray:n,shadowsArray:s,lights:e},setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function h0(i,t){let e=new WeakMap;function n(r,a=0){const o=e.get(r);let l;return o===void 0?(l=new sl(i,t),e.set(r,[l])):a>=o.length?(l=new sl(i,t),o.push(l)):l=o[a],l}function s(){e=new WeakMap}return{get:n,dispose:s}}class d0 extends zi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ah,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class u0 extends zi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const f0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,p0=`uniform sampler2D shadow_pass;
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
}`;function m0(i,t,e){let n=new Mo;const s=new Dt,r=new Dt,a=new ye,o=new d0({depthPacking:lh}),l=new u0,c={},h=e.maxTextureSize,d={[qn]:qe,[qe]:qn,[fn]:fn},p=new ci({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Dt},radius:{value:4}},vertexShader:f0,fragmentShader:p0}),m=p.clone();m.defines.HORIZONTAL_PASS=1;const g=new $e;g.setAttribute("position",new tn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Rt(g,p),u=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ml;let f=this.type;this.render=function(w,b,B){if(u.enabled===!1||u.autoUpdate===!1&&u.needsUpdate===!1||w.length===0)return;const x=i.getRenderTarget(),T=i.getActiveCubeFace(),H=i.getActiveMipmapLevel(),$=i.state;$.setBlending(Hn),$.buffers.color.setClear(1,1,1,1),$.buffers.depth.setTest(!0),$.setScissorTest(!1);const ot=f!==Cn&&this.type===Cn,U=f===Cn&&this.type!==Cn;for(let G=0,j=w.length;G<j;G++){const nt=w[G],Z=nt.shadow;if(Z===void 0){console.warn("THREE.WebGLShadowMap:",nt,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;s.copy(Z.mapSize);const Q=Z.getFrameExtents();if(s.multiply(Q),r.copy(Z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Q.x),s.x=r.x*Q.x,Z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Q.y),s.y=r.y*Q.y,Z.mapSize.y=r.y)),Z.map===null||ot===!0||U===!0){const dt=this.type!==Cn?{minFilter:We,magFilter:We}:{};Z.map!==null&&Z.map.dispose(),Z.map=new li(s.x,s.y,dt),Z.map.texture.name=nt.name+".shadowMap",Z.camera.updateProjectionMatrix()}i.setRenderTarget(Z.map),i.clear();const rt=Z.getViewportCount();for(let dt=0;dt<rt;dt++){const St=Z.getViewport(dt);a.set(r.x*St.x,r.y*St.y,r.x*St.z,r.y*St.w),$.viewport(a),Z.updateMatrices(nt,dt),n=Z.getFrustum(),R(b,B,Z.camera,nt,this.type)}Z.isPointLightShadow!==!0&&this.type===Cn&&y(Z,B),Z.needsUpdate=!1}f=this.type,u.needsUpdate=!1,i.setRenderTarget(x,T,H)};function y(w,b){const B=t.update(v);p.defines.VSM_SAMPLES!==w.blurSamples&&(p.defines.VSM_SAMPLES=w.blurSamples,m.defines.VSM_SAMPLES=w.blurSamples,p.needsUpdate=!0,m.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new li(s.x,s.y)),p.uniforms.shadow_pass.value=w.map.texture,p.uniforms.resolution.value=w.mapSize,p.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(b,null,B,p,v,null),m.uniforms.shadow_pass.value=w.mapPass.texture,m.uniforms.resolution.value=w.mapSize,m.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(b,null,B,m,v,null)}function _(w,b,B,x){let T=null;const H=B.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(H!==void 0)T=H;else if(T=B.isPointLight===!0?l:o,i.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0){const $=T.uuid,ot=b.uuid;let U=c[$];U===void 0&&(U={},c[$]=U);let G=U[ot];G===void 0&&(G=T.clone(),U[ot]=G,b.addEventListener("dispose",C)),T=G}if(T.visible=b.visible,T.wireframe=b.wireframe,x===Cn?T.side=b.shadowSide!==null?b.shadowSide:b.side:T.side=b.shadowSide!==null?b.shadowSide:d[b.side],T.alphaMap=b.alphaMap,T.alphaTest=b.alphaTest,T.map=b.map,T.clipShadows=b.clipShadows,T.clippingPlanes=b.clippingPlanes,T.clipIntersection=b.clipIntersection,T.displacementMap=b.displacementMap,T.displacementScale=b.displacementScale,T.displacementBias=b.displacementBias,T.wireframeLinewidth=b.wireframeLinewidth,T.linewidth=b.linewidth,B.isPointLight===!0&&T.isMeshDistanceMaterial===!0){const $=i.properties.get(T);$.light=B}return T}function R(w,b,B,x,T){if(w.visible===!1)return;if(w.layers.test(b.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&T===Cn)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,w.matrixWorld);const ot=t.update(w),U=w.material;if(Array.isArray(U)){const G=ot.groups;for(let j=0,nt=G.length;j<nt;j++){const Z=G[j],Q=U[Z.materialIndex];if(Q&&Q.visible){const rt=_(w,Q,x,T);w.onBeforeShadow(i,w,b,B,ot,rt,Z),i.renderBufferDirect(B,null,ot,rt,w,Z),w.onAfterShadow(i,w,b,B,ot,rt,Z)}}}else if(U.visible){const G=_(w,U,x,T);w.onBeforeShadow(i,w,b,B,ot,G,null),i.renderBufferDirect(B,null,ot,G,w,null),w.onAfterShadow(i,w,b,B,ot,G,null)}}const $=w.children;for(let ot=0,U=$.length;ot<U;ot++)R($[ot],b,B,x,T)}function C(w){w.target.removeEventListener("dispose",C);for(const B in c){const x=c[B],T=w.target.uuid;T in x&&(x[T].dispose(),delete x[T])}}}function g0(i,t,e){const n=e.isWebGL2;function s(){let I=!1;const Mt=new ye;let yt=null;const A=new ye(0,0,0,0);return{setMask:function(L){yt!==L&&!I&&(i.colorMask(L,L,L,L),yt=L)},setLocked:function(L){I=L},setClear:function(L,V,et,pt,xt){xt===!0&&(L*=pt,V*=pt,et*=pt),Mt.set(L,V,et,pt),A.equals(Mt)===!1&&(i.clearColor(L,V,et,pt),A.copy(Mt))},reset:function(){I=!1,yt=null,A.set(-1,0,0,0)}}}function r(){let I=!1,Mt=null,yt=null,A=null;return{setTest:function(L){L?vt(i.DEPTH_TEST):Tt(i.DEPTH_TEST)},setMask:function(L){Mt!==L&&!I&&(i.depthMask(L),Mt=L)},setFunc:function(L){if(yt!==L){switch(L){case zc:i.depthFunc(i.NEVER);break;case Bc:i.depthFunc(i.ALWAYS);break;case kc:i.depthFunc(i.LESS);break;case Ws:i.depthFunc(i.LEQUAL);break;case Gc:i.depthFunc(i.EQUAL);break;case Hc:i.depthFunc(i.GEQUAL);break;case Vc:i.depthFunc(i.GREATER);break;case Wc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}yt=L}},setLocked:function(L){I=L},setClear:function(L){A!==L&&(i.clearDepth(L),A=L)},reset:function(){I=!1,Mt=null,yt=null,A=null}}}function a(){let I=!1,Mt=null,yt=null,A=null,L=null,V=null,et=null,pt=null,xt=null;return{setTest:function(st){I||(st?vt(i.STENCIL_TEST):Tt(i.STENCIL_TEST))},setMask:function(st){Mt!==st&&!I&&(i.stencilMask(st),Mt=st)},setFunc:function(st,Pt,It){(yt!==st||A!==Pt||L!==It)&&(i.stencilFunc(st,Pt,It),yt=st,A=Pt,L=It)},setOp:function(st,Pt,It){(V!==st||et!==Pt||pt!==It)&&(i.stencilOp(st,Pt,It),V=st,et=Pt,pt=It)},setLocked:function(st){I=st},setClear:function(st){xt!==st&&(i.clearStencil(st),xt=st)},reset:function(){I=!1,Mt=null,yt=null,A=null,L=null,V=null,et=null,pt=null,xt=null}}}const o=new s,l=new r,c=new a,h=new WeakMap,d=new WeakMap;let p={},m={},g=new WeakMap,v=[],u=null,f=!1,y=null,_=null,R=null,C=null,w=null,b=null,B=null,x=new ne(0,0,0),T=0,H=!1,$=null,ot=null,U=null,G=null,j=null;const nt=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let Z=!1,Q=0;const rt=i.getParameter(i.VERSION);rt.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(rt)[1]),Z=Q>=1):rt.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(rt)[1]),Z=Q>=2);let dt=null,St={};const P=i.getParameter(i.SCISSOR_BOX),O=i.getParameter(i.VIEWPORT),K=new ye().fromArray(P),it=new ye().fromArray(O);function lt(I,Mt,yt,A){const L=new Uint8Array(4),V=i.createTexture();i.bindTexture(I,V),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let et=0;et<yt;et++)n&&(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)?i.texImage3D(Mt,0,i.RGBA,1,1,A,0,i.RGBA,i.UNSIGNED_BYTE,L):i.texImage2D(Mt+et,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,L);return V}const bt={};bt[i.TEXTURE_2D]=lt(i.TEXTURE_2D,i.TEXTURE_2D,1),bt[i.TEXTURE_CUBE_MAP]=lt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(bt[i.TEXTURE_2D_ARRAY]=lt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),bt[i.TEXTURE_3D]=lt(i.TEXTURE_3D,i.TEXTURE_3D,1,1)),o.setClear(0,0,0,1),l.setClear(1),c.setClear(0),vt(i.DEPTH_TEST),l.setFunc(Ws),Ut(!1),S(Bo),vt(i.CULL_FACE),Ct(Hn);function vt(I){p[I]!==!0&&(i.enable(I),p[I]=!0)}function Tt(I){p[I]!==!1&&(i.disable(I),p[I]=!1)}function Ht(I,Mt){return m[I]!==Mt?(i.bindFramebuffer(I,Mt),m[I]=Mt,n&&(I===i.DRAW_FRAMEBUFFER&&(m[i.FRAMEBUFFER]=Mt),I===i.FRAMEBUFFER&&(m[i.DRAW_FRAMEBUFFER]=Mt)),!0):!1}function z(I,Mt){let yt=v,A=!1;if(I)if(yt=g.get(Mt),yt===void 0&&(yt=[],g.set(Mt,yt)),I.isWebGLMultipleRenderTargets){const L=I.texture;if(yt.length!==L.length||yt[0]!==i.COLOR_ATTACHMENT0){for(let V=0,et=L.length;V<et;V++)yt[V]=i.COLOR_ATTACHMENT0+V;yt.length=L.length,A=!0}}else yt[0]!==i.COLOR_ATTACHMENT0&&(yt[0]=i.COLOR_ATTACHMENT0,A=!0);else yt[0]!==i.BACK&&(yt[0]=i.BACK,A=!0);A&&(e.isWebGL2?i.drawBuffers(yt):t.get("WEBGL_draw_buffers").drawBuffersWEBGL(yt))}function xe(I){return u!==I?(i.useProgram(I),u=I,!0):!1}const Ot={[ei]:i.FUNC_ADD,[Ec]:i.FUNC_SUBTRACT,[wc]:i.FUNC_REVERSE_SUBTRACT};if(n)Ot[Vo]=i.MIN,Ot[Wo]=i.MAX;else{const I=t.get("EXT_blend_minmax");I!==null&&(Ot[Vo]=I.MIN_EXT,Ot[Wo]=I.MAX_EXT)}const zt={[bc]:i.ZERO,[Tc]:i.ONE,[Ac]:i.SRC_COLOR,[eo]:i.SRC_ALPHA,[Uc]:i.SRC_ALPHA_SATURATE,[Pc]:i.DST_COLOR,[Cc]:i.DST_ALPHA,[Rc]:i.ONE_MINUS_SRC_COLOR,[no]:i.ONE_MINUS_SRC_ALPHA,[Dc]:i.ONE_MINUS_DST_COLOR,[Lc]:i.ONE_MINUS_DST_ALPHA,[Ic]:i.CONSTANT_COLOR,[Nc]:i.ONE_MINUS_CONSTANT_COLOR,[Oc]:i.CONSTANT_ALPHA,[Fc]:i.ONE_MINUS_CONSTANT_ALPHA};function Ct(I,Mt,yt,A,L,V,et,pt,xt,st){if(I===Hn){f===!0&&(Tt(i.BLEND),f=!1);return}if(f===!1&&(vt(i.BLEND),f=!0),I!==Sc){if(I!==y||st!==H){if((_!==ei||w!==ei)&&(i.blendEquation(i.FUNC_ADD),_=ei,w=ei),st)switch(I){case Ci:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ko:i.blendFunc(i.ONE,i.ONE);break;case Go:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ho:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}else switch(I){case Ci:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ko:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Go:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ho:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}R=null,C=null,b=null,B=null,x.set(0,0,0),T=0,y=I,H=st}return}L=L||Mt,V=V||yt,et=et||A,(Mt!==_||L!==w)&&(i.blendEquationSeparate(Ot[Mt],Ot[L]),_=Mt,w=L),(yt!==R||A!==C||V!==b||et!==B)&&(i.blendFuncSeparate(zt[yt],zt[A],zt[V],zt[et]),R=yt,C=A,b=V,B=et),(pt.equals(x)===!1||xt!==T)&&(i.blendColor(pt.r,pt.g,pt.b,xt),x.copy(pt),T=xt),y=I,H=!1}function qt(I,Mt){I.side===fn?Tt(i.CULL_FACE):vt(i.CULL_FACE);let yt=I.side===qe;Mt&&(yt=!yt),Ut(yt),I.blending===Ci&&I.transparent===!1?Ct(Hn):Ct(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),l.setFunc(I.depthFunc),l.setTest(I.depthTest),l.setMask(I.depthWrite),o.setMask(I.colorWrite);const A=I.stencilWrite;c.setTest(A),A&&(c.setMask(I.stencilWriteMask),c.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),c.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),k(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?vt(i.SAMPLE_ALPHA_TO_COVERAGE):Tt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ut(I){$!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),$=I)}function S(I){I!==Mc?(vt(i.CULL_FACE),I!==ot&&(I===Bo?i.cullFace(i.BACK):I===yc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Tt(i.CULL_FACE),ot=I}function M(I){I!==U&&(Z&&i.lineWidth(I),U=I)}function k(I,Mt,yt){I?(vt(i.POLYGON_OFFSET_FILL),(G!==Mt||j!==yt)&&(i.polygonOffset(Mt,yt),G=Mt,j=yt)):Tt(i.POLYGON_OFFSET_FILL)}function ht(I){I?vt(i.SCISSOR_TEST):Tt(i.SCISSOR_TEST)}function ct(I){I===void 0&&(I=i.TEXTURE0+nt-1),dt!==I&&(i.activeTexture(I),dt=I)}function ft(I,Mt,yt){yt===void 0&&(dt===null?yt=i.TEXTURE0+nt-1:yt=dt);let A=St[yt];A===void 0&&(A={type:void 0,texture:void 0},St[yt]=A),(A.type!==I||A.texture!==Mt)&&(dt!==yt&&(i.activeTexture(yt),dt=yt),i.bindTexture(I,Mt||bt[I]),A.type=I,A.texture=Mt)}function Nt(){const I=St[dt];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function Et(){try{i.compressedTexImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function At(){try{i.compressedTexImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Ft(){try{i.texSubImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function $t(){try{i.texSubImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function N(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function tt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function J(){try{i.texStorage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ut(){try{i.texStorage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function gt(){try{i.texImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function X(){try{i.texImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function wt(I){K.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),K.copy(I))}function Vt(I){it.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),it.copy(I))}function ce(I,Mt){let yt=d.get(Mt);yt===void 0&&(yt=new WeakMap,d.set(Mt,yt));let A=yt.get(I);A===void 0&&(A=i.getUniformBlockIndex(Mt,I.name),yt.set(I,A))}function Yt(I,Mt){const A=d.get(Mt).get(I);h.get(Mt)!==A&&(i.uniformBlockBinding(Mt,A,I.__bindingPointIndex),h.set(Mt,A))}function mt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),n===!0&&(i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null)),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),p={},dt=null,St={},m={},g=new WeakMap,v=[],u=null,f=!1,y=null,_=null,R=null,C=null,w=null,b=null,B=null,x=new ne(0,0,0),T=0,H=!1,$=null,ot=null,U=null,G=null,j=null,K.set(0,0,i.canvas.width,i.canvas.height),it.set(0,0,i.canvas.width,i.canvas.height),o.reset(),l.reset(),c.reset()}return{buffers:{color:o,depth:l,stencil:c},enable:vt,disable:Tt,bindFramebuffer:Ht,drawBuffers:z,useProgram:xe,setBlending:Ct,setMaterial:qt,setFlipSided:Ut,setCullFace:S,setLineWidth:M,setPolygonOffset:k,setScissorTest:ht,activeTexture:ct,bindTexture:ft,unbindTexture:Nt,compressedTexImage2D:Et,compressedTexImage3D:At,texImage2D:gt,texImage3D:X,updateUBOMapping:ce,uniformBlockBinding:Yt,texStorage2D:J,texStorage3D:ut,texSubImage2D:Ft,texSubImage3D:$t,compressedTexSubImage2D:N,compressedTexSubImage3D:tt,scissor:wt,viewport:Vt,reset:mt}}function v0(i,t,e,n,s,r,a){const o=s.isWebGL2,l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap;let d;const p=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(S,M){return m?new OffscreenCanvas(S,M):is("canvas")}function v(S,M,k,ht){let ct=1;if((S.width>ht||S.height>ht)&&(ct=ht/Math.max(S.width,S.height)),ct<1||M===!0)if(typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&S instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&S instanceof ImageBitmap){const ft=M?oo:Math.floor,Nt=ft(ct*S.width),Et=ft(ct*S.height);d===void 0&&(d=g(Nt,Et));const At=k?g(Nt,Et):d;return At.width=Nt,At.height=Et,At.getContext("2d").drawImage(S,0,0,Nt,Et),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+S.width+"x"+S.height+") to ("+Nt+"x"+Et+")."),At}else return"data"in S&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+S.width+"x"+S.height+")."),S;return S}function u(S){return Ma(S.width)&&Ma(S.height)}function f(S){return o?!1:S.wrapS!==pn||S.wrapT!==pn||S.minFilter!==We&&S.minFilter!==an}function y(S,M){return S.generateMipmaps&&M&&S.minFilter!==We&&S.minFilter!==an}function _(S){i.generateMipmap(S)}function R(S,M,k,ht,ct=!1){if(o===!1)return M;if(S!==null){if(i[S]!==void 0)return i[S];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+S+"'")}let ft=M;if(M===i.RED&&(k===i.FLOAT&&(ft=i.R32F),k===i.HALF_FLOAT&&(ft=i.R16F),k===i.UNSIGNED_BYTE&&(ft=i.R8)),M===i.RED_INTEGER&&(k===i.UNSIGNED_BYTE&&(ft=i.R8UI),k===i.UNSIGNED_SHORT&&(ft=i.R16UI),k===i.UNSIGNED_INT&&(ft=i.R32UI),k===i.BYTE&&(ft=i.R8I),k===i.SHORT&&(ft=i.R16I),k===i.INT&&(ft=i.R32I)),M===i.RG&&(k===i.FLOAT&&(ft=i.RG32F),k===i.HALF_FLOAT&&(ft=i.RG16F),k===i.UNSIGNED_BYTE&&(ft=i.RG8)),M===i.RGBA){const Nt=ct?qs:fe.getTransfer(ht);k===i.FLOAT&&(ft=i.RGBA32F),k===i.HALF_FLOAT&&(ft=i.RGBA16F),k===i.UNSIGNED_BYTE&&(ft=Nt===ve?i.SRGB8_ALPHA8:i.RGBA8),k===i.UNSIGNED_SHORT_4_4_4_4&&(ft=i.RGBA4),k===i.UNSIGNED_SHORT_5_5_5_1&&(ft=i.RGB5_A1)}return(ft===i.R16F||ft===i.R32F||ft===i.RG16F||ft===i.RG32F||ft===i.RGBA16F||ft===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ft}function C(S,M,k){return y(S,k)===!0||S.isFramebufferTexture&&S.minFilter!==We&&S.minFilter!==an?Math.log2(Math.max(M.width,M.height))+1:S.mipmaps!==void 0&&S.mipmaps.length>0?S.mipmaps.length:S.isCompressedTexture&&Array.isArray(S.image)?M.mipmaps.length:1}function w(S){return S===We||S===Xo||S===vr?i.NEAREST:i.LINEAR}function b(S){const M=S.target;M.removeEventListener("dispose",b),x(M),M.isVideoTexture&&h.delete(M)}function B(S){const M=S.target;M.removeEventListener("dispose",B),H(M)}function x(S){const M=n.get(S);if(M.__webglInit===void 0)return;const k=S.source,ht=p.get(k);if(ht){const ct=ht[M.__cacheKey];ct.usedTimes--,ct.usedTimes===0&&T(S),Object.keys(ht).length===0&&p.delete(k)}n.remove(S)}function T(S){const M=n.get(S);i.deleteTexture(M.__webglTexture);const k=S.source,ht=p.get(k);delete ht[M.__cacheKey],a.memory.textures--}function H(S){const M=S.texture,k=n.get(S),ht=n.get(M);if(ht.__webglTexture!==void 0&&(i.deleteTexture(ht.__webglTexture),a.memory.textures--),S.depthTexture&&S.depthTexture.dispose(),S.isWebGLCubeRenderTarget)for(let ct=0;ct<6;ct++){if(Array.isArray(k.__webglFramebuffer[ct]))for(let ft=0;ft<k.__webglFramebuffer[ct].length;ft++)i.deleteFramebuffer(k.__webglFramebuffer[ct][ft]);else i.deleteFramebuffer(k.__webglFramebuffer[ct]);k.__webglDepthbuffer&&i.deleteRenderbuffer(k.__webglDepthbuffer[ct])}else{if(Array.isArray(k.__webglFramebuffer))for(let ct=0;ct<k.__webglFramebuffer.length;ct++)i.deleteFramebuffer(k.__webglFramebuffer[ct]);else i.deleteFramebuffer(k.__webglFramebuffer);if(k.__webglDepthbuffer&&i.deleteRenderbuffer(k.__webglDepthbuffer),k.__webglMultisampledFramebuffer&&i.deleteFramebuffer(k.__webglMultisampledFramebuffer),k.__webglColorRenderbuffer)for(let ct=0;ct<k.__webglColorRenderbuffer.length;ct++)k.__webglColorRenderbuffer[ct]&&i.deleteRenderbuffer(k.__webglColorRenderbuffer[ct]);k.__webglDepthRenderbuffer&&i.deleteRenderbuffer(k.__webglDepthRenderbuffer)}if(S.isWebGLMultipleRenderTargets)for(let ct=0,ft=M.length;ct<ft;ct++){const Nt=n.get(M[ct]);Nt.__webglTexture&&(i.deleteTexture(Nt.__webglTexture),a.memory.textures--),n.remove(M[ct])}n.remove(M),n.remove(S)}let $=0;function ot(){$=0}function U(){const S=$;return S>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+S+" texture units while this GPU supports only "+s.maxTextures),$+=1,S}function G(S){const M=[];return M.push(S.wrapS),M.push(S.wrapT),M.push(S.wrapR||0),M.push(S.magFilter),M.push(S.minFilter),M.push(S.anisotropy),M.push(S.internalFormat),M.push(S.format),M.push(S.type),M.push(S.generateMipmaps),M.push(S.premultiplyAlpha),M.push(S.flipY),M.push(S.unpackAlignment),M.push(S.colorSpace),M.join()}function j(S,M){const k=n.get(S);if(S.isVideoTexture&&qt(S),S.isRenderTargetTexture===!1&&S.version>0&&k.__version!==S.version){const ht=S.image;if(ht===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ht.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(k,S,M);return}}e.bindTexture(i.TEXTURE_2D,k.__webglTexture,i.TEXTURE0+M)}function nt(S,M){const k=n.get(S);if(S.version>0&&k.__version!==S.version){K(k,S,M);return}e.bindTexture(i.TEXTURE_2D_ARRAY,k.__webglTexture,i.TEXTURE0+M)}function Z(S,M){const k=n.get(S);if(S.version>0&&k.__version!==S.version){K(k,S,M);return}e.bindTexture(i.TEXTURE_3D,k.__webglTexture,i.TEXTURE0+M)}function Q(S,M){const k=n.get(S);if(S.version>0&&k.__version!==S.version){it(k,S,M);return}e.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+M)}const rt={[Xs]:i.REPEAT,[pn]:i.CLAMP_TO_EDGE,[ts]:i.MIRRORED_REPEAT},dt={[We]:i.NEAREST,[Xo]:i.NEAREST_MIPMAP_NEAREST,[vr]:i.NEAREST_MIPMAP_LINEAR,[an]:i.LINEAR,[Zc]:i.LINEAR_MIPMAP_NEAREST,[es]:i.LINEAR_MIPMAP_LINEAR},St={[hh]:i.NEVER,[gh]:i.ALWAYS,[dh]:i.LESS,[Il]:i.LEQUAL,[uh]:i.EQUAL,[mh]:i.GEQUAL,[fh]:i.GREATER,[ph]:i.NOTEQUAL};function P(S,M,k){if(k?(i.texParameteri(S,i.TEXTURE_WRAP_S,rt[M.wrapS]),i.texParameteri(S,i.TEXTURE_WRAP_T,rt[M.wrapT]),(S===i.TEXTURE_3D||S===i.TEXTURE_2D_ARRAY)&&i.texParameteri(S,i.TEXTURE_WRAP_R,rt[M.wrapR]),i.texParameteri(S,i.TEXTURE_MAG_FILTER,dt[M.magFilter]),i.texParameteri(S,i.TEXTURE_MIN_FILTER,dt[M.minFilter])):(i.texParameteri(S,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(S,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),(S===i.TEXTURE_3D||S===i.TEXTURE_2D_ARRAY)&&i.texParameteri(S,i.TEXTURE_WRAP_R,i.CLAMP_TO_EDGE),(M.wrapS!==pn||M.wrapT!==pn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),i.texParameteri(S,i.TEXTURE_MAG_FILTER,w(M.magFilter)),i.texParameteri(S,i.TEXTURE_MIN_FILTER,w(M.minFilter)),M.minFilter!==We&&M.minFilter!==an&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),M.compareFunction&&(i.texParameteri(S,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(S,i.TEXTURE_COMPARE_FUNC,St[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){const ht=t.get("EXT_texture_filter_anisotropic");if(M.magFilter===We||M.minFilter!==vr&&M.minFilter!==es||M.type===Gn&&t.has("OES_texture_float_linear")===!1||o===!1&&M.type===ns&&t.has("OES_texture_half_float_linear")===!1)return;(M.anisotropy>1||n.get(M).__currentAnisotropy)&&(i.texParameterf(S,ht.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy)}}function O(S,M){let k=!1;S.__webglInit===void 0&&(S.__webglInit=!0,M.addEventListener("dispose",b));const ht=M.source;let ct=p.get(ht);ct===void 0&&(ct={},p.set(ht,ct));const ft=G(M);if(ft!==S.__cacheKey){ct[ft]===void 0&&(ct[ft]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,k=!0),ct[ft].usedTimes++;const Nt=ct[S.__cacheKey];Nt!==void 0&&(ct[S.__cacheKey].usedTimes--,Nt.usedTimes===0&&T(M)),S.__cacheKey=ft,S.__webglTexture=ct[ft].texture}return k}function K(S,M,k){let ht=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(ht=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(ht=i.TEXTURE_3D);const ct=O(S,M),ft=M.source;e.bindTexture(ht,S.__webglTexture,i.TEXTURE0+k);const Nt=n.get(ft);if(ft.version!==Nt.__version||ct===!0){e.activeTexture(i.TEXTURE0+k);const Et=fe.getPrimaries(fe.workingColorSpace),At=M.colorSpace===ln?null:fe.getPrimaries(M.colorSpace),Ft=M.colorSpace===ln||Et===At?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ft);const $t=f(M)&&u(M.image)===!1;let N=v(M.image,$t,!1,s.maxTextureSize);N=Ut(M,N);const tt=u(N)||o,J=r.convert(M.format,M.colorSpace);let ut=r.convert(M.type),gt=R(M.internalFormat,J,ut,M.colorSpace,M.isVideoTexture);P(ht,M,tt);let X;const wt=M.mipmaps,Vt=o&&M.isVideoTexture!==!0&&gt!==Pl,ce=Nt.__version===void 0||ct===!0,Yt=C(M,N,tt);if(M.isDepthTexture)gt=i.DEPTH_COMPONENT,o?M.type===Gn?gt=i.DEPTH_COMPONENT32F:M.type===kn?gt=i.DEPTH_COMPONENT24:M.type===ri?gt=i.DEPTH24_STENCIL8:gt=i.DEPTH_COMPONENT16:M.type===Gn&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),M.format===oi&&gt===i.DEPTH_COMPONENT&&M.type!==go&&M.type!==kn&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),M.type=kn,ut=r.convert(M.type)),M.format===Ui&&gt===i.DEPTH_COMPONENT&&(gt=i.DEPTH_STENCIL,M.type!==ri&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),M.type=ri,ut=r.convert(M.type))),ce&&(Vt?e.texStorage2D(i.TEXTURE_2D,1,gt,N.width,N.height):e.texImage2D(i.TEXTURE_2D,0,gt,N.width,N.height,0,J,ut,null));else if(M.isDataTexture)if(wt.length>0&&tt){Vt&&ce&&e.texStorage2D(i.TEXTURE_2D,Yt,gt,wt[0].width,wt[0].height);for(let mt=0,I=wt.length;mt<I;mt++)X=wt[mt],Vt?e.texSubImage2D(i.TEXTURE_2D,mt,0,0,X.width,X.height,J,ut,X.data):e.texImage2D(i.TEXTURE_2D,mt,gt,X.width,X.height,0,J,ut,X.data);M.generateMipmaps=!1}else Vt?(ce&&e.texStorage2D(i.TEXTURE_2D,Yt,gt,N.width,N.height),e.texSubImage2D(i.TEXTURE_2D,0,0,0,N.width,N.height,J,ut,N.data)):e.texImage2D(i.TEXTURE_2D,0,gt,N.width,N.height,0,J,ut,N.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){Vt&&ce&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Yt,gt,wt[0].width,wt[0].height,N.depth);for(let mt=0,I=wt.length;mt<I;mt++)X=wt[mt],M.format!==mn?J!==null?Vt?e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,mt,0,0,0,X.width,X.height,N.depth,J,X.data,0,0):e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,mt,gt,X.width,X.height,N.depth,0,X.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Vt?e.texSubImage3D(i.TEXTURE_2D_ARRAY,mt,0,0,0,X.width,X.height,N.depth,J,ut,X.data):e.texImage3D(i.TEXTURE_2D_ARRAY,mt,gt,X.width,X.height,N.depth,0,J,ut,X.data)}else{Vt&&ce&&e.texStorage2D(i.TEXTURE_2D,Yt,gt,wt[0].width,wt[0].height);for(let mt=0,I=wt.length;mt<I;mt++)X=wt[mt],M.format!==mn?J!==null?Vt?e.compressedTexSubImage2D(i.TEXTURE_2D,mt,0,0,X.width,X.height,J,X.data):e.compressedTexImage2D(i.TEXTURE_2D,mt,gt,X.width,X.height,0,X.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Vt?e.texSubImage2D(i.TEXTURE_2D,mt,0,0,X.width,X.height,J,ut,X.data):e.texImage2D(i.TEXTURE_2D,mt,gt,X.width,X.height,0,J,ut,X.data)}else if(M.isDataArrayTexture)Vt?(ce&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Yt,gt,N.width,N.height,N.depth),e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,N.width,N.height,N.depth,J,ut,N.data)):e.texImage3D(i.TEXTURE_2D_ARRAY,0,gt,N.width,N.height,N.depth,0,J,ut,N.data);else if(M.isData3DTexture)Vt?(ce&&e.texStorage3D(i.TEXTURE_3D,Yt,gt,N.width,N.height,N.depth),e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,N.width,N.height,N.depth,J,ut,N.data)):e.texImage3D(i.TEXTURE_3D,0,gt,N.width,N.height,N.depth,0,J,ut,N.data);else if(M.isFramebufferTexture){if(ce)if(Vt)e.texStorage2D(i.TEXTURE_2D,Yt,gt,N.width,N.height);else{let mt=N.width,I=N.height;for(let Mt=0;Mt<Yt;Mt++)e.texImage2D(i.TEXTURE_2D,Mt,gt,mt,I,0,J,ut,null),mt>>=1,I>>=1}}else if(wt.length>0&&tt){Vt&&ce&&e.texStorage2D(i.TEXTURE_2D,Yt,gt,wt[0].width,wt[0].height);for(let mt=0,I=wt.length;mt<I;mt++)X=wt[mt],Vt?e.texSubImage2D(i.TEXTURE_2D,mt,0,0,J,ut,X):e.texImage2D(i.TEXTURE_2D,mt,gt,J,ut,X);M.generateMipmaps=!1}else Vt?(ce&&e.texStorage2D(i.TEXTURE_2D,Yt,gt,N.width,N.height),e.texSubImage2D(i.TEXTURE_2D,0,0,0,J,ut,N)):e.texImage2D(i.TEXTURE_2D,0,gt,J,ut,N);y(M,tt)&&_(ht),Nt.__version=ft.version,M.onUpdate&&M.onUpdate(M)}S.__version=M.version}function it(S,M,k){if(M.image.length!==6)return;const ht=O(S,M),ct=M.source;e.bindTexture(i.TEXTURE_CUBE_MAP,S.__webglTexture,i.TEXTURE0+k);const ft=n.get(ct);if(ct.version!==ft.__version||ht===!0){e.activeTexture(i.TEXTURE0+k);const Nt=fe.getPrimaries(fe.workingColorSpace),Et=M.colorSpace===ln?null:fe.getPrimaries(M.colorSpace),At=M.colorSpace===ln||Nt===Et?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,At);const Ft=M.isCompressedTexture||M.image[0].isCompressedTexture,$t=M.image[0]&&M.image[0].isDataTexture,N=[];for(let mt=0;mt<6;mt++)!Ft&&!$t?N[mt]=v(M.image[mt],!1,!0,s.maxCubemapSize):N[mt]=$t?M.image[mt].image:M.image[mt],N[mt]=Ut(M,N[mt]);const tt=N[0],J=u(tt)||o,ut=r.convert(M.format,M.colorSpace),gt=r.convert(M.type),X=R(M.internalFormat,ut,gt,M.colorSpace),wt=o&&M.isVideoTexture!==!0,Vt=ft.__version===void 0||ht===!0;let ce=C(M,tt,J);P(i.TEXTURE_CUBE_MAP,M,J);let Yt;if(Ft){wt&&Vt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ce,X,tt.width,tt.height);for(let mt=0;mt<6;mt++){Yt=N[mt].mipmaps;for(let I=0;I<Yt.length;I++){const Mt=Yt[I];M.format!==mn?ut!==null?wt?e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,I,0,0,Mt.width,Mt.height,ut,Mt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,I,X,Mt.width,Mt.height,0,Mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):wt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,I,0,0,Mt.width,Mt.height,ut,gt,Mt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,I,X,Mt.width,Mt.height,0,ut,gt,Mt.data)}}}else{Yt=M.mipmaps,wt&&Vt&&(Yt.length>0&&ce++,e.texStorage2D(i.TEXTURE_CUBE_MAP,ce,X,N[0].width,N[0].height));for(let mt=0;mt<6;mt++)if($t){wt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,0,0,N[mt].width,N[mt].height,ut,gt,N[mt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,X,N[mt].width,N[mt].height,0,ut,gt,N[mt].data);for(let I=0;I<Yt.length;I++){const yt=Yt[I].image[mt].image;wt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,I+1,0,0,yt.width,yt.height,ut,gt,yt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,I+1,X,yt.width,yt.height,0,ut,gt,yt.data)}}else{wt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,0,0,ut,gt,N[mt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,X,ut,gt,N[mt]);for(let I=0;I<Yt.length;I++){const Mt=Yt[I];wt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,I+1,0,0,ut,gt,Mt.image[mt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,I+1,X,ut,gt,Mt.image[mt])}}}y(M,J)&&_(i.TEXTURE_CUBE_MAP),ft.__version=ct.version,M.onUpdate&&M.onUpdate(M)}S.__version=M.version}function lt(S,M,k,ht,ct,ft){const Nt=r.convert(k.format,k.colorSpace),Et=r.convert(k.type),At=R(k.internalFormat,Nt,Et,k.colorSpace);if(!n.get(M).__hasExternalTextures){const $t=Math.max(1,M.width>>ft),N=Math.max(1,M.height>>ft);ct===i.TEXTURE_3D||ct===i.TEXTURE_2D_ARRAY?e.texImage3D(ct,ft,At,$t,N,M.depth,0,Nt,Et,null):e.texImage2D(ct,ft,At,$t,N,0,Nt,Et,null)}e.bindFramebuffer(i.FRAMEBUFFER,S),Ct(M)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ht,ct,n.get(k).__webglTexture,0,zt(M)):(ct===i.TEXTURE_2D||ct>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ct<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ht,ct,n.get(k).__webglTexture,ft),e.bindFramebuffer(i.FRAMEBUFFER,null)}function bt(S,M,k){if(i.bindRenderbuffer(i.RENDERBUFFER,S),M.depthBuffer&&!M.stencilBuffer){let ht=o===!0?i.DEPTH_COMPONENT24:i.DEPTH_COMPONENT16;if(k||Ct(M)){const ct=M.depthTexture;ct&&ct.isDepthTexture&&(ct.type===Gn?ht=i.DEPTH_COMPONENT32F:ct.type===kn&&(ht=i.DEPTH_COMPONENT24));const ft=zt(M);Ct(M)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ft,ht,M.width,M.height):i.renderbufferStorageMultisample(i.RENDERBUFFER,ft,ht,M.width,M.height)}else i.renderbufferStorage(i.RENDERBUFFER,ht,M.width,M.height);i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.RENDERBUFFER,S)}else if(M.depthBuffer&&M.stencilBuffer){const ht=zt(M);k&&Ct(M)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ht,i.DEPTH24_STENCIL8,M.width,M.height):Ct(M)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ht,i.DEPTH24_STENCIL8,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,i.DEPTH_STENCIL,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.RENDERBUFFER,S)}else{const ht=M.isWebGLMultipleRenderTargets===!0?M.texture:[M.texture];for(let ct=0;ct<ht.length;ct++){const ft=ht[ct],Nt=r.convert(ft.format,ft.colorSpace),Et=r.convert(ft.type),At=R(ft.internalFormat,Nt,Et,ft.colorSpace),Ft=zt(M);k&&Ct(M)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ft,At,M.width,M.height):Ct(M)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ft,At,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,At,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function vt(S,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,S),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(M.depthTexture).__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),j(M.depthTexture,0);const ht=n.get(M.depthTexture).__webglTexture,ct=zt(M);if(M.depthTexture.format===oi)Ct(M)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ht,0,ct):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ht,0);else if(M.depthTexture.format===Ui)Ct(M)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ht,0,ct):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ht,0);else throw new Error("Unknown depthTexture format")}function Tt(S){const M=n.get(S),k=S.isWebGLCubeRenderTarget===!0;if(S.depthTexture&&!M.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");vt(M.__webglFramebuffer,S)}else if(k){M.__webglDepthbuffer=[];for(let ht=0;ht<6;ht++)e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[ht]),M.__webglDepthbuffer[ht]=i.createRenderbuffer(),bt(M.__webglDepthbuffer[ht],S,!1)}else e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer=i.createRenderbuffer(),bt(M.__webglDepthbuffer,S,!1);e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ht(S,M,k){const ht=n.get(S);M!==void 0&&lt(ht.__webglFramebuffer,S,S.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),k!==void 0&&Tt(S)}function z(S){const M=S.texture,k=n.get(S),ht=n.get(M);S.addEventListener("dispose",B),S.isWebGLMultipleRenderTargets!==!0&&(ht.__webglTexture===void 0&&(ht.__webglTexture=i.createTexture()),ht.__version=M.version,a.memory.textures++);const ct=S.isWebGLCubeRenderTarget===!0,ft=S.isWebGLMultipleRenderTargets===!0,Nt=u(S)||o;if(ct){k.__webglFramebuffer=[];for(let Et=0;Et<6;Et++)if(o&&M.mipmaps&&M.mipmaps.length>0){k.__webglFramebuffer[Et]=[];for(let At=0;At<M.mipmaps.length;At++)k.__webglFramebuffer[Et][At]=i.createFramebuffer()}else k.__webglFramebuffer[Et]=i.createFramebuffer()}else{if(o&&M.mipmaps&&M.mipmaps.length>0){k.__webglFramebuffer=[];for(let Et=0;Et<M.mipmaps.length;Et++)k.__webglFramebuffer[Et]=i.createFramebuffer()}else k.__webglFramebuffer=i.createFramebuffer();if(ft)if(s.drawBuffers){const Et=S.texture;for(let At=0,Ft=Et.length;At<Ft;At++){const $t=n.get(Et[At]);$t.__webglTexture===void 0&&($t.__webglTexture=i.createTexture(),a.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&S.samples>0&&Ct(S)===!1){const Et=ft?M:[M];k.__webglMultisampledFramebuffer=i.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let At=0;At<Et.length;At++){const Ft=Et[At];k.__webglColorRenderbuffer[At]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,k.__webglColorRenderbuffer[At]);const $t=r.convert(Ft.format,Ft.colorSpace),N=r.convert(Ft.type),tt=R(Ft.internalFormat,$t,N,Ft.colorSpace,S.isXRRenderTarget===!0),J=zt(S);i.renderbufferStorageMultisample(i.RENDERBUFFER,J,tt,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.RENDERBUFFER,k.__webglColorRenderbuffer[At])}i.bindRenderbuffer(i.RENDERBUFFER,null),S.depthBuffer&&(k.__webglDepthRenderbuffer=i.createRenderbuffer(),bt(k.__webglDepthRenderbuffer,S,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ct){e.bindTexture(i.TEXTURE_CUBE_MAP,ht.__webglTexture),P(i.TEXTURE_CUBE_MAP,M,Nt);for(let Et=0;Et<6;Et++)if(o&&M.mipmaps&&M.mipmaps.length>0)for(let At=0;At<M.mipmaps.length;At++)lt(k.__webglFramebuffer[Et][At],S,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,At);else lt(k.__webglFramebuffer[Et],S,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0);y(M,Nt)&&_(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(ft){const Et=S.texture;for(let At=0,Ft=Et.length;At<Ft;At++){const $t=Et[At],N=n.get($t);e.bindTexture(i.TEXTURE_2D,N.__webglTexture),P(i.TEXTURE_2D,$t,Nt),lt(k.__webglFramebuffer,S,$t,i.COLOR_ATTACHMENT0+At,i.TEXTURE_2D,0),y($t,Nt)&&_(i.TEXTURE_2D)}e.unbindTexture()}else{let Et=i.TEXTURE_2D;if((S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(o?Et=S.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(Et,ht.__webglTexture),P(Et,M,Nt),o&&M.mipmaps&&M.mipmaps.length>0)for(let At=0;At<M.mipmaps.length;At++)lt(k.__webglFramebuffer[At],S,M,i.COLOR_ATTACHMENT0,Et,At);else lt(k.__webglFramebuffer,S,M,i.COLOR_ATTACHMENT0,Et,0);y(M,Nt)&&_(Et),e.unbindTexture()}S.depthBuffer&&Tt(S)}function xe(S){const M=u(S)||o,k=S.isWebGLMultipleRenderTargets===!0?S.texture:[S.texture];for(let ht=0,ct=k.length;ht<ct;ht++){const ft=k[ht];if(y(ft,M)){const Nt=S.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,Et=n.get(ft).__webglTexture;e.bindTexture(Nt,Et),_(Nt),e.unbindTexture()}}}function Ot(S){if(o&&S.samples>0&&Ct(S)===!1){const M=S.isWebGLMultipleRenderTargets?S.texture:[S.texture],k=S.width,ht=S.height;let ct=i.COLOR_BUFFER_BIT;const ft=[],Nt=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Et=n.get(S),At=S.isWebGLMultipleRenderTargets===!0;if(At)for(let Ft=0;Ft<M.length;Ft++)e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ft,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ft,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Et.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Et.__webglFramebuffer);for(let Ft=0;Ft<M.length;Ft++){ft.push(i.COLOR_ATTACHMENT0+Ft),S.depthBuffer&&ft.push(Nt);const $t=Et.__ignoreDepthValues!==void 0?Et.__ignoreDepthValues:!1;if($t===!1&&(S.depthBuffer&&(ct|=i.DEPTH_BUFFER_BIT),S.stencilBuffer&&(ct|=i.STENCIL_BUFFER_BIT)),At&&i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Et.__webglColorRenderbuffer[Ft]),$t===!0&&(i.invalidateFramebuffer(i.READ_FRAMEBUFFER,[Nt]),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[Nt])),At){const N=n.get(M[Ft]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,N,0)}i.blitFramebuffer(0,0,k,ht,0,0,k,ht,ct,i.NEAREST),c&&i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ft)}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),At)for(let Ft=0;Ft<M.length;Ft++){e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ft,i.RENDERBUFFER,Et.__webglColorRenderbuffer[Ft]);const $t=n.get(M[Ft]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ft,i.TEXTURE_2D,$t,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Et.__webglMultisampledFramebuffer)}}function zt(S){return Math.min(s.maxSamples,S.samples)}function Ct(S){const M=n.get(S);return o&&S.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function qt(S){const M=a.render.frame;h.get(S)!==M&&(h.set(S,M),S.update())}function Ut(S,M){const k=S.colorSpace,ht=S.format,ct=S.type;return S.isCompressedTexture===!0||S.isVideoTexture===!0||S.format===ro||k!==Dn&&k!==ln&&(fe.getTransfer(k)===ve?o===!1?t.has("EXT_sRGB")===!0&&ht===mn?(S.format=ro,S.minFilter=an,S.generateMipmaps=!1):M=Ol.sRGBToLinear(M):(ht!==mn||ct!==Wn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),M}this.allocateTextureUnit=U,this.resetTextureUnits=ot,this.setTexture2D=j,this.setTexture2DArray=nt,this.setTexture3D=Z,this.setTextureCube=Q,this.rebindTextures=Ht,this.setupRenderTarget=z,this.updateRenderTargetMipmap=xe,this.updateMultisampleRenderTarget=Ot,this.setupDepthRenderbuffer=Tt,this.setupFrameBufferTexture=lt,this.useMultisampledRTT=Ct}function _0(i,t,e){const n=e.isWebGL2;function s(r,a=ln){let o;const l=fe.getTransfer(a);if(r===Wn)return i.UNSIGNED_BYTE;if(r===Tl)return i.UNSIGNED_SHORT_4_4_4_4;if(r===Al)return i.UNSIGNED_SHORT_5_5_5_1;if(r===Qc)return i.BYTE;if(r===th)return i.SHORT;if(r===go)return i.UNSIGNED_SHORT;if(r===bl)return i.INT;if(r===kn)return i.UNSIGNED_INT;if(r===Gn)return i.FLOAT;if(r===ns)return n?i.HALF_FLOAT:(o=t.get("OES_texture_half_float"),o!==null?o.HALF_FLOAT_OES:null);if(r===eh)return i.ALPHA;if(r===mn)return i.RGBA;if(r===nh)return i.LUMINANCE;if(r===ih)return i.LUMINANCE_ALPHA;if(r===oi)return i.DEPTH_COMPONENT;if(r===Ui)return i.DEPTH_STENCIL;if(r===ro)return o=t.get("EXT_sRGB"),o!==null?o.SRGB_ALPHA_EXT:null;if(r===sh)return i.RED;if(r===Rl)return i.RED_INTEGER;if(r===rh)return i.RG;if(r===Cl)return i.RG_INTEGER;if(r===Ll)return i.RGBA_INTEGER;if(r===_r||r===xr||r===Mr||r===yr)if(l===ve)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(r===_r)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===xr)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Mr)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===yr)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(r===_r)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===xr)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Mr)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===yr)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===qo||r===Yo||r===$o||r===Ko)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(r===qo)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Yo)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===$o)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Ko)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Pl)return o=t.get("WEBGL_compressed_texture_etc1"),o!==null?o.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===Jo||r===jo)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(r===Jo)return l===ve?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(r===jo)return l===ve?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Zo||r===Qo||r===ta||r===ea||r===na||r===ia||r===sa||r===ra||r===oa||r===aa||r===la||r===ca||r===ha||r===da)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(r===Zo)return l===ve?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Qo)return l===ve?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===ta)return l===ve?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===ea)return l===ve?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===na)return l===ve?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===ia)return l===ve?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===sa)return l===ve?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===ra)return l===ve?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===oa)return l===ve?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===aa)return l===ve?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===la)return l===ve?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===ca)return l===ve?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===ha)return l===ve?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===da)return l===ve?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Sr||r===ua||r===fa)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(r===Sr)return l===ve?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===ua)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===fa)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===oh||r===pa||r===ma||r===ga)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(r===Sr)return o.COMPRESSED_RED_RGTC1_EXT;if(r===pa)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===ma)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===ga)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===ri?n?i.UNSIGNED_INT_24_8:(o=t.get("WEBGL_depth_texture"),o!==null?o.UNSIGNED_INT_24_8_WEBGL:null):i[r]!==void 0?i[r]:null}return{convert:s}}class x0 extends ze{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class ee extends Re{constructor(){super(),this.isGroup=!0,this.type="Group"}}const M0={type:"move"};class Yr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ee,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ee,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ee,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const v of t.hand.values()){const u=e.getJointPose(v,n),f=this._getHandJoint(c,v);u!==null&&(f.matrix.fromArray(u.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=u.radius),f.visible=u!==null}const h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],p=h.position.distanceTo(d.position),m=.02,g=.005;c.inputState.pinching&&p>m+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&p<=m-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(M0)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new ee;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class y0 extends Oi{constructor(t,e){super();const n=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,p=null,m=null,g=null;const v=e.getContextAttributes();let u=null,f=null;const y=[],_=[],R=new Dt;let C=null;const w=new ze;w.layers.enable(1),w.viewport=new ye;const b=new ze;b.layers.enable(2),b.viewport=new ye;const B=[w,b],x=new x0;x.layers.enable(1),x.layers.enable(2);let T=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(P){let O=y[P];return O===void 0&&(O=new Yr,y[P]=O),O.getTargetRaySpace()},this.getControllerGrip=function(P){let O=y[P];return O===void 0&&(O=new Yr,y[P]=O),O.getGripSpace()},this.getHand=function(P){let O=y[P];return O===void 0&&(O=new Yr,y[P]=O),O.getHandSpace()};function $(P){const O=_.indexOf(P.inputSource);if(O===-1)return;const K=y[O];K!==void 0&&(K.update(P.inputSource,P.frame,c||a),K.dispatchEvent({type:P.type,data:P.inputSource}))}function ot(){s.removeEventListener("select",$),s.removeEventListener("selectstart",$),s.removeEventListener("selectend",$),s.removeEventListener("squeeze",$),s.removeEventListener("squeezestart",$),s.removeEventListener("squeezeend",$),s.removeEventListener("end",ot),s.removeEventListener("inputsourceschange",U);for(let P=0;P<y.length;P++){const O=_[P];O!==null&&(_[P]=null,y[P].disconnect(O))}T=null,H=null,t.setRenderTarget(u),m=null,p=null,d=null,s=null,f=null,St.stop(),n.isPresenting=!1,t.setPixelRatio(C),t.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(P){r=P,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(P){o=P,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(P){c=P},this.getBaseLayer=function(){return p!==null?p:m},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(P){if(s=P,s!==null){if(u=t.getRenderTarget(),s.addEventListener("select",$),s.addEventListener("selectstart",$),s.addEventListener("selectend",$),s.addEventListener("squeeze",$),s.addEventListener("squeezestart",$),s.addEventListener("squeezeend",$),s.addEventListener("end",ot),s.addEventListener("inputsourceschange",U),v.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(R),s.renderState.layers===void 0||t.capabilities.isWebGL2===!1){const O={antialias:s.renderState.layers===void 0?v.antialias:!0,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,O),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),f=new li(m.framebufferWidth,m.framebufferHeight,{format:mn,type:Wn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil})}else{let O=null,K=null,it=null;v.depth&&(it=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,O=v.stencil?Ui:oi,K=v.stencil?ri:kn);const lt={colorFormat:e.RGBA8,depthFormat:it,scaleFactor:r};d=new XRWebGLBinding(s,e),p=d.createProjectionLayer(lt),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),f=new li(p.textureWidth,p.textureHeight,{format:mn,type:Wn,depthTexture:new Yl(p.textureWidth,p.textureHeight,K,void 0,void 0,void 0,void 0,void 0,void 0,O),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0});const bt=t.properties.get(f);bt.__ignoreDepthValues=p.ignoreDepthValues}f.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),St.setContext(s),St.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function U(P){for(let O=0;O<P.removed.length;O++){const K=P.removed[O],it=_.indexOf(K);it>=0&&(_[it]=null,y[it].disconnect(K))}for(let O=0;O<P.added.length;O++){const K=P.added[O];let it=_.indexOf(K);if(it===-1){for(let bt=0;bt<y.length;bt++)if(bt>=_.length){_.push(K),it=bt;break}else if(_[bt]===null){_[bt]=K,it=bt;break}if(it===-1)break}const lt=y[it];lt&&lt.connect(K)}}const G=new D,j=new D;function nt(P,O,K){G.setFromMatrixPosition(O.matrixWorld),j.setFromMatrixPosition(K.matrixWorld);const it=G.distanceTo(j),lt=O.projectionMatrix.elements,bt=K.projectionMatrix.elements,vt=lt[14]/(lt[10]-1),Tt=lt[14]/(lt[10]+1),Ht=(lt[9]+1)/lt[5],z=(lt[9]-1)/lt[5],xe=(lt[8]-1)/lt[0],Ot=(bt[8]+1)/bt[0],zt=vt*xe,Ct=vt*Ot,qt=it/(-xe+Ot),Ut=qt*-xe;O.matrixWorld.decompose(P.position,P.quaternion,P.scale),P.translateX(Ut),P.translateZ(qt),P.matrixWorld.compose(P.position,P.quaternion,P.scale),P.matrixWorldInverse.copy(P.matrixWorld).invert();const S=vt+qt,M=Tt+qt,k=zt-Ut,ht=Ct+(it-Ut),ct=Ht*Tt/M*S,ft=z*Tt/M*S;P.projectionMatrix.makePerspective(k,ht,ct,ft,S,M),P.projectionMatrixInverse.copy(P.projectionMatrix).invert()}function Z(P,O){O===null?P.matrixWorld.copy(P.matrix):P.matrixWorld.multiplyMatrices(O.matrixWorld,P.matrix),P.matrixWorldInverse.copy(P.matrixWorld).invert()}this.updateCamera=function(P){if(s===null)return;x.near=b.near=w.near=P.near,x.far=b.far=w.far=P.far,(T!==x.near||H!==x.far)&&(s.updateRenderState({depthNear:x.near,depthFar:x.far}),T=x.near,H=x.far);const O=P.parent,K=x.cameras;Z(x,O);for(let it=0;it<K.length;it++)Z(K[it],O);K.length===2?nt(x,w,b):x.projectionMatrix.copy(w.projectionMatrix),Q(P,x,O)};function Q(P,O,K){K===null?P.matrix.copy(O.matrixWorld):(P.matrix.copy(K.matrixWorld),P.matrix.invert(),P.matrix.multiply(O.matrixWorld)),P.matrix.decompose(P.position,P.quaternion,P.scale),P.updateMatrixWorld(!0),P.projectionMatrix.copy(O.projectionMatrix),P.projectionMatrixInverse.copy(O.projectionMatrixInverse),P.isPerspectiveCamera&&(P.fov=Js*2*Math.atan(1/P.projectionMatrix.elements[5]),P.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(p===null&&m===null))return l},this.setFoveation=function(P){l=P,p!==null&&(p.fixedFoveation=P),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=P)};let rt=null;function dt(P,O){if(h=O.getViewerPose(c||a),g=O,h!==null){const K=h.views;m!==null&&(t.setRenderTargetFramebuffer(f,m.framebuffer),t.setRenderTarget(f));let it=!1;K.length!==x.cameras.length&&(x.cameras.length=0,it=!0);for(let lt=0;lt<K.length;lt++){const bt=K[lt];let vt=null;if(m!==null)vt=m.getViewport(bt);else{const Ht=d.getViewSubImage(p,bt);vt=Ht.viewport,lt===0&&(t.setRenderTargetTextures(f,Ht.colorTexture,p.ignoreDepthValues?void 0:Ht.depthStencilTexture),t.setRenderTarget(f))}let Tt=B[lt];Tt===void 0&&(Tt=new ze,Tt.layers.enable(lt),Tt.viewport=new ye,B[lt]=Tt),Tt.matrix.fromArray(bt.transform.matrix),Tt.matrix.decompose(Tt.position,Tt.quaternion,Tt.scale),Tt.projectionMatrix.fromArray(bt.projectionMatrix),Tt.projectionMatrixInverse.copy(Tt.projectionMatrix).invert(),Tt.viewport.set(vt.x,vt.y,vt.width,vt.height),lt===0&&(x.matrix.copy(Tt.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),it===!0&&x.cameras.push(Tt)}}for(let K=0;K<y.length;K++){const it=_[K],lt=y[K];it!==null&&lt!==void 0&&lt.update(it,O,c||a)}rt&&rt(P,O),O.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:O}),g=null}const St=new Xl;St.setAnimationLoop(dt),this.setAnimationLoop=function(P){rt=P},this.dispose=function(){}}}function S0(i,t){function e(u,f){u.matrixAutoUpdate===!0&&u.updateMatrix(),f.value.copy(u.matrix)}function n(u,f){f.color.getRGB(u.fogColor.value,Hl(i)),f.isFog?(u.fogNear.value=f.near,u.fogFar.value=f.far):f.isFogExp2&&(u.fogDensity.value=f.density)}function s(u,f,y,_,R){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(u,f):f.isMeshToonMaterial?(r(u,f),d(u,f)):f.isMeshPhongMaterial?(r(u,f),h(u,f)):f.isMeshStandardMaterial?(r(u,f),p(u,f),f.isMeshPhysicalMaterial&&m(u,f,R)):f.isMeshMatcapMaterial?(r(u,f),g(u,f)):f.isMeshDepthMaterial?r(u,f):f.isMeshDistanceMaterial?(r(u,f),v(u,f)):f.isMeshNormalMaterial?r(u,f):f.isLineBasicMaterial?(a(u,f),f.isLineDashedMaterial&&o(u,f)):f.isPointsMaterial?l(u,f,y,_):f.isSpriteMaterial?c(u,f):f.isShadowMaterial?(u.color.value.copy(f.color),u.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(u,f){u.opacity.value=f.opacity,f.color&&u.diffuse.value.copy(f.color),f.emissive&&u.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(u.map.value=f.map,e(f.map,u.mapTransform)),f.alphaMap&&(u.alphaMap.value=f.alphaMap,e(f.alphaMap,u.alphaMapTransform)),f.bumpMap&&(u.bumpMap.value=f.bumpMap,e(f.bumpMap,u.bumpMapTransform),u.bumpScale.value=f.bumpScale,f.side===qe&&(u.bumpScale.value*=-1)),f.normalMap&&(u.normalMap.value=f.normalMap,e(f.normalMap,u.normalMapTransform),u.normalScale.value.copy(f.normalScale),f.side===qe&&u.normalScale.value.negate()),f.displacementMap&&(u.displacementMap.value=f.displacementMap,e(f.displacementMap,u.displacementMapTransform),u.displacementScale.value=f.displacementScale,u.displacementBias.value=f.displacementBias),f.emissiveMap&&(u.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,u.emissiveMapTransform)),f.specularMap&&(u.specularMap.value=f.specularMap,e(f.specularMap,u.specularMapTransform)),f.alphaTest>0&&(u.alphaTest.value=f.alphaTest);const y=t.get(f).envMap;if(y&&(u.envMap.value=y,u.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,u.reflectivity.value=f.reflectivity,u.ior.value=f.ior,u.refractionRatio.value=f.refractionRatio),f.lightMap){u.lightMap.value=f.lightMap;const _=i._useLegacyLights===!0?Math.PI:1;u.lightMapIntensity.value=f.lightMapIntensity*_,e(f.lightMap,u.lightMapTransform)}f.aoMap&&(u.aoMap.value=f.aoMap,u.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,u.aoMapTransform))}function a(u,f){u.diffuse.value.copy(f.color),u.opacity.value=f.opacity,f.map&&(u.map.value=f.map,e(f.map,u.mapTransform))}function o(u,f){u.dashSize.value=f.dashSize,u.totalSize.value=f.dashSize+f.gapSize,u.scale.value=f.scale}function l(u,f,y,_){u.diffuse.value.copy(f.color),u.opacity.value=f.opacity,u.size.value=f.size*y,u.scale.value=_*.5,f.map&&(u.map.value=f.map,e(f.map,u.uvTransform)),f.alphaMap&&(u.alphaMap.value=f.alphaMap,e(f.alphaMap,u.alphaMapTransform)),f.alphaTest>0&&(u.alphaTest.value=f.alphaTest)}function c(u,f){u.diffuse.value.copy(f.color),u.opacity.value=f.opacity,u.rotation.value=f.rotation,f.map&&(u.map.value=f.map,e(f.map,u.mapTransform)),f.alphaMap&&(u.alphaMap.value=f.alphaMap,e(f.alphaMap,u.alphaMapTransform)),f.alphaTest>0&&(u.alphaTest.value=f.alphaTest)}function h(u,f){u.specular.value.copy(f.specular),u.shininess.value=Math.max(f.shininess,1e-4)}function d(u,f){f.gradientMap&&(u.gradientMap.value=f.gradientMap)}function p(u,f){u.metalness.value=f.metalness,f.metalnessMap&&(u.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,u.metalnessMapTransform)),u.roughness.value=f.roughness,f.roughnessMap&&(u.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,u.roughnessMapTransform)),t.get(f).envMap&&(u.envMapIntensity.value=f.envMapIntensity)}function m(u,f,y){u.ior.value=f.ior,f.sheen>0&&(u.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),u.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(u.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,u.sheenColorMapTransform)),f.sheenRoughnessMap&&(u.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,u.sheenRoughnessMapTransform))),f.clearcoat>0&&(u.clearcoat.value=f.clearcoat,u.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(u.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,u.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(u.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,u.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(u.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,u.clearcoatNormalMapTransform),u.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===qe&&u.clearcoatNormalScale.value.negate())),f.iridescence>0&&(u.iridescence.value=f.iridescence,u.iridescenceIOR.value=f.iridescenceIOR,u.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],u.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(u.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,u.iridescenceMapTransform)),f.iridescenceThicknessMap&&(u.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,u.iridescenceThicknessMapTransform))),f.transmission>0&&(u.transmission.value=f.transmission,u.transmissionSamplerMap.value=y.texture,u.transmissionSamplerSize.value.set(y.width,y.height),f.transmissionMap&&(u.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,u.transmissionMapTransform)),u.thickness.value=f.thickness,f.thicknessMap&&(u.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,u.thicknessMapTransform)),u.attenuationDistance.value=f.attenuationDistance,u.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(u.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(u.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,u.anisotropyMapTransform))),u.specularIntensity.value=f.specularIntensity,u.specularColor.value.copy(f.specularColor),f.specularColorMap&&(u.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,u.specularColorMapTransform)),f.specularIntensityMap&&(u.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,u.specularIntensityMapTransform))}function g(u,f){f.matcap&&(u.matcap.value=f.matcap)}function v(u,f){const y=t.get(f).light;u.referencePosition.value.setFromMatrixPosition(y.matrixWorld),u.nearDistance.value=y.shadow.camera.near,u.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function E0(i,t,e,n){let s={},r={},a=[];const o=e.isWebGL2?i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(y,_){const R=_.program;n.uniformBlockBinding(y,R)}function c(y,_){let R=s[y.id];R===void 0&&(g(y),R=h(y),s[y.id]=R,y.addEventListener("dispose",u));const C=_.program;n.updateUBOMapping(y,C);const w=t.render.frame;r[y.id]!==w&&(p(y),r[y.id]=w)}function h(y){const _=d();y.__bindingPointIndex=_;const R=i.createBuffer(),C=y.__size,w=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,R),i.bufferData(i.UNIFORM_BUFFER,C,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,R),R}function d(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(y){const _=s[y.id],R=y.uniforms,C=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let w=0,b=R.length;w<b;w++){const B=Array.isArray(R[w])?R[w]:[R[w]];for(let x=0,T=B.length;x<T;x++){const H=B[x];if(m(H,w,x,C)===!0){const $=H.__offset,ot=Array.isArray(H.value)?H.value:[H.value];let U=0;for(let G=0;G<ot.length;G++){const j=ot[G],nt=v(j);typeof j=="number"||typeof j=="boolean"?(H.__data[0]=j,i.bufferSubData(i.UNIFORM_BUFFER,$+U,H.__data)):j.isMatrix3?(H.__data[0]=j.elements[0],H.__data[1]=j.elements[1],H.__data[2]=j.elements[2],H.__data[3]=0,H.__data[4]=j.elements[3],H.__data[5]=j.elements[4],H.__data[6]=j.elements[5],H.__data[7]=0,H.__data[8]=j.elements[6],H.__data[9]=j.elements[7],H.__data[10]=j.elements[8],H.__data[11]=0):(j.toArray(H.__data,U),U+=nt.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,$,H.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(y,_,R,C){const w=y.value,b=_+"_"+R;if(C[b]===void 0)return typeof w=="number"||typeof w=="boolean"?C[b]=w:C[b]=w.clone(),!0;{const B=C[b];if(typeof w=="number"||typeof w=="boolean"){if(B!==w)return C[b]=w,!0}else if(B.equals(w)===!1)return B.copy(w),!0}return!1}function g(y){const _=y.uniforms;let R=0;const C=16;for(let b=0,B=_.length;b<B;b++){const x=Array.isArray(_[b])?_[b]:[_[b]];for(let T=0,H=x.length;T<H;T++){const $=x[T],ot=Array.isArray($.value)?$.value:[$.value];for(let U=0,G=ot.length;U<G;U++){const j=ot[U],nt=v(j),Z=R%C;Z!==0&&C-Z<nt.boundary&&(R+=C-Z),$.__data=new Float32Array(nt.storage/Float32Array.BYTES_PER_ELEMENT),$.__offset=R,R+=nt.storage}}}const w=R%C;return w>0&&(R+=C-w),y.__size=R,y.__cache={},this}function v(y){const _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=48,_.storage=48):y.isMatrix4?(_.boundary=64,_.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),_}function u(y){const _=y.target;_.removeEventListener("dispose",u);const R=a.indexOf(_.__bindingPointIndex);a.splice(R,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function f(){for(const y in s)i.deleteBuffer(s[y]);a=[],s={},r={}}return{bind:l,update:c,dispose:f}}class Ql{constructor(t={}){const{canvas:e=_h(),context:n=null,depth:s=!0,stencil:r=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1}=t;this.isWebGLRenderer=!0;let p;n!==null?p=n.getContextAttributes().alpha:p=a;const m=new Uint32Array(4),g=new Int32Array(4);let v=null,u=null;const f=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ee,this._useLegacyLights=!1,this.toneMapping=Vn,this.toneMappingExposure=1;const _=this;let R=!1,C=0,w=0,b=null,B=-1,x=null;const T=new ye,H=new ye;let $=null;const ot=new ne(0);let U=0,G=e.width,j=e.height,nt=1,Z=null,Q=null;const rt=new ye(0,0,G,j),dt=new ye(0,0,G,j);let St=!1;const P=new Mo;let O=!1,K=!1,it=null;const lt=new be,bt=new Dt,vt=new D,Tt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Ht(){return b===null?nt:1}let z=n;function xe(E,F){for(let W=0;W<E.length;W++){const Y=E[W],q=e.getContext(Y,F);if(q!==null)return q}return null}try{const E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${mo}`),e.addEventListener("webglcontextlost",mt,!1),e.addEventListener("webglcontextrestored",I,!1),e.addEventListener("webglcontextcreationerror",Mt,!1),z===null){const F=["webgl2","webgl","experimental-webgl"];if(_.isWebGL1Renderer===!0&&F.shift(),z=xe(F,E),z===null)throw xe(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&z instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),z.getShaderPrecisionFormat===void 0&&(z.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let Ot,zt,Ct,qt,Ut,S,M,k,ht,ct,ft,Nt,Et,At,Ft,$t,N,tt,J,ut,gt,X,wt,Vt;function ce(){Ot=new Uf(z),zt=new Af(z,Ot,t),Ot.init(zt),X=new _0(z,Ot,zt),Ct=new g0(z,Ot,zt),qt=new Of(z),Ut=new n0,S=new v0(z,Ot,Ct,Ut,zt,X,qt),M=new Cf(_),k=new Df(_),ht=new Vh(z,zt),wt=new bf(z,Ot,ht,zt),ct=new If(z,ht,qt,wt),ft=new kf(z,ct,ht,qt),J=new Bf(z,zt,S),$t=new Rf(Ut),Nt=new e0(_,M,k,Ot,zt,wt,$t),Et=new S0(_,Ut),At=new s0,Ft=new h0(Ot,zt),tt=new wf(_,M,k,Ct,ft,p,l),N=new m0(_,ft,zt),Vt=new E0(z,qt,zt,Ct),ut=new Tf(z,Ot,qt,zt),gt=new Nf(z,Ot,qt,zt),qt.programs=Nt.programs,_.capabilities=zt,_.extensions=Ot,_.properties=Ut,_.renderLists=At,_.shadowMap=N,_.state=Ct,_.info=qt}ce();const Yt=new y0(_,z);this.xr=Yt,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){const E=Ot.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=Ot.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return nt},this.setPixelRatio=function(E){E!==void 0&&(nt=E,this.setSize(G,j,!1))},this.getSize=function(E){return E.set(G,j)},this.setSize=function(E,F,W=!0){if(Yt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=E,j=F,e.width=Math.floor(E*nt),e.height=Math.floor(F*nt),W===!0&&(e.style.width=E+"px",e.style.height=F+"px"),this.setViewport(0,0,E,F)},this.getDrawingBufferSize=function(E){return E.set(G*nt,j*nt).floor()},this.setDrawingBufferSize=function(E,F,W){G=E,j=F,nt=W,e.width=Math.floor(E*W),e.height=Math.floor(F*W),this.setViewport(0,0,E,F)},this.getCurrentViewport=function(E){return E.copy(T)},this.getViewport=function(E){return E.copy(rt)},this.setViewport=function(E,F,W,Y){E.isVector4?rt.set(E.x,E.y,E.z,E.w):rt.set(E,F,W,Y),Ct.viewport(T.copy(rt).multiplyScalar(nt).floor())},this.getScissor=function(E){return E.copy(dt)},this.setScissor=function(E,F,W,Y){E.isVector4?dt.set(E.x,E.y,E.z,E.w):dt.set(E,F,W,Y),Ct.scissor(H.copy(dt).multiplyScalar(nt).floor())},this.getScissorTest=function(){return St},this.setScissorTest=function(E){Ct.setScissorTest(St=E)},this.setOpaqueSort=function(E){Z=E},this.setTransparentSort=function(E){Q=E},this.getClearColor=function(E){return E.copy(tt.getClearColor())},this.setClearColor=function(){tt.setClearColor.apply(tt,arguments)},this.getClearAlpha=function(){return tt.getClearAlpha()},this.setClearAlpha=function(){tt.setClearAlpha.apply(tt,arguments)},this.clear=function(E=!0,F=!0,W=!0){let Y=0;if(E){let q=!1;if(b!==null){const Lt=b.texture.format;q=Lt===Ll||Lt===Cl||Lt===Rl}if(q){const Lt=b.texture.type,Bt=Lt===Wn||Lt===kn||Lt===go||Lt===ri||Lt===Tl||Lt===Al,Wt=tt.getClearColor(),Kt=tt.getClearAlpha(),te=Wt.r,jt=Wt.g,Zt=Wt.b;Bt?(m[0]=te,m[1]=jt,m[2]=Zt,m[3]=Kt,z.clearBufferuiv(z.COLOR,0,m)):(g[0]=te,g[1]=jt,g[2]=Zt,g[3]=Kt,z.clearBufferiv(z.COLOR,0,g))}else Y|=z.COLOR_BUFFER_BIT}F&&(Y|=z.DEPTH_BUFFER_BIT),W&&(Y|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",mt,!1),e.removeEventListener("webglcontextrestored",I,!1),e.removeEventListener("webglcontextcreationerror",Mt,!1),At.dispose(),Ft.dispose(),Ut.dispose(),M.dispose(),k.dispose(),ft.dispose(),wt.dispose(),Vt.dispose(),Nt.dispose(),Yt.dispose(),Yt.removeEventListener("sessionstart",xt),Yt.removeEventListener("sessionend",st),it&&(it.dispose(),it=null),Pt.stop()};function mt(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function I(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;const E=qt.autoReset,F=N.enabled,W=N.autoUpdate,Y=N.needsUpdate,q=N.type;ce(),qt.autoReset=E,N.enabled=F,N.autoUpdate=W,N.needsUpdate=Y,N.type=q}function Mt(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function yt(E){const F=E.target;F.removeEventListener("dispose",yt),A(F)}function A(E){L(E),Ut.remove(E)}function L(E){const F=Ut.get(E).programs;F!==void 0&&(F.forEach(function(W){Nt.releaseProgram(W)}),E.isShaderMaterial&&Nt.releaseShaderCache(E))}this.renderBufferDirect=function(E,F,W,Y,q,Lt){F===null&&(F=Tt);const Bt=q.isMesh&&q.matrixWorld.determinant()<0,Wt=Gi(E,F,W,Y,q);Ct.setMaterial(Y,Bt);let Kt=W.index,te=1;if(Y.wireframe===!0){if(Kt=ct.getWireframeAttribute(W),Kt===void 0)return;te=2}const jt=W.drawRange,Zt=W.attributes.position;let Te=jt.start*te,je=(jt.start+jt.count)*te;Lt!==null&&(Te=Math.max(Te,Lt.start*te),je=Math.min(je,(Lt.start+Lt.count)*te)),Kt!==null?(Te=Math.max(Te,0),je=Math.min(je,Kt.count)):Zt!=null&&(Te=Math.max(Te,0),je=Math.min(je,Zt.count));const De=je-Te;if(De<0||De===1/0)return;wt.setup(q,Y,Wt,W,Kt);let Sn,Se=ut;if(Kt!==null&&(Sn=ht.get(Kt),Se=gt,Se.setIndex(Sn)),q.isMesh)Y.wireframe===!0?(Ct.setLineWidth(Y.wireframeLinewidth*Ht()),Se.setMode(z.LINES)):Se.setMode(z.TRIANGLES);else if(q.isLine){let ie=Y.linewidth;ie===void 0&&(ie=1),Ct.setLineWidth(ie*Ht()),q.isLineSegments?Se.setMode(z.LINES):q.isLineLoop?Se.setMode(z.LINE_LOOP):Se.setMode(z.LINE_STRIP)}else q.isPoints?Se.setMode(z.POINTS):q.isSprite&&Se.setMode(z.TRIANGLES);if(q.isBatchedMesh)Se.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else if(q.isInstancedMesh)Se.renderInstances(Te,De,q.count);else if(W.isInstancedBufferGeometry){const ie=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,fr=Math.min(W.instanceCount,ie);Se.renderInstances(Te,De,fr)}else Se.render(Te,De)};function V(E,F,W){E.transparent===!0&&E.side===fn&&E.forceSinglePass===!1?(E.side=qe,E.needsUpdate=!0,Me(E,F,W),E.side=qn,E.needsUpdate=!0,Me(E,F,W),E.side=fn):Me(E,F,W)}this.compile=function(E,F,W=null){W===null&&(W=E),u=Ft.get(W),u.init(),y.push(u),W.traverseVisible(function(q){q.isLight&&q.layers.test(F.layers)&&(u.pushLight(q),q.castShadow&&u.pushShadow(q))}),E!==W&&E.traverseVisible(function(q){q.isLight&&q.layers.test(F.layers)&&(u.pushLight(q),q.castShadow&&u.pushShadow(q))}),u.setupLights(_._useLegacyLights);const Y=new Set;return E.traverse(function(q){const Lt=q.material;if(Lt)if(Array.isArray(Lt))for(let Bt=0;Bt<Lt.length;Bt++){const Wt=Lt[Bt];V(Wt,W,q),Y.add(Wt)}else V(Lt,W,q),Y.add(Lt)}),y.pop(),u=null,Y},this.compileAsync=function(E,F,W=null){const Y=this.compile(E,F,W);return new Promise(q=>{function Lt(){if(Y.forEach(function(Bt){Ut.get(Bt).currentProgram.isReady()&&Y.delete(Bt)}),Y.size===0){q(E);return}setTimeout(Lt,10)}Ot.get("KHR_parallel_shader_compile")!==null?Lt():setTimeout(Lt,10)})};let et=null;function pt(E){et&&et(E)}function xt(){Pt.stop()}function st(){Pt.start()}const Pt=new Xl;Pt.setAnimationLoop(pt),typeof self<"u"&&Pt.setContext(self),this.setAnimationLoop=function(E){et=E,Yt.setAnimationLoop(E),E===null?Pt.stop():Pt.start()},Yt.addEventListener("sessionstart",xt),Yt.addEventListener("sessionend",st),this.render=function(E,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),Yt.enabled===!0&&Yt.isPresenting===!0&&(Yt.cameraAutoUpdate===!0&&Yt.updateCamera(F),F=Yt.getCamera()),E.isScene===!0&&E.onBeforeRender(_,E,F,b),u=Ft.get(E,y.length),u.init(),y.push(u),lt.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),P.setFromProjectionMatrix(lt),K=this.localClippingEnabled,O=$t.init(this.clippingPlanes,K),v=At.get(E,f.length),v.init(),f.push(v),It(E,F,0,_.sortObjects),v.finish(),_.sortObjects===!0&&v.sort(Z,Q),this.info.render.frame++,O===!0&&$t.beginShadows();const W=u.state.shadowsArray;if(N.render(W,E,F),O===!0&&$t.endShadows(),this.info.autoReset===!0&&this.info.reset(),tt.render(v,E),u.setupLights(_._useLegacyLights),F.isArrayCamera){const Y=F.cameras;for(let q=0,Lt=Y.length;q<Lt;q++){const Bt=Y[q];Jt(v,E,Bt,Bt.viewport)}}else Jt(v,E,F);b!==null&&(S.updateMultisampleRenderTarget(b),S.updateRenderTargetMipmap(b)),E.isScene===!0&&E.onAfterRender(_,E,F),wt.resetDefaultState(),B=-1,x=null,y.pop(),y.length>0?u=y[y.length-1]:u=null,f.pop(),f.length>0?v=f[f.length-1]:v=null};function It(E,F,W,Y){if(E.visible===!1)return;if(E.layers.test(F.layers)){if(E.isGroup)W=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(F);else if(E.isLight)u.pushLight(E),E.castShadow&&u.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||P.intersectsSprite(E)){Y&&vt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(lt);const Bt=ft.update(E),Wt=E.material;Wt.visible&&v.push(E,Bt,Wt,W,vt.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||P.intersectsObject(E))){const Bt=ft.update(E),Wt=E.material;if(Y&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),vt.copy(E.boundingSphere.center)):(Bt.boundingSphere===null&&Bt.computeBoundingSphere(),vt.copy(Bt.boundingSphere.center)),vt.applyMatrix4(E.matrixWorld).applyMatrix4(lt)),Array.isArray(Wt)){const Kt=Bt.groups;for(let te=0,jt=Kt.length;te<jt;te++){const Zt=Kt[te],Te=Wt[Zt.materialIndex];Te&&Te.visible&&v.push(E,Bt,Te,W,vt.z,Zt)}}else Wt.visible&&v.push(E,Bt,Wt,W,vt.z,null)}}const Lt=E.children;for(let Bt=0,Wt=Lt.length;Bt<Wt;Bt++)It(Lt[Bt],F,W,Y)}function Jt(E,F,W,Y){const q=E.opaque,Lt=E.transmissive,Bt=E.transparent;u.setupLightsView(W),O===!0&&$t.setGlobalState(_.clippingPlanes,W),Lt.length>0&&he(q,Lt,F,W),Y&&Ct.viewport(T.copy(Y)),q.length>0&&pe(q,F,W),Lt.length>0&&pe(Lt,F,W),Bt.length>0&&pe(Bt,F,W),Ct.buffers.depth.setTest(!0),Ct.buffers.depth.setMask(!0),Ct.buffers.color.setMask(!0),Ct.setPolygonOffset(!1)}function he(E,F,W,Y){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;const Lt=zt.isWebGL2;it===null&&(it=new li(1,1,{generateMipmaps:!0,type:Ot.has("EXT_color_buffer_half_float")?ns:Wn,minFilter:es,samples:Lt?4:0})),_.getDrawingBufferSize(bt),Lt?it.setSize(bt.x,bt.y):it.setSize(oo(bt.x),oo(bt.y));const Bt=_.getRenderTarget();_.setRenderTarget(it),_.getClearColor(ot),U=_.getClearAlpha(),U<1&&_.setClearColor(16777215,.5),_.clear();const Wt=_.toneMapping;_.toneMapping=Vn,pe(E,W,Y),S.updateMultisampleRenderTarget(it),S.updateRenderTargetMipmap(it);let Kt=!1;for(let te=0,jt=F.length;te<jt;te++){const Zt=F[te],Te=Zt.object,je=Zt.geometry,De=Zt.material,Sn=Zt.group;if(De.side===fn&&Te.layers.test(Y.layers)){const Se=De.side;De.side=qe,De.needsUpdate=!0,me(Te,W,Y,je,De,Sn),De.side=Se,De.needsUpdate=!0,Kt=!0}}Kt===!0&&(S.updateMultisampleRenderTarget(it),S.updateRenderTargetMipmap(it)),_.setRenderTarget(Bt),_.setClearColor(ot,U),_.toneMapping=Wt}function pe(E,F,W){const Y=F.isScene===!0?F.overrideMaterial:null;for(let q=0,Lt=E.length;q<Lt;q++){const Bt=E[q],Wt=Bt.object,Kt=Bt.geometry,te=Y===null?Bt.material:Y,jt=Bt.group;Wt.layers.test(W.layers)&&me(Wt,F,W,Kt,te,jt)}}function me(E,F,W,Y,q,Lt){E.onBeforeRender(_,F,W,Y,q,Lt),E.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),q.onBeforeRender(_,F,W,Y,E,Lt),q.transparent===!0&&q.side===fn&&q.forceSinglePass===!1?(q.side=qe,q.needsUpdate=!0,_.renderBufferDirect(W,F,Y,q,E,Lt),q.side=qn,q.needsUpdate=!0,_.renderBufferDirect(W,F,Y,q,E,Lt),q.side=fn):_.renderBufferDirect(W,F,Y,q,E,Lt),E.onAfterRender(_,F,W,Y,q,Lt)}function Me(E,F,W){F.isScene!==!0&&(F=Tt);const Y=Ut.get(E),q=u.state.lights,Lt=u.state.shadowsArray,Bt=q.state.version,Wt=Nt.getParameters(E,q.state,Lt,F,W),Kt=Nt.getProgramCacheKey(Wt);let te=Y.programs;Y.environment=E.isMeshStandardMaterial?F.environment:null,Y.fog=F.fog,Y.envMap=(E.isMeshStandardMaterial?k:M).get(E.envMap||Y.environment),te===void 0&&(E.addEventListener("dispose",yt),te=new Map,Y.programs=te);let jt=te.get(Kt);if(jt!==void 0){if(Y.currentProgram===jt&&Y.lightsStateVersion===Bt)return Un(E,Wt),jt}else Wt.uniforms=Nt.getUniforms(E),E.onBuild(W,Wt,_),E.onBeforeCompile(Wt,_),jt=Nt.acquireProgram(Wt,Kt),te.set(Kt,jt),Y.uniforms=Wt.uniforms;const Zt=Y.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Zt.clippingPlanes=$t.uniform),Un(E,Wt),Y.needsLights=ur(E),Y.lightsStateVersion=Bt,Y.needsLights&&(Zt.ambientLightColor.value=q.state.ambient,Zt.lightProbe.value=q.state.probe,Zt.directionalLights.value=q.state.directional,Zt.directionalLightShadows.value=q.state.directionalShadow,Zt.spotLights.value=q.state.spot,Zt.spotLightShadows.value=q.state.spotShadow,Zt.rectAreaLights.value=q.state.rectArea,Zt.ltc_1.value=q.state.rectAreaLTC1,Zt.ltc_2.value=q.state.rectAreaLTC2,Zt.pointLights.value=q.state.point,Zt.pointLightShadows.value=q.state.pointShadow,Zt.hemisphereLights.value=q.state.hemi,Zt.directionalShadowMap.value=q.state.directionalShadowMap,Zt.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Zt.spotShadowMap.value=q.state.spotShadowMap,Zt.spotLightMatrix.value=q.state.spotLightMatrix,Zt.spotLightMap.value=q.state.spotLightMap,Zt.pointShadowMap.value=q.state.pointShadowMap,Zt.pointShadowMatrix.value=q.state.pointShadowMatrix),Y.currentProgram=jt,Y.uniformsList=null,jt}function yn(E){if(E.uniformsList===null){const F=E.currentProgram.getUniforms();E.uniformsList=zs.seqWithValue(F.seq,E.uniforms)}return E.uniformsList}function Un(E,F){const W=Ut.get(E);W.outputColorSpace=F.outputColorSpace,W.batching=F.batching,W.instancing=F.instancing,W.instancingColor=F.instancingColor,W.skinning=F.skinning,W.morphTargets=F.morphTargets,W.morphNormals=F.morphNormals,W.morphColors=F.morphColors,W.morphTargetsCount=F.morphTargetsCount,W.numClippingPlanes=F.numClippingPlanes,W.numIntersection=F.numClipIntersection,W.vertexAlphas=F.vertexAlphas,W.vertexTangents=F.vertexTangents,W.toneMapping=F.toneMapping}function Gi(E,F,W,Y,q){F.isScene!==!0&&(F=Tt),S.resetTextureUnits();const Lt=F.fog,Bt=Y.isMeshStandardMaterial?F.environment:null,Wt=b===null?_.outputColorSpace:b.isXRRenderTarget===!0?b.texture.colorSpace:Dn,Kt=(Y.isMeshStandardMaterial?k:M).get(Y.envMap||Bt),te=Y.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,jt=!!W.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Zt=!!W.morphAttributes.position,Te=!!W.morphAttributes.normal,je=!!W.morphAttributes.color;let De=Vn;Y.toneMapped&&(b===null||b.isXRRenderTarget===!0)&&(De=_.toneMapping);const Sn=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Se=Sn!==void 0?Sn.length:0,ie=Ut.get(Y),fr=u.state.lights;if(O===!0&&(K===!0||E!==x)){const en=E===x&&Y.id===B;$t.setState(Y,E,en)}let we=!1;Y.version===ie.__version?(ie.needsLights&&ie.lightsStateVersion!==fr.state.version||ie.outputColorSpace!==Wt||q.isBatchedMesh&&ie.batching===!1||!q.isBatchedMesh&&ie.batching===!0||q.isInstancedMesh&&ie.instancing===!1||!q.isInstancedMesh&&ie.instancing===!0||q.isSkinnedMesh&&ie.skinning===!1||!q.isSkinnedMesh&&ie.skinning===!0||q.isInstancedMesh&&ie.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&ie.instancingColor===!1&&q.instanceColor!==null||ie.envMap!==Kt||Y.fog===!0&&ie.fog!==Lt||ie.numClippingPlanes!==void 0&&(ie.numClippingPlanes!==$t.numPlanes||ie.numIntersection!==$t.numIntersection)||ie.vertexAlphas!==te||ie.vertexTangents!==jt||ie.morphTargets!==Zt||ie.morphNormals!==Te||ie.morphColors!==je||ie.toneMapping!==De||zt.isWebGL2===!0&&ie.morphTargetsCount!==Se)&&(we=!0):(we=!0,ie.__version=Y.version);let Yn=ie.currentProgram;we===!0&&(Yn=Me(Y,F,q));let Fo=!1,Hi=!1,pr=!1;const Ne=Yn.getUniforms(),$n=ie.uniforms;if(Ct.useProgram(Yn.program)&&(Fo=!0,Hi=!0,pr=!0),Y.id!==B&&(B=Y.id,Hi=!0),Fo||x!==E){Ne.setValue(z,"projectionMatrix",E.projectionMatrix),Ne.setValue(z,"viewMatrix",E.matrixWorldInverse);const en=Ne.map.cameraPosition;en!==void 0&&en.setValue(z,vt.setFromMatrixPosition(E.matrixWorld)),zt.logarithmicDepthBuffer&&Ne.setValue(z,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&Ne.setValue(z,"isOrthographic",E.isOrthographicCamera===!0),x!==E&&(x=E,Hi=!0,pr=!0)}if(q.isSkinnedMesh){Ne.setOptional(z,q,"bindMatrix"),Ne.setOptional(z,q,"bindMatrixInverse");const en=q.skeleton;en&&(zt.floatVertexTextures?(en.boneTexture===null&&en.computeBoneTexture(),Ne.setValue(z,"boneTexture",en.boneTexture,S)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}q.isBatchedMesh&&(Ne.setOptional(z,q,"batchingTexture"),Ne.setValue(z,"batchingTexture",q._matricesTexture,S));const mr=W.morphAttributes;if((mr.position!==void 0||mr.normal!==void 0||mr.color!==void 0&&zt.isWebGL2===!0)&&J.update(q,W,Yn),(Hi||ie.receiveShadow!==q.receiveShadow)&&(ie.receiveShadow=q.receiveShadow,Ne.setValue(z,"receiveShadow",q.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&($n.envMap.value=Kt,$n.flipEnvMap.value=Kt.isCubeTexture&&Kt.isRenderTargetTexture===!1?-1:1),Hi&&(Ne.setValue(z,"toneMappingExposure",_.toneMappingExposure),ie.needsLights&&cs($n,pr),Lt&&Y.fog===!0&&Et.refreshFogUniforms($n,Lt),Et.refreshMaterialUniforms($n,Y,nt,j,it),zs.upload(z,yn(ie),$n,S)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(zs.upload(z,yn(ie),$n,S),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&Ne.setValue(z,"center",q.center),Ne.setValue(z,"modelViewMatrix",q.modelViewMatrix),Ne.setValue(z,"normalMatrix",q.normalMatrix),Ne.setValue(z,"modelMatrix",q.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){const en=Y.uniformsGroups;for(let gr=0,xc=en.length;gr<xc;gr++)if(zt.isWebGL2){const zo=en[gr];Vt.update(zo,Yn),Vt.bind(zo,Yn)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Yn}function cs(E,F){E.ambientLightColor.needsUpdate=F,E.lightProbe.needsUpdate=F,E.directionalLights.needsUpdate=F,E.directionalLightShadows.needsUpdate=F,E.pointLights.needsUpdate=F,E.pointLightShadows.needsUpdate=F,E.spotLights.needsUpdate=F,E.spotLightShadows.needsUpdate=F,E.rectAreaLights.needsUpdate=F,E.hemisphereLights.needsUpdate=F}function ur(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return b},this.setRenderTargetTextures=function(E,F,W){Ut.get(E.texture).__webglTexture=F,Ut.get(E.depthTexture).__webglTexture=W;const Y=Ut.get(E);Y.__hasExternalTextures=!0,Y.__hasExternalTextures&&(Y.__autoAllocateDepthBuffer=W===void 0,Y.__autoAllocateDepthBuffer||Ot.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Y.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(E,F){const W=Ut.get(E);W.__webglFramebuffer=F,W.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(E,F=0,W=0){b=E,C=F,w=W;let Y=!0,q=null,Lt=!1,Bt=!1;if(E){const Kt=Ut.get(E);Kt.__useDefaultFramebuffer!==void 0?(Ct.bindFramebuffer(z.FRAMEBUFFER,null),Y=!1):Kt.__webglFramebuffer===void 0?S.setupRenderTarget(E):Kt.__hasExternalTextures&&S.rebindTextures(E,Ut.get(E.texture).__webglTexture,Ut.get(E.depthTexture).__webglTexture);const te=E.texture;(te.isData3DTexture||te.isDataArrayTexture||te.isCompressedArrayTexture)&&(Bt=!0);const jt=Ut.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(jt[F])?q=jt[F][W]:q=jt[F],Lt=!0):zt.isWebGL2&&E.samples>0&&S.useMultisampledRTT(E)===!1?q=Ut.get(E).__webglMultisampledFramebuffer:Array.isArray(jt)?q=jt[W]:q=jt,T.copy(E.viewport),H.copy(E.scissor),$=E.scissorTest}else T.copy(rt).multiplyScalar(nt).floor(),H.copy(dt).multiplyScalar(nt).floor(),$=St;if(Ct.bindFramebuffer(z.FRAMEBUFFER,q)&&zt.drawBuffers&&Y&&Ct.drawBuffers(E,q),Ct.viewport(T),Ct.scissor(H),Ct.setScissorTest($),Lt){const Kt=Ut.get(E.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+F,Kt.__webglTexture,W)}else if(Bt){const Kt=Ut.get(E.texture),te=F||0;z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,Kt.__webglTexture,W||0,te)}B=-1},this.readRenderTargetPixels=function(E,F,W,Y,q,Lt,Bt){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Wt=Ut.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Bt!==void 0&&(Wt=Wt[Bt]),Wt){Ct.bindFramebuffer(z.FRAMEBUFFER,Wt);try{const Kt=E.texture,te=Kt.format,jt=Kt.type;if(te!==mn&&X.convert(te)!==z.getParameter(z.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}const Zt=jt===ns&&(Ot.has("EXT_color_buffer_half_float")||zt.isWebGL2&&Ot.has("EXT_color_buffer_float"));if(jt!==Wn&&X.convert(jt)!==z.getParameter(z.IMPLEMENTATION_COLOR_READ_TYPE)&&!(jt===Gn&&(zt.isWebGL2||Ot.has("OES_texture_float")||Ot.has("WEBGL_color_buffer_float")))&&!Zt){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=E.width-Y&&W>=0&&W<=E.height-q&&z.readPixels(F,W,Y,q,X.convert(te),X.convert(jt),Lt)}finally{const Kt=b!==null?Ut.get(b).__webglFramebuffer:null;Ct.bindFramebuffer(z.FRAMEBUFFER,Kt)}}},this.copyFramebufferToTexture=function(E,F,W=0){const Y=Math.pow(2,-W),q=Math.floor(F.image.width*Y),Lt=Math.floor(F.image.height*Y);S.setTexture2D(F,0),z.copyTexSubImage2D(z.TEXTURE_2D,W,0,0,E.x,E.y,q,Lt),Ct.unbindTexture()},this.copyTextureToTexture=function(E,F,W,Y=0){const q=F.image.width,Lt=F.image.height,Bt=X.convert(W.format),Wt=X.convert(W.type);S.setTexture2D(W,0),z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,W.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,W.unpackAlignment),F.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,Y,E.x,E.y,q,Lt,Bt,Wt,F.image.data):F.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,Y,E.x,E.y,F.mipmaps[0].width,F.mipmaps[0].height,Bt,F.mipmaps[0].data):z.texSubImage2D(z.TEXTURE_2D,Y,E.x,E.y,Bt,Wt,F.image),Y===0&&W.generateMipmaps&&z.generateMipmap(z.TEXTURE_2D),Ct.unbindTexture()},this.copyTextureToTexture3D=function(E,F,W,Y,q=0){if(_.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}const Lt=E.max.x-E.min.x+1,Bt=E.max.y-E.min.y+1,Wt=E.max.z-E.min.z+1,Kt=X.convert(Y.format),te=X.convert(Y.type);let jt;if(Y.isData3DTexture)S.setTexture3D(Y,0),jt=z.TEXTURE_3D;else if(Y.isDataArrayTexture||Y.isCompressedArrayTexture)S.setTexture2DArray(Y,0),jt=z.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,Y.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,Y.unpackAlignment);const Zt=z.getParameter(z.UNPACK_ROW_LENGTH),Te=z.getParameter(z.UNPACK_IMAGE_HEIGHT),je=z.getParameter(z.UNPACK_SKIP_PIXELS),De=z.getParameter(z.UNPACK_SKIP_ROWS),Sn=z.getParameter(z.UNPACK_SKIP_IMAGES),Se=W.isCompressedTexture?W.mipmaps[q]:W.image;z.pixelStorei(z.UNPACK_ROW_LENGTH,Se.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Se.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,E.min.x),z.pixelStorei(z.UNPACK_SKIP_ROWS,E.min.y),z.pixelStorei(z.UNPACK_SKIP_IMAGES,E.min.z),W.isDataTexture||W.isData3DTexture?z.texSubImage3D(jt,q,F.x,F.y,F.z,Lt,Bt,Wt,Kt,te,Se.data):W.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),z.compressedTexSubImage3D(jt,q,F.x,F.y,F.z,Lt,Bt,Wt,Kt,Se.data)):z.texSubImage3D(jt,q,F.x,F.y,F.z,Lt,Bt,Wt,Kt,te,Se),z.pixelStorei(z.UNPACK_ROW_LENGTH,Zt),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Te),z.pixelStorei(z.UNPACK_SKIP_PIXELS,je),z.pixelStorei(z.UNPACK_SKIP_ROWS,De),z.pixelStorei(z.UNPACK_SKIP_IMAGES,Sn),q===0&&Y.generateMipmaps&&z.generateMipmap(jt),Ct.unbindTexture()},this.initTexture=function(E){E.isCubeTexture?S.setTextureCube(E,0):E.isData3DTexture?S.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?S.setTexture2DArray(E,0):S.setTexture2D(E,0),Ct.unbindTexture()},this.resetState=function(){C=0,w=0,b=null,Ct.reset(),wt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ln}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=t===vo?"display-p3":"srgb",e.unpackColorSpace=fe.workingColorSpace===nr?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===Ee?ai:Dl}set outputEncoding(t){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=t===ai?Ee:Dn}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}}class w0 extends Ql{}w0.prototype.isWebGL1Renderer=!0;class or{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new ne(t),this.near=e,this.far=n}clone(){return new or(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class So extends Re{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e}}class tc extends zi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ne(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const rl=new be,lo=new _o,Ds=new ir,Us=new D;class b0 extends Re{constructor(t=new $e,e=new tc){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ds.copy(n.boundingSphere),Ds.applyMatrix4(s),Ds.radius+=r,t.ray.intersectsSphere(Ds)===!1)return;rl.copy(s).invert(),lo.copy(t.ray).applyMatrix4(rl);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,d=n.attributes.position;if(c!==null){const p=Math.max(0,a.start),m=Math.min(c.count,a.start+a.count);for(let g=p,v=m;g<v;g++){const u=c.getX(g);Us.fromBufferAttribute(d,u),ol(Us,u,l,s,t,e,this)}}else{const p=Math.max(0,a.start),m=Math.min(d.count,a.start+a.count);for(let g=p,v=m;g<v;g++)Us.fromBufferAttribute(d,g),ol(Us,g,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function ol(i,t,e,n,s,r,a){const o=lo.distanceSqToPoint(i);if(o<e){const l=new D;lo.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,object:a})}}class Eo extends Ye{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Mn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let s=0;const r=n.length;let a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);const h=n[s],p=n[s+1]-h,m=(a-h)/p;return(s+m)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new Dt:new D);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new D,s=[],r=[],a=[],o=new D,l=new be;for(let m=0;m<=t;m++){const g=m/t;s[m]=this.getTangentAt(g,new D)}r[0]=new D,a[0]=new D;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),d=Math.abs(s[0].y),p=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),p<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let m=1;m<=t;m++){if(r[m]=r[m-1].clone(),a[m]=a[m-1].clone(),o.crossVectors(s[m-1],s[m]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(Ie(s[m-1].dot(s[m]),-1,1));r[m].applyMatrix4(l.makeRotationAxis(o,g))}a[m].crossVectors(s[m],r[m])}if(e===!0){let m=Math.acos(Ie(r[0].dot(r[t]),-1,1));m/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(m=-m);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],m*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class wo extends Mn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e){const n=e||new Dt,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),p=l-this.aX,m=c-this.aY;l=p*h-m*d+this.aX,c=p*d+m*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class T0 extends wo{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function bo(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let p=(a-r)/c-(o-r)/(c+h)+(o-a)/h,m=(o-a)/h-(l-a)/(h+d)+(l-o)/d;p*=h,m*=h,s(a,o,p,m)},calc:function(r){const a=r*r,o=a*r;return i+t*r+e*a+n*o}}}const Is=new D,$r=new bo,Kr=new bo,Jr=new bo;class A0 extends Mn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new D){const n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Is.subVectors(s[0],s[1]).add(s[0]),c=Is);const d=s[o%r],p=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Is.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Is),this.curveType==="centripetal"||this.curveType==="chordal"){const m=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(d),m),v=Math.pow(d.distanceToSquared(p),m),u=Math.pow(p.distanceToSquared(h),m);v<1e-4&&(v=1),g<1e-4&&(g=v),u<1e-4&&(u=v),$r.initNonuniformCatmullRom(c.x,d.x,p.x,h.x,g,v,u),Kr.initNonuniformCatmullRom(c.y,d.y,p.y,h.y,g,v,u),Jr.initNonuniformCatmullRom(c.z,d.z,p.z,h.z,g,v,u)}else this.curveType==="catmullrom"&&($r.initCatmullRom(c.x,d.x,p.x,h.x,this.tension),Kr.initCatmullRom(c.y,d.y,p.y,h.y,this.tension),Jr.initCatmullRom(c.z,d.z,p.z,h.z,this.tension));return n.set($r.calc(l),Kr.calc(l),Jr.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new D().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function al(i,t,e,n,s){const r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function R0(i,t){const e=1-i;return e*e*t}function C0(i,t){return 2*(1-i)*i*t}function L0(i,t){return i*i*t}function Zi(i,t,e,n){return R0(i,t)+C0(i,e)+L0(i,n)}function P0(i,t){const e=1-i;return e*e*e*t}function D0(i,t){const e=1-i;return 3*e*e*i*t}function U0(i,t){return 3*(1-i)*i*i*t}function I0(i,t){return i*i*i*t}function Qi(i,t,e,n,s){return P0(i,t)+D0(i,e)+U0(i,n)+I0(i,s)}class ec extends Mn{constructor(t=new Dt,e=new Dt,n=new Dt,s=new Dt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Dt){const n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Qi(t,s.x,r.x,a.x,o.x),Qi(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class N0 extends Mn{constructor(t=new D,e=new D,n=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new D){const n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Qi(t,s.x,r.x,a.x,o.x),Qi(t,s.y,r.y,a.y,o.y),Qi(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class nc extends Mn{constructor(t=new Dt,e=new Dt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Dt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Dt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class O0 extends Mn{constructor(t=new D,e=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ic extends Mn{constructor(t=new Dt,e=new Dt,n=new Dt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Dt){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Zi(t,s.x,r.x,a.x),Zi(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class F0 extends Mn{constructor(t=new D,e=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new D){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Zi(t,s.x,r.x,a.x),Zi(t,s.y,r.y,a.y),Zi(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class sc extends Mn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Dt){const n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(al(o,l.x,c.x,h.x,d.x),al(o,l.y,c.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new Dt().fromArray(s))}return this}}var ll=Object.freeze({__proto__:null,ArcCurve:T0,CatmullRomCurve3:A0,CubicBezierCurve:ec,CubicBezierCurve3:N0,EllipseCurve:wo,LineCurve:nc,LineCurve3:O0,QuadraticBezierCurve:ic,QuadraticBezierCurve3:F0,SplineCurve:sc});class z0 extends Mn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ll[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new ll[s.type]().fromJSON(s))}return this}}class B0 extends z0{constructor(t){super(),this.type="Path",this.currentPoint=new Dt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new nc(this.currentPoint.clone(),new Dt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new ic(this.currentPoint.clone(),new Dt(t,e),new Dt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){const o=new ec(this.currentPoint.clone(),new Dt(t,e),new Dt(n,s),new Dt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new sc(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){const c=new wo(t,e,n,s,r,a,o,l);if(this.curves.length>0){const d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class To extends $e{constructor(t=[new Dt(0,-.5),new Dt(.5,0),new Dt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Ie(s,0,Math.PI*2);const r=[],a=[],o=[],l=[],c=[],h=1/e,d=new D,p=new Dt,m=new D,g=new D,v=new D;let u=0,f=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:u=t[y+1].x-t[y].x,f=t[y+1].y-t[y].y,m.x=f*1,m.y=-u,m.z=f*0,v.copy(m),m.normalize(),l.push(m.x,m.y,m.z);break;case t.length-1:l.push(v.x,v.y,v.z);break;default:u=t[y+1].x-t[y].x,f=t[y+1].y-t[y].y,m.x=f*1,m.y=-u,m.z=f*0,g.copy(m),m.x+=v.x,m.y+=v.y,m.z+=v.z,m.normalize(),l.push(m.x,m.y,m.z),v.copy(g)}for(let y=0;y<=e;y++){const _=n+y*h*s,R=Math.sin(_),C=Math.cos(_);for(let w=0;w<=t.length-1;w++){d.x=t[w].x*R,d.y=t[w].y,d.z=t[w].x*C,a.push(d.x,d.y,d.z),p.x=y/e,p.y=w/(t.length-1),o.push(p.x,p.y);const b=l[3*w+0]*R,B=l[3*w+1],x=l[3*w+0]*C;c.push(b,B,x)}}for(let y=0;y<e;y++)for(let _=0;_<t.length-1;_++){const R=_+y*t.length,C=R,w=R+t.length,b=R+t.length+1,B=R+1;r.push(C,w,B),r.push(b,B,w)}this.setIndex(r),this.setAttribute("position",new _e(a,3)),this.setAttribute("uv",new _e(o,2)),this.setAttribute("normal",new _e(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new To(t.points,t.segments,t.phiStart,t.phiLength)}}class Ae extends To{constructor(t=1,e=1,n=4,s=8){const r=new B0;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:s}}static fromJSON(t){return new Ae(t.radius,t.length,t.capSegments,t.radialSegments)}}class js extends $e{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],a=[],o=[],l=[],c=new D,h=new Dt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,p=3;d<=e;d++,p+=3){const m=n+d/e*s;c.x=t*Math.cos(m),c.y=t*Math.sin(m),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[p]/t+1)/2,h.y=(a[p+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new _e(a,3)),this.setAttribute("normal",new _e(o,3)),this.setAttribute("uv",new _e(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new js(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class ae extends $e{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],d=[],p=[],m=[];let g=0;const v=[],u=n/2;let f=0;y(),a===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new _e(d,3)),this.setAttribute("normal",new _e(p,3)),this.setAttribute("uv",new _e(m,2));function y(){const R=new D,C=new D;let w=0;const b=(e-t)/n;for(let B=0;B<=r;B++){const x=[],T=B/r,H=T*(e-t)+t;for(let $=0;$<=s;$++){const ot=$/s,U=ot*l+o,G=Math.sin(U),j=Math.cos(U);C.x=H*G,C.y=-T*n+u,C.z=H*j,d.push(C.x,C.y,C.z),R.set(G,b,j).normalize(),p.push(R.x,R.y,R.z),m.push(ot,1-T),x.push(g++)}v.push(x)}for(let B=0;B<s;B++)for(let x=0;x<r;x++){const T=v[x][B],H=v[x+1][B],$=v[x+1][B+1],ot=v[x][B+1];h.push(T,H,ot),h.push(H,$,ot),w+=6}c.addGroup(f,w,0),f+=w}function _(R){const C=g,w=new Dt,b=new D;let B=0;const x=R===!0?t:e,T=R===!0?1:-1;for(let $=1;$<=s;$++)d.push(0,u*T,0),p.push(0,T,0),m.push(.5,.5),g++;const H=g;for(let $=0;$<=s;$++){const U=$/s*l+o,G=Math.cos(U),j=Math.sin(U);b.x=x*j,b.y=u*T,b.z=x*G,d.push(b.x,b.y,b.z),p.push(0,T,0),w.x=G*.5+.5,w.y=j*.5*T+.5,m.push(w.x,w.y),g++}for(let $=0;$<s;$++){const ot=C+$,U=H+$;R===!0?h.push(U,U+1,ot):h.push(U+1,U,ot),B+=3}c.addGroup(f,B,R===!0?1:2),f+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ae(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ss extends ae{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new ss(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ar extends $e{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new _e(r,3)),this.setAttribute("normal",new _e(r.slice(),3)),this.setAttribute("uv",new _e(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){const _=new D,R=new D,C=new D;for(let w=0;w<e.length;w+=3)m(e[w+0],_),m(e[w+1],R),m(e[w+2],C),l(_,R,C,y)}function l(y,_,R,C){const w=C+1,b=[];for(let B=0;B<=w;B++){b[B]=[];const x=y.clone().lerp(R,B/w),T=_.clone().lerp(R,B/w),H=w-B;for(let $=0;$<=H;$++)$===0&&B===w?b[B][$]=x:b[B][$]=x.clone().lerp(T,$/H)}for(let B=0;B<w;B++)for(let x=0;x<2*(w-B)-1;x++){const T=Math.floor(x/2);x%2===0?(p(b[B][T+1]),p(b[B+1][T]),p(b[B][T])):(p(b[B][T+1]),p(b[B+1][T+1]),p(b[B+1][T]))}}function c(y){const _=new D;for(let R=0;R<r.length;R+=3)_.x=r[R+0],_.y=r[R+1],_.z=r[R+2],_.normalize().multiplyScalar(y),r[R+0]=_.x,r[R+1]=_.y,r[R+2]=_.z}function h(){const y=new D;for(let _=0;_<r.length;_+=3){y.x=r[_+0],y.y=r[_+1],y.z=r[_+2];const R=u(y)/2/Math.PI+.5,C=f(y)/Math.PI+.5;a.push(R,1-C)}g(),d()}function d(){for(let y=0;y<a.length;y+=6){const _=a[y+0],R=a[y+2],C=a[y+4],w=Math.max(_,R,C),b=Math.min(_,R,C);w>.9&&b<.1&&(_<.2&&(a[y+0]+=1),R<.2&&(a[y+2]+=1),C<.2&&(a[y+4]+=1))}}function p(y){r.push(y.x,y.y,y.z)}function m(y,_){const R=y*3;_.x=t[R+0],_.y=t[R+1],_.z=t[R+2]}function g(){const y=new D,_=new D,R=new D,C=new D,w=new Dt,b=new Dt,B=new Dt;for(let x=0,T=0;x<r.length;x+=9,T+=6){y.set(r[x+0],r[x+1],r[x+2]),_.set(r[x+3],r[x+4],r[x+5]),R.set(r[x+6],r[x+7],r[x+8]),w.set(a[T+0],a[T+1]),b.set(a[T+2],a[T+3]),B.set(a[T+4],a[T+5]),C.copy(y).add(_).add(R).divideScalar(3);const H=u(C);v(w,T+0,y,H),v(b,T+2,_,H),v(B,T+4,R,H)}}function v(y,_,R,C){C<0&&y.x===1&&(a[_]=y.x-1),R.x===0&&R.z===0&&(a[_]=C/2/Math.PI+.5)}function u(y){return Math.atan2(y.z,-y.x)}function f(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ar(t.vertices,t.indices,t.radius,t.details)}}class Zs extends ar{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Zs(t.radius,t.detail)}}class Ao extends ar{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Ao(t.radius,t.detail)}}class re extends $e{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const h=[],d=new D,p=new D,m=[],g=[],v=[],u=[];for(let f=0;f<=n;f++){const y=[],_=f/n;let R=0;f===0&&a===0?R=.5/e:f===n&&l===Math.PI&&(R=-.5/e);for(let C=0;C<=e;C++){const w=C/e;d.x=-t*Math.cos(s+w*r)*Math.sin(a+_*o),d.y=t*Math.cos(a+_*o),d.z=t*Math.sin(s+w*r)*Math.sin(a+_*o),g.push(d.x,d.y,d.z),p.copy(d).normalize(),v.push(p.x,p.y,p.z),u.push(w+R,1-_),y.push(c++)}h.push(y)}for(let f=0;f<n;f++)for(let y=0;y<e;y++){const _=h[f][y+1],R=h[f][y],C=h[f+1][y],w=h[f+1][y+1];(f!==0||a>0)&&m.push(_,R,w),(f!==n-1||l<Math.PI)&&m.push(R,C,w)}this.setIndex(m),this.setAttribute("position",new _e(g,3)),this.setAttribute("normal",new _e(v,3)),this.setAttribute("uv",new _e(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new re(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class gn extends $e{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const a=[],o=[],l=[],c=[],h=new D,d=new D,p=new D;for(let m=0;m<=n;m++)for(let g=0;g<=s;g++){const v=g/s*r,u=m/n*Math.PI*2;d.x=(t+e*Math.cos(u))*Math.cos(v),d.y=(t+e*Math.cos(u))*Math.sin(v),d.z=e*Math.sin(u),o.push(d.x,d.y,d.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),p.subVectors(d,h).normalize(),l.push(p.x,p.y,p.z),c.push(g/s),c.push(m/n)}for(let m=1;m<=n;m++)for(let g=1;g<=s;g++){const v=(s+1)*m+g-1,u=(s+1)*(m-1)+g-1,f=(s+1)*(m-1)+g,y=(s+1)*m+g;a.push(v,u,y),a.push(u,f,y)}this.setIndex(a),this.setAttribute("position",new _e(o,3)),this.setAttribute("normal",new _e(l,3)),this.setAttribute("uv",new _e(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new gn(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Xt extends zi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new ne(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ne(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ul,this.normalScale=new Dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}const cl={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class k0{constructor(t,e,n){const s=this;let r=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){const d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,p=c.length;d<p;d+=2){const m=c[d],g=c[d+1];if(m.global&&(m.lastIndex=0),m.test(h))return g}return null}}}const G0=new k0;class Ro{constructor(t){this.manager=t!==void 0?t:G0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}Ro.DEFAULT_MATERIAL_NAME="__DEFAULT";class H0 extends Ro{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,a=cl.get(t);if(a!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0),a;const o=is("img");function l(){h(),cl.add(t,this),e&&e(this),r.manager.itemEnd(t)}function c(d){h(),s&&s(d),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(t),o.src=t,o}}class hl extends Ro{constructor(t){super(t)}load(t,e,n,s){const r=new Ye,a=new H0(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}}class lr extends Re{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ne(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),e}}class Co extends lr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Re.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ne(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const jr=new be,dl=new D,ul=new D;class Lo{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Dt(512,512),this.map=null,this.mapPass=null,this.matrix=new be,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Mo,this._frameExtents=new Dt(1,1),this._viewportCount=1,this._viewports=[new ye(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;dl.setFromMatrixPosition(t.matrixWorld),e.position.copy(dl),ul.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ul),e.updateMatrixWorld(),jr.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(jr),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(jr)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class V0 extends Lo{constructor(){super(new ze(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){const e=this.camera,n=Js*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class W0 extends lr{constructor(t,e,n=0,s=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Re.DEFAULT_UP),this.updateMatrix(),this.target=new Re,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new V0}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const fl=new be,$i=new D,Zr=new D;class X0 extends Lo{constructor(){super(new ze(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Dt(4,2),this._viewportCount=6,this._viewports=[new ye(2,1,1,1),new ye(0,1,1,1),new ye(3,1,1,1),new ye(1,1,1,1),new ye(3,0,1,1),new ye(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),$i.setFromMatrixPosition(t.matrixWorld),n.position.copy($i),Zr.copy(n.position),Zr.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Zr),n.updateMatrixWorld(),s.makeTranslation(-$i.x,-$i.y,-$i.z),fl.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(fl)}}class Bs extends lr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new X0}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class q0 extends Lo{constructor(){super(new ql(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class rc extends lr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Re.DEFAULT_UP),this.updateMatrix(),this.target=new Re,this.shadow=new q0}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class oc{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=pl(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=pl();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function pl(){return(typeof performance>"u"?Date:performance).now()}class Y0{constructor(t,e,n=0,s=1/0){this.ray=new _o(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new xo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}intersectObject(t,e=!0,n=[]){return co(t,this,n,e),n.sort(ml),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)co(t[s],this,n,e);return n.sort(ml),n}}function ml(i,t){return i.distance-t.distance}function co(i,t,e,n){if(i.layers.test(t.layers)&&i.raycast(t,e),n===!0){const s=i.children;for(let r=0,a=s.length;r<a;r++)co(s[r],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:mo}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=mo);const Gt=i=>document.getElementById(i);function He(i){const t=document.createElement("div");return t.innerHTML=i.trim(),t.firstElementChild}const ls=()=>Gt("app");function cr(i){i.classList.add("on"),requestAnimationFrame(()=>requestAnimationFrame(()=>i.classList.add("show")))}function rs(i,t=600){return i.classList.remove("show"),new Promise(e=>setTimeout(()=>{i.classList.remove("on"),e()},t))}let gl=0;function ii(i){let t=document.querySelector(".toast");t||(t=He('<div class="toast"></div>'),document.body.appendChild(t)),t.textContent=i,t.classList.add("on"),clearTimeout(gl),gl=window.setTimeout(()=>t.classList.remove("on"),2600)}const vl=i=>new Promise(t=>setTimeout(t,i)),Ki={char:'<svg width="22" height="22" viewBox="0 0 24 24"><circle cx="12" cy="7" r="4" fill="#22e4ff"/><path d="M4 21c0-5 3.5-8 8-8s8 3 8 8z" fill="#2a8aff"/></svg>',inv:'<svg width="22" height="22" viewBox="0 0 24 24"><rect x="4" y="7" width="16" height="14" rx="3" fill="#ffb02e"/><path d="M8 7V5a4 4 0 018 0v2" stroke="#fff" stroke-width="2" fill="none"/></svg>',col:'<svg width="22" height="22" viewBox="0 0 24 24"><path d="M12 2l3 6.6 7 .8-5.2 4.8 1.5 7L12 17.6 5.7 21.2l1.5-7L2 9.4l7-.8z" fill="#ffd23a"/></svg>',mis:'<svg width="22" height="22" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#ff4a5a"/><circle cx="12" cy="12" r="6" fill="#fff"/><circle cx="12" cy="12" r="3" fill="#ff4a5a"/></svg>',evt:'<svg width="22" height="22" viewBox="0 0 24 24"><path d="M13 1L4 14h6l-1 9 10-14h-6z" fill="#ffe23a"/></svg>',fr:'<svg width="22" height="22" viewBox="0 0 24 24"><circle cx="8" cy="8" r="3.5" fill="#22e4ff"/><circle cx="16.5" cy="9" r="3" fill="#8aff4a"/><path d="M1 20c0-4 3-6 7-6s7 2 7 6zM13 20c0-3 2-5 5-5s5 2 5 5z" fill="#2a8aff"/></svg>',set:'<svg width="22" height="22" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4" fill="none" stroke="#fff" stroke-width="3"/><path d="M12 1v4M12 19v4M1 12h4M19 12h4M4 4l3 3M17 17l3 3M20 4l-3 3M7 17l-3 3" stroke="#fff" stroke-width="3" stroke-linecap="round"/></svg>',bell:'<svg width="22" height="22" viewBox="0 0 24 24"><path d="M12 2a6 6 0 00-6 6v5l-2 3h16l-2-3V8a6 6 0 00-6-6z" fill="#ffb02e"/><circle cx="12" cy="20" r="2.4" fill="#ffb02e"/></svg>',coin:'<svg width="18" height="18" viewBox="0 0 24 24" style="vertical-align:-3px"><circle cx="12" cy="12" r="10" fill="#b8740a"/><circle cx="12" cy="12" r="8.2" fill="#ffd23a"/><circle cx="12" cy="12" r="5.4" fill="none" stroke="#e29a10" stroke-width="1.6"/></svg>'},ho=["#22e4ff","#ffb02e","#ff4a8a","#8aff4a","#b08aff","#ff6a3a"],$0=(i,t)=>`<div class="pav" style="border-color:${ho[i%6]};background:linear-gradient(#10285a,#07102a);color:${ho[i%6]}">${t.slice(0,1).toUpperCase()}</div>`;class K0{constructor(){this.ctx=null,this.vol={master:.8,music:.5,sfx:.8},this.musicTimer=0,this.musicStep=0,this.musicNext=0,this.musicOn=!1,this.musicKind="none"}init(){if(this.ctx){this.resume();return}const t=window.AudioContext||window.webkitAudioContext;if(!t)return;this.ctx=new t;const e=this.ctx;this.master=e.createGain(),this.musicG=e.createGain(),this.sfxG=e.createGain();const n=e.createDynamicsCompressor();n.threshold.value=-14,n.ratio.value=6,this.musicG.connect(this.master),this.sfxG.connect(this.master),this.master.connect(n),n.connect(e.destination);const s=e.sampleRate;this.noiseB=e.createBuffer(1,s,e.sampleRate);const r=this.noiseB.getChannelData(0);for(let a=0;a<s;a++)r[a]=Math.random()*2-1;this.applyVol()}resume(){try{this.ctx&&this.ctx.state!=="running"&&this.ctx.resume()}catch{}}get ready(){return!!this.ctx&&this.ctx.state==="running"}setVol(t,e){this.vol[t]=e,this.applyVol()}applyVol(){this.ctx&&(this.master.gain.value=this.vol.master,this.musicG.gain.value=this.vol.music,this.sfxG.gain.value=this.vol.sfx)}osc(t,e,n,s,r,a,o,l){const c=this.ctx,h=c.createOscillator(),d=c.createGain();h.type=t,h.frequency.setValueAtTime(e,n),o&&h.frequency.exponentialRampToValueAtTime(o,n+s*.85);let p=h;if(l){const m=c.createBiquadFilter();m.type="lowpass",m.frequency.setValueAtTime(l,n),m.frequency.exponentialRampToValueAtTime(Math.max(180,l*.15),n+s),h.connect(m),p=m}p.connect(d),d.gain.setValueAtTime(1e-4,n),d.gain.linearRampToValueAtTime(r,n+.01),d.gain.exponentialRampToValueAtTime(8e-4,n+s),d.connect(a),h.start(n),h.stop(n+s+.05)}noise(t,e,n,s,r,a,o=.7){const l=this.ctx,c=l.createBufferSource(),h=l.createGain(),d=l.createBiquadFilter();c.buffer=this.noiseB,d.type=s,d.frequency.value=r,d.Q.value=o,c.connect(d),d.connect(h),h.gain.setValueAtTime(n,t),h.gain.exponentialRampToValueAtTime(8e-4,t+e),h.connect(a),c.start(t,Math.random()*.4),c.stop(t+e+.05)}now(){return this.ctx?this.ctx.currentTime:0}sting(){if(!this.ready)return;const t=this.ctx,e=t.currentTime+.05,n=this.sfxG;this.osc("sine",55,e,3.6,.5,n,48),this.osc("sine",110,e+.1,3.4,.25,n),[220,330,440,660,880].forEach((s,r)=>this.osc("triangle",s,e+.9+r*.07,2.6,.09,n)),this.noise(e+1.9,1.4,.12,"highpass",6e3,n),this.osc("sawtooth",880,e+1.9,.9,.05,n,1760,4e3)}click(){if(!this.ready)return;const t=this.ctx.currentTime;this.osc("square",880,t,.06,.07,this.sfxG,1200)}hover(){if(!this.ready)return;const t=this.ctx.currentTime;this.osc("sine",1400,t,.04,.03,this.sfxG)}confirm(){if(!this.ready)return;const t=this.ctx.currentTime;[0,4,7].forEach((e,n)=>this.osc("triangle",523*Math.pow(2,e/12),t+n*.07,.3,.12,this.sfxG))}deny(){if(!this.ready)return;const t=this.ctx.currentTime;this.osc("square",200,t,.18,.1,this.sfxG,120)}pickup(){if(!this.ready)return;const t=this.ctx.currentTime;this.osc("triangle",660,t,.12,.12,this.sfxG),this.osc("triangle",990,t+.07,.2,.12,this.sfxG)}hit(t){if(!this.ready)return;const e=this.ctx.currentTime;this.osc("square",t?1800:1100,e,.07,.09,this.sfxG),t&&this.osc("square",2400,e+.04,.09,.07,this.sfxG)}step(t){if(!this.ready)return;const e=this.ctx.currentTime;this.noise(e,.07,.07+t*.02,"lowpass",500+t*120,this.sfxG)}jump(){if(!this.ready)return;const t=this.ctx.currentTime;this.noise(t,.12,.1,"bandpass",600,this.sfxG)}land(){if(!this.ready)return;const t=this.ctx.currentTime;this.osc("sine",110,t,.18,.25,this.sfxG,50),this.noise(t,.1,.12,"lowpass",400,this.sfxG)}reload(t){if(!this.ready)return;const e=this.ctx.currentTime;t===0?(this.noise(e,.05,.2,"highpass",3e3,this.sfxG),this.osc("square",300,e,.05,.08,this.sfxG)):(this.noise(e,.04,.25,"highpass",2500,this.sfxG),this.osc("square",500,e,.06,.1,this.sfxG,250))}empty(){if(!this.ready)return;const t=this.ctx.currentTime;this.osc("square",700,t,.03,.08,this.sfxG)}shot(t){if(!this.ready)return;const e=this.ctx.currentTime,n=this.sfxG,s={rifle:[3200,120,.3,.22],smg:[4200,150,.2,.16],pistol:[2600,170,.24,.18],shotgun:[1800,80,.5,.35],sniper:[2400,70,.7,.55]},[r,a,o,l]=s[t]||s.rifle;this.noise(e,o,l,"lowpass",r,n),this.osc("sine",a*1.6,e,o*.7,l*1.2,n,a*.35),this.noise(e,.03,l*.6,"highpass",5e3,n)}explode(){if(!this.ready)return;const t=this.ctx.currentTime;this.noise(t,.9,.5,"lowpass",900,this.sfxG),this.osc("sine",90,t,.8,.6,this.sfxG,30)}playMusic(t){this.musicKind=t,this.ctx&&(clearInterval(this.musicTimer),this.musicOn=t!=="none",this.musicOn&&(this.musicStep=0,this.musicNext=this.ctx.currentTime+.1,this.musicTimer=window.setInterval(()=>this.schedule(),40)))}schedule(){if(!this.ctx||!this.musicOn||this.ctx.state!=="running")return;const t=this.ctx,e=this.musicG,n=this.musicKind==="victory"?112:88,s=60/n/4;for(;this.musicNext<t.currentTime+.25;){const r=this.musicStep,a=this.musicNext,o=Math.floor(r/16)%8,l=r%16,c=[45,41,48,43,45,41,52,47][o],h=d=>440*Math.pow(2,(d-69)/12);l===0&&([0,7,12,15].forEach(d=>this.osc("triangle",h(c+12+d),a,s*15,.05,e)),this.osc("sine",h(c),a,s*14,.2,e)),l%4===0&&this.osc("sine",120,a,.22,.2,e,40),(l===4||l===12)&&this.noise(a,.12,.06,"bandpass",1800,e),l%2===0&&o>=2&&this.osc("sawtooth",h(c+24+[0,3,7,10,12,10,7,3][l/2%8]),a,s*1.5,.04,e,0,2600),l%4===2&&this.noise(a,.04,.04,"highpass",8e3,e),this.musicStep++,this.musicNext+=s}}}const kt=new K0,J0=`<svg id="emb" viewBox="-70 -76 140 152"><defs>
<linearGradient id="mg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".35" stop-color="#9aa6b8"/><stop offset=".5" stop-color="#f4f8ff"/><stop offset=".7" stop-color="#7a8698"/><stop offset="1" stop-color="#dfe8f6"/></linearGradient>
<linearGradient id="sw" gradientUnits="userSpaceOnUse" x1="-90" y1="-90" x2="-40" y2="-40"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".95"/><stop offset="1" stop-color="#fff" stop-opacity="0"/><animateTransform attributeName="gradientTransform" type="translate" values="0 0;190 190" dur="1.6s" begin="2.2s" fill="freeze"/></linearGradient>
<clipPath id="ec"><path id="ep" d="M0-70L58-8 38 6 0-34-38 6-58-8Z M-52 14L-30 24 0 56 30 24 52 14 0 72Z"/></clipPath></defs>
<g fill="url(#mg)"><path d="M0-70L60-6 40 8 0-32-40 8-60-6Z"/><path d="M-54 16L-30 28 0 62 30 28 54 16 0 74Z" opacity=".96"/><path d="M-18 6L0-10 18 6 0 22Z"/></g>
<g clip-path="url(#ec)"><rect x="-80" y="-80" width="160" height="160" fill="url(#sw)"/></g>
<path d="M0-70L60-6 40 8 0-32" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width=".8"/></svg>`;async function j0(){const i=He(`<div class="scr" id="intro">${J0}<div class="nm hd" id="inm">DUSKWAY</div></div>`);ls().appendChild(i),i.classList.add("on","show"),i.style.opacity="1";let t=!1;const e=()=>{t=!0};addEventListener("keydown",e),i.addEventListener("pointerdown",()=>{kt.init(),kt.resume()}),kt.init();const n=async s=>{const r=performance.now();for(;performance.now()-r<s&&!t;)await vl(40)};await n(900),Gt("emb").classList.add("on"),kt.sting(),await n(2300),Gt("inm").classList.add("on"),await n(2600),i.style.transition="opacity 1s",i.style.opacity="0",await vl(t?100:1100),removeEventListener("keydown",e),i.remove()}async function Z0(i,t){const e=i.reduce((r,a)=>r+a.weight,0);let n=0;const s={};for(const r of i){t({pct:Math.round(n/e*100),label:r.label,group:r.group,statuses:s}),await new Promise(a=>requestAnimationFrame(()=>a(null)));try{const a=await r.run();s[r.group]=a==="offline"||s[r.group]==="offline"?"offline":"ok"}catch(a){console.error("load task failed",r.label,a),s[r.group]="error"}n+=r.weight}t({pct:100,label:"Ready",group:"battlefield",statuses:s})}async function Q0(i){const t=He(`<div class="scr" id="load"><canvas id="lc"></canvas>
  <div class="logoFS hd"><span class="o a">Free</span><span class="o b" style="top:calc(100% - 1em)">Strike</span><span class="a">Free</span><span class="b">Strike</span><span class="tag">DROP IN. FIGHT HARD. OWN THE ZONE.</span></div>
  <div class="lbox"><div class="llab" id="llab">Starting</div><div class="lpct" id="lpct">0%</div><div class="lbar"><i id="lfill"></i></div>
  <div class="lst"><span id="s_assets"><b></b>Game assets</span><span id="s_server"><b></b>Servers</span><span id="s_battlefield"><b></b>Battlefield</span></div></div></div>`);ls().appendChild(t),cr(t);const e=Gt("lc"),n=e.getContext("2d");let s=0,r=0,a=!0,o=0;const l=()=>{s=e.width=innerWidth,r=e.height=innerHeight};l(),addEventListener("resize",l);const c=Array.from({length:70},()=>({x:Math.random(),y:Math.random(),s:.3+Math.random()*.9,r:1+Math.random()*2.2}));function h(){if(!a)return;o+=.016;const p=n.createLinearGradient(0,0,0,r);p.addColorStop(0,"#050a1e"),p.addColorStop(.55,"#142a58"),p.addColorStop(.78,"#c8692a"),p.addColorStop(1,"#2a1208"),n.fillStyle=p,n.fillRect(0,0,s,r),n.save(),n.translate(s*.7,r*.32);for(let u=0;u<7;u++){n.rotate(o*.12+u*.9);const f=n.createRadialGradient(0,0,10,0,0,r*.5);f.addColorStop(0,"rgba(34,228,255,.0)"),f.addColorStop(.5,"rgba(34,228,255,.08)"),f.addColorStop(1,"rgba(34,228,255,0)"),n.fillStyle=f,n.beginPath(),n.ellipse(0,0,r*.55,r*.12,0,0,6.3),n.fill()}n.restore();const m=n.createRadialGradient(s*.25,r*.66,5,s*.25,r*.66,r*.38);m.addColorStop(0,"rgba(255,200,100,.95)"),m.addColorStop(.3,"rgba(255,140,50,.5)"),m.addColorStop(1,"rgba(255,100,40,0)"),n.fillStyle=m,n.fillRect(0,0,s,r);const g=(u,f,y,_,R)=>{n.fillStyle=y,n.beginPath(),n.moveTo(0,r);for(let C=0;C<=s;C+=12){const w=C/s;n.lineTo(C,r*u-Math.abs(Math.sin(w*R+_))*f-Math.sin(w*R*2.3+_*2)*f*.35)}n.lineTo(s,r),n.fill()};g(.7,r*.16,"#1a2a4a",.5,5),g(.78,r*.12,"#0e1a34",2,7),g(.86,r*.1,"#070e20",4,9),n.fillStyle="#050a18";for(let u=0;u<9;u++){const f=s*(.08+u*.105),y=r*(.05+u*37%7*.012);n.fillRect(f,r*.86-y,s*.04,y+r*.2),u%2&&(n.fillStyle="#22e4ff",n.fillRect(f+6,r*.86-y+6,6,3),n.fillStyle="#050a18")}c.forEach(u=>{u.y-=7e-4*u.s,u.x+=Math.sin(o+u.r)*2e-4,u.y<-.02&&(u.y=1.02,u.x=Math.random()),n.fillStyle=`rgba(255,${150+u.s*80|0},60,${.3+u.s*.5})`,n.beginPath(),n.arc(u.x*s,u.y*r,u.r,0,6.3),n.fill()});for(let u=0;u<4;u++){const f=((o*.012+u*.27)%1.2-.1)*s,y=r*(.2+u*.06)+Math.sin(o+u)*6;n.fillStyle=u%2?"#22e4ff":"#ffb02e",n.beginPath(),n.arc(f,y,14,Math.PI,0),n.fill(),n.strokeStyle="#fff8",n.lineWidth=1,n.beginPath(),n.moveTo(f-14,y),n.lineTo(f,y+24),n.lineTo(f+14,y),n.stroke(),n.fillStyle="#0a1430",n.fillRect(f-2,y+22,4,7)}const v=n.createRadialGradient(s/2,r/2,r*.3,s/2,r/2,r*.9);v.addColorStop(0,"rgba(0,0,0,0)"),v.addColorStop(1,"rgba(0,0,0,.65)"),n.fillStyle=v,n.fillRect(0,0,s,r),requestAnimationFrame(h)}h();const d=(p,m)=>{const g=Gt("s_"+p);g&&(g.className=m)};d("assets",""),d("server",""),d("battlefield",""),await Z0(i,p=>{Gt("lpct").textContent=p.pct+"%",Gt("lfill").style.width=p.pct+"%",Gt("llab").textContent=p.label.toUpperCase(),d(p.group,"warn");for(const m in p.statuses)m!==p.group&&d(m,p.statuses[m]==="ok"?"ok":p.statuses[m]==="offline"?"warn":"err")}),await new Promise(p=>setTimeout(p,450)),await rs(t,700),a=!1,t.remove()}const ac="fs_profiles_v1",Po="fs_current_v1",lc="fs_settings_v1";function Do(i,t){try{const e=localStorage.getItem(i);return e?JSON.parse(e):t}catch{return t}}function Uo(i,t){try{localStorage.setItem(i,JSON.stringify(t))}catch{}}const Xn=()=>new Date().toISOString().slice(0,10),Qs=i=>100+i*60,tm={gfx:"medium",master:.8,music:.5,sfx:.8,mouse:1,touch:1,layout:"right",lang:"English"},oe=Object.assign({},tm,Do(lc,{}));function si(){Uo(lc,oe)}const ks=[{id:"kills10",title:"Destroy 10 targets",goal:10,reward:60},{id:"head3",title:"Land 3 headshots",goal:3,reward:80},{id:"loot3",title:"Collect 3 items",goal:3,reward:50},{id:"explore2",title:"Visit 2 training zones",goal:2,reward:70}];function cc(i,t,e){return{id:"FS-"+Array.from(crypto.getRandomValues(new Uint8Array(4))).map(s=>s.toString(16).padStart(2,"0")).join("").toUpperCase(),name:i,avatar:e,created:Date.now(),guest:t,level:1,xp:0,credits:500,kills:0,wins:0,matches:0,shots:0,hits:0,headshots:0,history:[],loadout:{outfit:5,helmet:0,back:0,gloves:0,boots:0,accent:0},unlocked:["outfit5","outfit6","outfit0","helmet0","back0","gloves0","boots0","accent0"],missions:{},missionDay:Xn(),claimedDay:"",claimedMissions:[],visited:[]}}let Ni=Do(ac,[]),le=null;function uo(){Uo(ac,Ni)}function ki(){(le&&!le.guest||le&&le.guest)&&uo()}function em(){const i=Do(Po,"");return Ni.find(t=>t.id===i)||null}function hr(i){i.unlocked.includes("outfit6")||i.unlocked.push("outfit6"),i.unlocked.includes("outfit5")||(i.unlocked.push("outfit5"),i.loadout.outfit=5),le=i,Uo(Po,i.id),hc(),uo()}function nm(){le=null;try{localStorage.removeItem(Po)}catch{}}function hc(){le&&le.missionDay!==Xn()&&(le.missionDay=Xn(),le.missions={},le.claimedMissions=[],le.visited=[])}function im(){const i=cc("Guest"+Math.floor(1e3+Math.random()*9e3),!0,Math.floor(Math.random()*6));return Ni.push(i),hr(i),i}async function dc(i,t){const e=new TextEncoder,n=await crypto.subtle.importKey("raw",e.encode(i),"PBKDF2",!1,["deriveBits"]),s=await crypto.subtle.deriveBits({name:"PBKDF2",salt:e.encode(t),iterations:12e4,hash:"SHA-256"},n,256);return Array.from(new Uint8Array(s)).map(r=>r.toString(16).padStart(2,"0")).join("")}async function sm(i,t,e){if(i=i.trim(),!/^[A-Za-z0-9_]{3,16}$/.test(i))return{ok:!1,err:"Username: 3-16 letters, numbers or _"};if(t.length<6)return{ok:!1,err:"Password needs at least 6 characters"};if(Ni.some(s=>s.name.toLowerCase()===i.toLowerCase()))return{ok:!1,err:"That username is already used on this device"};const n=cc(i,!1,e);return n.salt=Array.from(crypto.getRandomValues(new Uint8Array(12))).map(s=>s.toString(16).padStart(2,"0")).join(""),n.pwHash=await dc(t,n.salt),Ni.push(n),hr(n),{ok:!0,p:n}}async function rm(i,t){const e=Ni.find(n=>!n.guest&&n.name.toLowerCase()===i.trim().toLowerCase());return!e||!e.salt||!e.pwHash?{ok:!1,err:"No account with that username on this device"}:await dc(t,e.salt)!==e.pwHash?{ok:!1,err:"Wrong password"}:(hr(e),{ok:!0,p:e})}function Io(i){if(!le)return 0;le.xp+=i;let t=0;for(;le.xp>=Qs(le.level);)le.xp-=Qs(le.level),le.level++,le.credits+=100,t++;return ki(),t}function Ns(i,t=1){le&&(hc(),le.missions[i]=(le.missions[i]||0)+t,ki())}function om(i){if(!le)return 0;const t=ks.find(e=>e.id===i);return!t||le.claimedMissions.includes(i)||(le.missions[i]||0)<t.goal?0:(le.claimedMissions.push(i),le.credits+=t.reward,Io(40),ki(),t.reward)}function am(){return!le||le.claimedDay===Xn()?0:(le.claimedDay=Xn(),le.credits+=150,Io(30),ki(),150)}function lm(){return new Promise(i=>{const t=em();let e=t?"login":"guest",n=0;const s=He(`<div class="scr" id="auth"><div class="acard panel"><h2 class="hd" style="color:#22e4ff">Free Strike</h2><div style="text-align:center;font-size:11px;letter-spacing:.3em;color:#ffb02e;margin-bottom:14px">DUSKWAY</div>
    <div class="tabs"><button data-m="guest">Guest</button><button data-m="new">Create</button><button data-m="login">Login</button></div><div id="afrm"></div><div class="err" id="aerr"></div>
    <div class="note">Profiles are stored on this device for now. Online cloud accounts arrive with the multiplayer server stage, so there is no password recovery yet.</div></div></div>`);ls().appendChild(s),cr(s);function r(){s.querySelectorAll(".tabs button").forEach(h=>h.classList.toggle("sel",h.dataset.m===e)),Gt("aerr").textContent="";const l=Gt("afrm");e==="guest"&&(l.innerHTML='<span class="lbl">PLAY INSTANTLY</span><div class="note" style="margin:0 0 14px">A guest profile gets a random name and a unique player ID. You can still earn XP and credits on this device.</div><button class="btn am" id="go" style="width:100%;font-size:26px">Play as guest</button>'),e==="new"&&(l.innerHTML=`<span class="lbl">USERNAME</span><input id="u" maxlength="16" autocomplete="off" placeholder="3-16 letters or numbers"><span class="lbl">PASSWORD</span><input id="p" type="password" placeholder="at least 6 characters"><span class="lbl">AVATAR</span><div class="avs">${ho.map((h,d)=>`<div class="av ${d===n?"sel":""}" data-a="${d}" style="background:#0a1430;color:${h};border-color:${d===n?"#fff":h+"66"}">${"FSTRIKE"[d]}</div>`).join("")}</div><button class="btn" id="go" style="width:100%;margin-top:16px;font-size:24px">Create profile</button>`),e==="login"&&(l.innerHTML=`<span class="lbl">USERNAME</span><input id="u" value="${t&&!t.guest?t.name:""}" autocomplete="off"><span class="lbl">PASSWORD</span><input id="p" type="password"><button class="btn" id="go" style="width:100%;margin-top:16px;font-size:24px">Login</button>${t&&t.guest?`<button class="btn gh" id="rg" style="width:100%;margin-top:10px">Continue as ${t.name}</button>`:""}`),l.querySelectorAll(".av").forEach(h=>h.addEventListener("click",()=>{n=+h.dataset.a,kt.click(),r()}));const c=document.getElementById("rg");c&&c.addEventListener("click",()=>{hr(t),o()}),Gt("go").addEventListener("click",a)}async function a(){kt.init(),kt.click();const l=Gt("aerr");if(e==="guest")return im(),o();const c=Gt("u").value,h=Gt("p").value;l.textContent="Working...";const d=e==="new"?await sm(c,h,n):await rm(c,h);if(!d.ok){l.textContent=d.err||"Error",kt.deny();return}o()}s.querySelectorAll(".tabs button").forEach(l=>l.addEventListener("click",()=>{e=l.dataset.m,kt.click(),r()}));async function o(){kt.confirm(),await rs(s,500),s.remove(),i()}r()})}const Gs=document.getElementById("gl");let vn;function cm(){vn=new Ql({canvas:Gs,antialias:oe.gfx!=="low",powerPreference:"high-performance"}),vn.outputColorSpace=Ee,vn.toneMapping=El,vn.toneMappingExposure=1.05,fo(),addEventListener("resize",fo)}const xn=()=>({low:{pr:.75,shadow:0,mapSize:0,far:90,props:.5},medium:{pr:1,shadow:1,mapSize:1024,far:150,props:.8},high:{pr:Math.min(2,devicePixelRatio||1),shadow:2,mapSize:2048,far:240,props:1}})[oe.gfx];function fo(){const i=xn();vn.setPixelRatio(Math.min(i.pr,devicePixelRatio||1)),vn.setSize(innerWidth,innerHeight,!1),vn.shadowMap.enabled=i.shadow>0,vn.shadowMap.type=yl}function hm(i,t,e){const n=document.createElement("canvas");n.width=8,n.height=256;const s=n.getContext("2d"),r=s.createLinearGradient(0,0,0,256);r.addColorStop(0,i),r.addColorStop(.55,t),r.addColorStop(1,e),s.fillStyle=r,s.fillRect(0,0,8,256);const a=new Eo(n);return a.colorSpace=Ee,a}function uc(i,t,e,n=900){const s=new Rt(new re(n,24,16),new de({map:hm(i,t,e),side:qe,fog:!1,depthWrite:!1}));return s.renderOrder=-10,s}function Os(i,t){const e=Math.sin(i*127.1+t*311.7)*43758.5453;return e-Math.floor(e)}function dm(i,t){const e=Math.floor(i),n=Math.floor(t),s=i-e,r=t-n,a=s*s*(3-2*s),o=r*r*(3-2*r);return(Os(e,n)*(1-a)+Os(e+1,n)*a)*(1-o)+(Os(e,n+1)*(1-a)+Os(e+1,n+1)*a)*o}function No(i,t,e=4){let n=.5,s=1,r=0;for(let a=0;a<e;a++)r+=n*dm(i*s,t*s),s*=2,n*=.5;return r}const Qr={};function sn(i){const t=document.createElement("canvas");return t.width=t.height=i,t}let Hs=1;function ue(){return Hs=Hs*1664525+1013904223>>>0,Hs/4294967296}function rn(i,t=1,e=!0){const n=new Eo(i);return n.wrapS=n.wrapT=Xs,n.repeat.set(t,t),n.anisotropy=4,e&&(n.colorSpace=Ee),n}function Rn(i,t,e,n,s){for(let r=0;r<e;r++){i.fillStyle=n[Math.floor(ue()*n.length)];const a=1+ue()*s;i.fillRect(ue()*t,ue()*t,a,a)}}const fc={concrete(){const t=sn(256),e=t.getContext("2d");e.fillStyle="#8a8f98",e.fillRect(0,0,256,256),Rn(e,256,5e3,["#7a7f88","#9a9fa8","#6a6f78","#a8adb6"],3),e.strokeStyle="rgba(30,34,44,.5)",e.lineWidth=2,e.strokeRect(1,1,254,254),e.strokeStyle="rgba(30,34,44,.25)",e.lineWidth=1;for(let n=0;n<6;n++){e.beginPath();let s=ue()*256,r=ue()*256;e.moveTo(s,r);for(let a=0;a<6;a++)s+=(ue()-.5)*30,r+=(ue()-.5)*30,e.lineTo(s,r);e.stroke()}return rn(t)},asphalt(){const t=sn(256),e=t.getContext("2d");return e.fillStyle="#34383f",e.fillRect(0,0,256,256),Rn(e,256,7e3,["#2a2e35","#444850","#3c4048","#50545c"],2.5),rn(t)},grass(){const t=sn(256),e=t.getContext("2d");e.fillStyle="#3d6b3a",e.fillRect(0,0,256,256),Rn(e,256,6e3,["#35602f","#4a7d44","#2e5428","#5a8f50","#6a9a55"],3);for(let n=0;n<1400;n++){e.strokeStyle=["#4f8a46","#3a6f35","#6aa05a"][Math.floor(ue()*3)],e.lineWidth=1;const s=ue()*256,r=ue()*256;e.beginPath(),e.moveTo(s,r),e.lineTo(s+(ue()-.5)*4,r-3-ue()*5),e.stroke()}return rn(t)},sand(){const t=sn(256),e=t.getContext("2d");e.fillStyle="#c9a96e",e.fillRect(0,0,256,256),Rn(e,256,6e3,["#b8975a","#d8ba80","#c0a064","#e0c68e"],2);for(let n=0;n<12;n++)e.strokeStyle="rgba(150,115,60,.18)",e.lineWidth=3,e.beginPath(),e.moveTo(0,ue()*256),e.bezierCurveTo(256*.3,ue()*256,256*.7,ue()*256,256,ue()*256),e.stroke();return rn(t)},metal(){const t=sn(256),e=t.getContext("2d"),n=e.createLinearGradient(0,0,256,256);n.addColorStop(0,"#59616e"),n.addColorStop(1,"#3e4550"),e.fillStyle=n,e.fillRect(0,0,256,256),e.strokeStyle="rgba(0,0,0,.45)",e.lineWidth=2,e.strokeRect(2,2,252,252),e.strokeRect(256/2,2,0,252);for(const[s,r]of[[10,10],[246,10],[10,246],[246,246]])e.fillStyle="#2a2f38",e.beginPath(),e.arc(s,r,4,0,6.3),e.fill(),e.fillStyle="#7a8494",e.beginPath(),e.arc(s-1,r-1,1.6,0,6.3),e.fill();Rn(e,256,2500,["rgba(255,255,255,.07)","rgba(0,0,0,.1)"],2),e.fillStyle="rgba(255,255,255,.05)";for(let s=0;s<256;s+=6)e.fillRect(0,s,256,1);return rn(t)},container(){const t=sn(256),e=t.getContext("2d");e.fillStyle="#b8601e",e.fillRect(0,0,256,256);for(let n=0;n<256;n+=16)e.fillStyle=n%32?"rgba(0,0,0,.18)":"rgba(255,255,255,.08)",e.fillRect(n,0,8,256);return e.strokeStyle="rgba(0,0,0,.5)",e.lineWidth=6,e.strokeRect(3,3,250,250),Rn(e,256,1600,["rgba(80,30,0,.35)","rgba(255,200,140,.15)"],3),rn(t)},crate(){const t=sn(256),e=t.getContext("2d");e.fillStyle="#8a6a3c",e.fillRect(0,0,256,256);for(let n=0;n<8;n++)e.fillStyle=n%2?"#7a5c32":"#957545",e.fillRect(0,n*32,256,30),e.fillStyle="rgba(0,0,0,.25)",e.fillRect(0,n*32+30,256,2);return e.strokeStyle="#4a361c",e.lineWidth=12,e.strokeRect(6,6,244,244),e.beginPath(),e.moveTo(6,6),e.lineTo(250,250),e.stroke(),Rn(e,256,1500,["rgba(0,0,0,.2)","rgba(255,230,180,.12)"],2),rn(t)},rock(){const t=sn(256),e=t.getContext("2d");e.fillStyle="#6e6a66",e.fillRect(0,0,256,256),Rn(e,256,6e3,["#5e5a56","#7e7a76","#4e4a46","#8e8a86"],5);for(let n=0;n<24;n++){e.strokeStyle="rgba(20,18,16,.3)",e.lineWidth=1.5,e.beginPath();let s=ue()*256,r=ue()*256;e.moveTo(s,r);for(let a=0;a<5;a++)s+=(ue()-.5)*40,r+=(ue()-.5)*40,e.lineTo(s,r);e.stroke()}return rn(t)},hexfloor(){const t=sn(256),e=t.getContext("2d");e.fillStyle="#0c1428",e.fillRect(0,0,256,256);const n=32,s=n*Math.sqrt(3);for(let r=-1;r<6;r++)for(let a=-1;a<6;a++){const o=a*n*1.5,l=r*s+(a%2?s/2:0);e.beginPath();for(let c=0;c<6;c++){const h=Math.PI/3*c;e[c?"lineTo":"moveTo"](o+(n-2)*Math.cos(h),l+(n-2)*Math.sin(h))}e.closePath(),e.fillStyle="#121d38",e.fill(),e.strokeStyle="rgba(34,228,255,.35)",e.lineWidth=1.5,e.stroke()}return rn(t)},water(){const t=sn(256),e=t.getContext("2d"),n=e.createLinearGradient(0,0,0,256);n.addColorStop(0,"#0e4a6e"),n.addColorStop(1,"#0a3552"),e.fillStyle=n,e.fillRect(0,0,256,256);for(let s=0;s<90;s++){e.strokeStyle=`rgba(160,230,255,${.06+ue()*.12})`,e.lineWidth=1+ue()*1.5,e.beginPath();const r=ue()*256,a=ue()*256;e.moveTo(r,a),e.bezierCurveTo(r+10,a-4,r+24,a+4,r+36,a),e.stroke()}return rn(t)},fabric(){const t=sn(128),e=t.getContext("2d");e.fillStyle="#fff",e.fillRect(0,0,128,128);for(let n=0;n<128;n+=3)e.fillStyle="rgba(0,0,0,.09)",e.fillRect(n,0,1,128),e.fillRect(0,n,128,1);return Rn(e,128,1200,["rgba(0,0,0,.08)","rgba(255,255,255,.1)"],2),rn(t)},camo(){const t=sn(256),e=t.getContext("2d");e.fillStyle="#4a5240",e.fillRect(0,0,256,256);for(const n of["#3a4232","#5e6650","#2e3428"]){e.fillStyle=n;for(let s=0;s<18;s++){e.beginPath();const r=ue()*256,a=ue()*256;e.ellipse(r,a,14+ue()*26,8+ue()*16,ue()*3,0,6.3),e.fill()}}return rn(t)}},um=Object.keys(fc);function pc(i){return Qr[i]||(Hs=7+i.length*31,Qr[i]=fc[i]()),Qr[i]}function Xe(i,t=1,e=t){const n=pc(i).clone();return n.needsUpdate=!0,n.repeat.set(t,e),n}const fm=""+new URL("jacket-DykHOKbc.jpg",import.meta.url).href,pm="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAQDAwMDAgQDAwMEBAQFBgoGBgUFBgwICQcKDgwPDg4MDQ0PERYTDxAVEQ0NExoTFRcYGRkZDxIbHRsYHRYYGRj/2wBDAQQEBAYFBgsGBgsYEA0QGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBj/wAARCACAAIADASIAAhEBAxEB/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9oADAMBAAIRAxEAPwD5gnsiVyR0rrInabwmoQ52E1zV9eDyyFFbHh65Nz4YniwSwLGqiIsDUvs2mKDycVmvqUlxhe1S2sSz2siPklWxTUskV8YxWhBA0YODTmUhQKuPbbRwKSSLEYPQ0rAyqoJ4FBBDFfWnBSvNPBGc0JAmV57ctaOPUcUy4jaewikjGdpwfwq0zAw4NJp5RtLnjIJZctikMxZ7ZvMyVxmnR2zqoWtSJFliBI6VMYkVdxIpgZDwlFyaqifyZcg1Y1G4RBjNZO5nJ9KQz1HwvrEc9kIXYZArqbRo/M2g8GvIfD128V1gNgV3ltqhjlAJpks8+nttxNa/hQNFHdQ442k/rSGFGH1qxpKNDqLoPlDris0zVho0fmajcRscck1pGGITgFhkdeazogbbXpE3YJBp0sVwLvJJJJ61qZNGhcooBKHPFUHUuMkmrgV1jO7k1GpQ5BwKBNlJo+MYpojwMmrzIMZqpcuEXA5oBFKZsSACobKbyLuVD0dcU88vmq4KjU4yw4JAxUlMW2ld5pEBxhqmurj5eOKhLpb6tIGAQHJrN1LUYslI3z607gkZ2o3O6TrU8IH2bd7Vizzhmzyc1ft7stbiNUyTxSGaelThb3p3rqxdRtMq78GuO06zvRc7wgC/WuqsLTTpLkG7uT5n90LmgDKttUaQCtOyvY21KEFsEsBWb9hWBAaiiVhqEUuCArA1FijpNQjWLxBHKTwR/WrlxcBbgEjApuqrG0VpcDuBn86nvY0lhVkIzitETIrPdq6kA1SRzvNDwMBnNNhU+ZyKZm0XDIfK5qhOwZjVqZgFxWc53McGiwJC4C1SuSUYSL1U5q6oz1qOYKAeM0mWZl7qOmSoGuZAJQuDziuenudMI3Id2f8AarVvNOiuJSx6+1V00W3XBCk0mhsyFuY1YCOAkVatprqQ4jTbz6Vtx2MSgARj8RTPsyrMNgxzSAt2ul3k1v5slxgAfdAxVzQGW01pWkBwuck1paUrpGAwBXbVafbDqbEAYJ7UwJ541fjiofs8flE55FU5Jbl1JXcKpS3d4gON3SoHc7O/KDw9A2CSoWiKVW0uOUnGRVCzmku/CLNIx3IQKqwvczaWqxsTgVaYmy+syMCN3SoTMFfjBqhFHcKGJU1JErFvmp3J3JbmXIzVTeMipJc52jmlgti5ywpiY+BGdxgcVHdAIT61qpGsUGcYrJuV3yE5zSYJmY336eq5XNOkTD528U0scYHApGhIxwu3vUDIyybqkZgPmzVWW6OaCbHU6Q7SKq47U+/0/E4cdaZ4amjdQGIzitW7B87g5qhMpOtuo27RVKe2icHKjBqWOaKbHzfrUrKhUCsWaCacq/2VcW6DPJP6UaDIFspldOVOOal05/LuZIgv3lPWs1GmiurmJByzdBVxkS0Pub+NJXQCoonVuQetQxaXO0pebIz2NaMNjtbPYCqJ2IDCWOQKv2sWFGV5qW3t/n6cVejgCnORTJM65BERGKypUwSa6WWJTGdwrCvSqt8nND1BIy5VJPTioGXjg1Ykc4Ixiq/QEmkadCtO22M881kNMTIeauXj4Jwaz9vzcdalgmbGlam9rKDziuvt79bkBia4CIEYrVs7uSE8NxTQPUjtLqZMDnFaUd9ORjB+tOit4FQKVyfapRbO7bT+6T2rIon0i9f+20EgBBGK0p4zF4sKhPlYnArIhls7PUYVUgsXA3fjXRa1KttrMM6ck5wauJLY64t3+0p0AP6VbeKBLc9AcVUvbgtGHLY45rJN7JI5G7jGK0INNZQrELS/atpOazYZju5NOeTLHmgVmSXWokqVFZDyOxyx4qebbu4qpITjFJlobJg1UnO1TVkDahY9ayrqZnlIHSgZUlUSN1oEA5xRGPmGauxRYOT3pDuissWBk1PGFA4qwYww2gVZgsPlyRRZk3LH2y3tpP3C5b1JzVWa7urmXnKirzw28P8Aq13H1PNQNknhR+ArOxZTitmF5HMz7irg/rXW67cNNbWs4XjHJ/GueS0lZgQCB1rZ1EZ8MwAsNyrg/nVJgUNW1bKhE9KzYL6Rjg1YZYvsqu3zE96sWFpBJk1ZFyNbpsdKBcsJD2q9LDDF2FUnaIzYxihKwrodvLDJNN2FnGDVhY1KDApCu3timMp3SlIyKyXQbs1pXj8nJ4rMkl6YFSUMQfvOlaixr5QNULZDI3StVk2wgUEMZCu6QYHFbEcSeUPWs21XDZNaMTq5wDTJ1ZDFFGw5bipStrEc8Vk28/y4Jps7knqayNkar6lCi4AHFWIpI9Q0Kfp8mK5kgMCDW34dIFrdREZDdPyoWrGV7FY7jT2Uj7meaQTpDLiNvarmlQxlLqIIBgf1rHuIWjuCVHGa1RDRozzHyt7VmLKXuhUkjyvCFPSixh/0jnmmKxtRKfKB6VBdnamc1fjA2Y9Kzr3AU5NGxNjFuHZ3wM1GloWbJqdVLy8VcihZaksjtoUj5Palkn3NtGMU+TCqciqaBXc4NAlqWvNxHkVZ09maVTxg1TdESMD2p1tK0bAg/SmmB//Z",Vs=[{name:"Midnight Ops",main:3099266,sec:1780300,accent:2286847},{name:"Desert Fox",main:9071676,sec:5916196,accent:16756782},{name:"Forest Ranger",main:3824182,sec:2504991,accent:12124010},{name:"Crimson Edge",main:4856354,sec:1837582,accent:16730714},{name:"Arctic Wolf",main:13621476,sec:9082536,accent:5943551},{name:"Vortex Operative",main:11545130,sec:1711138,accent:3866490},{name:"Shadow Enforcer",main:2830656,sec:1316379,accent:10509055}],mm=["Tactical Visor","Headset Beanie","Field Cap","Hooded Mask"],gm=["Assault Pack","Radio Pack","Jet Frame","None"],mc=[1711656,16756782,2286847,15265269],gc=[1316381,5915168,2767402,12634324],Ji=[2286847,16756782,16730762,9109322,11569919],_l=new Xt({color:14264190,roughness:.7});class Oo{constructor(t){this.lo=t,this.root=new ee,this.hips=new ee,this.torso=new ee,this.head=new ee,this.shL=new ee,this.shR=new ee,this.elL=new ee,this.elR=new ee,this.hipL=new ee,this.hipR=new ee,this.knL=new ee,this.knR=new ee,this.hand=new ee,this.gear=new ee,this.weapon=null,this.accentMats=[],this.time=0,this.recoil=0,this.aiming=!1,this.moveSpeed=0,this.drone=new ee,this.glow=[],this.root.add(this.hips),this.build(t)}mat(t,e="fabric",n=.78,s=1){return new Xt({color:t,roughness:n,map:Xe(e,s)})}add(t,e,n,s=0,r=0,a=0){const o=new Rt(e,n);return o.position.set(s,r,a),o.castShadow=!0,o.receiveShadow=!0,t.add(o),o}setLoadout(t){this.lo=t,this.build(t)}build(t){const e=this.weapon;for(e&&e.parent?.remove(e);this.hips.children.length;)this.hips.remove(this.hips.children[0]);if(this.accentMats=[],t.outfit===6){this.buildEnforcer(t),e&&this.hand.add(e);return}if(t.outfit===5){this.buildOperative(t),e&&this.hand.add(e);return}const n=Vs[t.outfit%Vs.length],s=Ji[t.accent%Ji.length],r=this.mat(n.main),a=this.mat(n.sec),o=this.mat(mc[t.gloves%4],"fabric",.6),l=this.mat(gc[t.boots%4],"fabric",.55),c=new Xt({color:s,emissive:s,emissiveIntensity:1.1,roughness:.35});this.accentMats.push(c);const h=new Xt({color:new ne(n.sec).multiplyScalar(1.15),roughness:.6,metalness:.15,map:Xe("camo",1)});this.hips.position.y=.96,this.hips.rotation.set(0,0,0),this.add(this.hips,new Ae(.17,.12,6,14),a,0,0,0).scale.set(1.15,.9,.85),this.torso=new ee,this.torso.position.y=.1,this.hips.add(this.torso),this.add(this.torso,new Ae(.19,.3,8,18),r,0,.3,0).scale.set(1.15,1,.78),this.add(this.torso,new at(.46,.4,.27),h,0,.36,0),this.add(this.torso,new at(.3,.3,.05),a,0,.4,.15),this.add(this.torso,new at(.28,.02,.06),c,0,.5,.17);for(const g of[-1,1])this.add(this.torso,new at(.1,.12,.07),a,g*.12,.2,.15);this.add(this.torso,new at(.5,.06,.3),a,0,.1,0),this.add(this.torso,new at(.06,.06,.06),c,0,.1,.17),this.add(this.torso,new ae(.06,.07,.1,10),_l,0,.62,0),this.head=new ee,this.head.position.set(0,.76,0),this.torso.add(this.head),this.add(this.head,new re(.115,20,16),_l,0,0,0).scale.set(.95,1.08,1);for(const g of[-1,1])this.add(this.head,new re(.014,8,6),new de({color:1118481}),g*.04,.015,.108);this.add(this.head,new at(.05,.012,.01),new de({color:8010282}),0,-.05,.108),this.buildHelmet(t.helmet%4,r,a,c);const d=g=>{const v=g<0?this.shL:this.shR,u=g<0?this.elL:this.elR;for(;v.children.length;)v.remove(v.children[0]);for(;u.children.length;)u.remove(u.children[0]);return v.position.set(g*.27,.5,0),this.torso.add(v),this.add(v,new re(.075,12,10),h,0,0,0),this.add(v,new Ae(.052,.2,6,10),r,0,-.14,0),u.position.set(0,-.29,0),v.add(u),this.add(u,new Ae(.046,.2,6,10),r,0,-.13,0),this.add(u,new at(.1,.02,.1),c,0,-.04,0),this.add(u,new re(.058,10,8),o,0,-.29,0),u};d(-1);const p=d(1);this.hand=new ee,this.hand.position.set(0,-.3,0),p.add(this.hand);const m=g=>{const v=g<0?this.hipL:this.hipR,u=g<0?this.knL:this.knR;for(;v.children.length;)v.remove(v.children[0]);for(;u.children.length;)u.remove(u.children[0]);v.position.set(g*.1,-.05,0),this.hips.add(v),this.add(v,new Ae(.075,.3,6,12),a,0,-.2,0),this.add(v,new at(.17,.12,.17),r,0,-.14,0),u.position.set(0,-.44,0),v.add(u),this.add(u,new Ae(.062,.3,6,12),a,0,-.2,0),this.add(u,new re(.07,10,8),h,0,.01,.025),this.add(u,new at(.15,.1,.2),l,0,-.43,.04),this.add(u,new at(.14,.17,.14),l,0,-.35,-.01),this.add(u,new at(.152,.015,.2),c,0,-.395,.04)};m(-1),m(1),this.buildBack(t.back%4,a,r,c),this.root.traverse(g=>{g.isMesh&&(g.castShadow=!0)}),e&&this.hand.add(e)}buildOperative(t){const e=new hl().load(fm);e.colorSpace=Ee,e.wrapS=e.wrapT=ts,e.repeat.set(1.3,1.3);const n=new Xt({map:e,color:16777215,roughness:.42,metalness:.08}),s=this.mat(1842724,"fabric",.7,2),r=new Xt({color:1382172,roughness:.55,metalness:.25,map:Xe("metal",1)}),a=this.mat(2303532,"fabric",.85,3),o=this.mat(1053206,"fabric",.6,1),l=new Xt({color:12068394,roughness:.5}),c=new Xt({color:3866490,emissive:1493072,emissiveIntensity:.9,roughness:.3});this.glow=[c];const h=new Xt({color:14263422,roughness:.65}),d=new Xt({color:2759184,roughness:.9});this.hips.position.y=.96,this.hips.rotation.set(0,0,0),this.add(this.hips,new Ae(.17,.1,6,14),a,0,0,0).scale.set(1.15,.9,.85),this.torso=new ee,this.torso.position.y=.1,this.hips.add(this.torso),this.add(this.torso,new Ae(.19,.3,8,18),n,0,.3,0).scale.set(1.18,1,.8),this.add(this.torso,new ae(.205,.2,.07,18),s,0,.04,0).scale.set(1.18,1,.82);const p=this.add(this.torso,new at(.055,.5,.03),r,.02,.34,.152);p.rotation.z=.62;const m=this.add(this.torso,new at(.14,.1,.04),r,.14,.5,.12);m.rotation.z=-.2,this.add(this.torso,new gn(.025,.006,6,12),r,-.04,.24,.17);for(const C of[-1,1])this.add(this.torso,new at(.035,.34,.03),o,C*.1,0,.15);this.add(this.torso,new gn(.1,.045,10,18),n,0,.6,-.03).rotation.x=Math.PI/2-.35,this.add(this.torso,new re(.115,14,10),n,0,.58,-.1).scale.set(1.05,.85,.9),this.add(this.torso,new ae(.06,.07,.1,10),h,0,.64,.01),this.head=new ee,this.head.position.set(0,.78,.01),this.torso.add(this.head),this.add(this.head,new re(.113,20,16),h,0,0,0).scale.set(.93,1.1,1);for(let C=0;C<26;C++){const w=Math.random()*6.28,b=Math.random()*1.1,B=.115;this.add(this.head,new re(.036+Math.random()*.016,8,6),d,Math.cos(w)*Math.sin(b)*B,.03+Math.cos(b)*B*1.05,Math.sin(w)*Math.sin(b)*B-.02)}for(let C=0;C<9;C++){const w=-.5+C/8*4.1+Math.PI*.5-.2;this.add(this.head,new re(.034,8,6),d,Math.cos(w)*.1,0-Math.abs(Math.sin(C))*0,-Math.abs(Math.sin(w))*.07-.03)}for(let C=0;C<16;C++){const w=Math.PI*.55+C/15*Math.PI*.9+Math.PI*0;for(const b of[-.01,.045])this.add(this.head,new re(.04,8,6),d,Math.cos(w)*.095,b,Math.sin(w)*.1)}this.add(this.head,new re(.045,8,6),d,0,.1,.07);for(const C of[-1,1])this.add(this.head,new re(.013,8,6),new de({color:1707786}),C*.04,.012,.104);const g=new Xt({color:10479359,transparent:!0,opacity:.45,emissive:3852543,emissiveIntensity:.55,roughness:.1,metalness:.4});for(const C of[-1,1])this.add(this.head,new at(.075,.045,.012),g,C*.045,.014,.112);this.add(this.head,new at(.03,.01,.012),r,0,.022,.114);for(const C of[-1,1])this.add(this.head,new at(.008,.01,.2),r,C*.1,.026,0);this.add(this.head,new at(.045,.01,.008),new de({color:9060144}),0,-.052,.106);const v=C=>{const w=C<0?this.shL:this.shR,b=C<0?this.elL:this.elR;for(;w.children.length;)w.remove(w.children[0]);for(;b.children.length;)b.remove(b.children[0]);return w.position.set(C*.28,.5,0),this.torso.add(w),this.add(w,new re(.082,12,10),r,0,0,0),this.add(w,new Ae(.058,.2,6,10),n,0,-.14,0),this.add(w,new at(.03,.09,.08),r,C*.055,-.08,0),b.position.set(0,-.29,0),w.add(b),this.add(b,new Ae(.052,.19,6,10),n,0,-.12,0),this.add(b,new re(.056,10,8),r,0,0,-.025),this.add(b,new ae(.055,.052,.045,12),s,0,-.23,0),C<0&&(this.add(b,new at(.075,.04,.075),r,0,-.27,0),this.add(b,new at(.05,.01,.05),g,0,-.27,.04)),this.add(b,new re(.06,10,8),r,0,-.31,0).scale.set(1,1.1,1),b};v(-1);const u=v(1);this.hand=new ee,this.hand.position.set(0,-.32,0),u.add(this.hand);const f=C=>{const w=C<0?this.hipL:this.hipR,b=C<0?this.knL:this.knR;for(;w.children.length;)w.remove(w.children[0]);for(;b.children.length;)b.remove(b.children[0]);w.position.set(C*.1,-.05,0),this.hips.add(w),this.add(w,new Ae(.082,.3,6,12),a,0,-.2,0),this.add(w,new at(.035,.38,.19),o,C*0,-.2,0).scale.set(1,1,1),this.add(w,new at(.06,.16,.1),s,C*.098,-.24,0),this.add(w,new at(.19,.03,.2),o,0,-.28,0),b.position.set(0,-.44,0),w.add(b),this.add(b,new Ae(.066,.3,6,12),a,0,-.2,0),this.add(b,new at(.15,.14,.07),r,0,0,.07),this.add(b,new at(.12,.02,.075),l,0,-.085,.072),this.add(b,new at(.13,.26,.05),r,0,-.22,.065),this.add(b,new at(.1,.02,.055),l,0,-.17,.068),this.add(b,new at(.16,.1,.22),r,0,-.43,.04),this.add(b,new at(.155,.2,.15),r,0,-.34,-.005),this.add(b,new at(.162,.03,.16),l,0,-.34,-.005),this.add(b,new at(.1,.03,.04),l,0,-.455,.145),this.add(b,new at(.164,.02,.23),o,0,-.485,.04)};f(-1),f(1);const y=this.torso,_=this.add(y,new ae(.17,.17,.09,6),r,0,.42,-.2);_.rotation.x=Math.PI/2,this.add(y,new ae(.1,.1,.05,6),s,0,.42,-.25).rotation.x=Math.PI/2,this.add(y,new ae(.045,.045,.04,16),c,0,.42,-.28).rotation.x=Math.PI/2;for(const C of[-1,1])this.add(y,new ae(.004,.004,.34,5),r,C*.13,.7,-.2),this.add(y,new at(.09,.07,.1),r,C*.14,.3,-.2);for(this.root.add(this.drone);this.drone.children.length;)this.drone.remove(this.drone.children[0]);const R=new Xt({color:5858155,roughness:.4,metalness:.7});this.add(this.drone,new re(.11,14,10),R,0,0,0).scale.set(1.2,.8,1.1),this.add(this.drone,new re(.05,12,10),c,0,0,.1);for(const C of[-1,1]){this.add(this.drone,new ae(.03,.035,.1,10),r,C*.16,.02,0).rotation.z=Math.PI/2;const w=this.add(this.drone,new at(.1,.01,.07),R,C*.09,.07,-.02);w.rotation.z=C*.4}this.add(this.drone,new at(.02,.07,.03),r,0,.1,-.07),this.drone.position.set(-.6,1.95,.1),this.root.children.includes(this.drone)||this.root.add(this.drone),this.root.traverse(C=>{C.isMesh&&(C.castShadow=!0)})}buildEnforcer(t){this.drone.parent&&this.drone.parent.remove(this.drone);const e=new hl().load(pm);e.colorSpace=Ee,e.wrapS=e.wrapT=ts,e.repeat.set(1.2,1.5);const n=new Xt({map:e,color:16777215,roughness:.55,metalness:.05,emissive:1712176,emissiveIntensity:1}),s=new Xt({color:1316378,roughness:.6,metalness:.2,map:Xe("metal",1)}),r=this.mat(2303533,"fabric",.85,3),a=this.mat(1908516,"fabric",.85,3),o=this.mat(921362,"fabric",.6,1),l=new Xt({color:9063167,emissive:8010495,emissiveIntensity:2.2,roughness:.3});this.glow=[l];const c=new Xt({color:2763830,roughness:.4,metalness:.6}),h=new Xt({color:13803646,roughness:.6});this.hips.position.y=.96,this.hips.rotation.set(0,0,0),this.add(this.hips,new Ae(.17,.1,6,14),a,0,0,0).scale.set(1.2,.9,.88),this.add(this.hips,new ae(.2,.2,.05,18),o,0,.07,0).scale.set(1.2,1,.9);for(const g of[-1,1])this.add(this.hips,new at(.07,.11,.07),s,g*.22,0,0);this.torso=new ee,this.torso.position.y=.1,this.hips.add(this.torso),this.add(this.torso,new Ae(.2,.3,8,18),r,0,.3,0).scale.set(1.25,1,.82);for(const g of[-1,1])this.add(this.torso,new at(.15,.5,.06),n,g*.17,.3,.14);this.add(this.torso,new at(.4,.42,.08),n,0,.3,-.13),this.add(this.torso,new at(.17,.32,.03),s,0,.36,.17);for(let g=0;g<3;g++)for(const v of[-1,1])this.add(this.torso,new at(.075,.02,.03),o,v*.125,.36+g*.045,.17);this.add(this.torso,new at(.34,.025,.04),o,0,.5,.17),this.add(this.torso,new at(.05,.04,.045),s,0,.5,.185),this.add(this.torso,new at(.54,.055,.31),o,0,.04,0).scale.set(1,1,.97);for(const g of[-1,1])this.add(this.torso,new at(.075,.1,.07),s,g*.25,.02,.05),this.add(this.torso,new at(.03,.46,.08),o,g*.1,.38,-.13);this.add(this.torso,new at(.3,.3,.05),s,0,.4,-.2);for(let g=0;g<4;g++)this.add(this.torso,new at(.28,.02,.03),o,0,.28+g*.07,-.23);this.add(this.torso,new ae(.095,.105,.12,14,1,!0),n,0,.64,0).material.side=fn,this.add(this.torso,new ae(.07,.08,.1,10),r,0,.62,0),this.head=new ee,this.head.position.set(0,.78,.01),this.torso.add(this.head),this.add(this.head,new re(.115,22,16),h,0,0,0).scale.set(.92,1.13,1.02),this.add(this.head,new at(.1,.07,.07),h,0,-.07,.07);for(const g of[-1,1]){this.add(this.head,new re(.03,8,6),h,g*.108,-.005,0).scale.set(.5,1,.8),this.add(this.head,new re(.012,8,6),new de({color:1776411}),g*.038,.012,.107);const v=this.add(this.head,new at(.05,.01,.012),new de({color:3811872}),g*.04,.04,.108);v.rotation.z=g*.2}this.add(this.head,new at(.05,.009,.008),new de({color:8011828}),0,-.055,.108);const d=g=>{const v=g<0?this.shL:this.shR,u=g<0?this.elL:this.elR;for(;v.children.length;)v.remove(v.children[0]);for(;u.children.length;)u.remove(u.children[0]);v.position.set(g*.3,.5,0),this.torso.add(v),this.add(v,new re(.075,12,10),n,0,0,0);const f=this.add(v,new re(.1,10,8,0,Math.PI*2,0,Math.PI*.55),c,g*.02,.025,0);return f.scale.set(1.05,.85,1.1),f.rotation.z=g*.35,this.add(v,new at(.03,.1,.1),l,g*.09,.03,0).rotation.z=g*.4,this.add(v,new re(.03,8,6),l,0,.1,g*0-.06),this.add(v,new Ae(.058,.2,6,10),r,0,-.14,0),u.position.set(0,-.29,0),v.add(u),this.add(u,new Ae(.052,.19,6,10),r,0,-.12,0),this.add(u,new ae(.056,.054,.04,12),o,0,-.24,0),this.add(u,new re(.06,10,8),s,0,-.31,0).scale.set(1,1.1,1),u};d(-1);const p=d(1);this.hand=new ee,this.hand.position.set(0,-.32,0),p.add(this.hand);const m=g=>{const v=g<0?this.hipL:this.hipR,u=g<0?this.knL:this.knR;for(;v.children.length;)v.remove(v.children[0]);for(;u.children.length;)u.remove(u.children[0]);v.position.set(g*.1,-.05,0),this.hips.add(v),this.add(v,new Ae(.085,.3,6,12),a,0,-.2,0),this.add(v,new at(.2,.46,.21),n,g*.015,-.17,0),this.add(v,new at(.19,.03,.22),o,0,-.2,0),u.position.set(0,-.44,0),v.add(u),this.add(u,new Ae(.068,.3,6,12),a,0,-.2,0),this.add(u,new at(.15,.15,.07),s,0,0,.07),this.add(u,new at(.15,.26,.04),a,0,-.2,.06),this.add(u,new at(.15,.1,.22),s,0,-.43,.04),this.add(u,new at(.15,.2,.15),s,0,-.33,-.005);for(let f=0;f<3;f++)this.add(u,new at(.152,.012,.152),o,0,-.27-f*.05,-.005);this.add(u,new at(.164,.02,.23),o,0,-.485,.04)};m(-1),m(1),this.root.traverse(g=>{g.isMesh&&(g.castShadow=!0)})}buildHelmet(t,e,n,s){const r=this.head,a=new Xt({color:new ne(Vs[this.lo.outfit%5].sec).multiplyScalar(1.3),roughness:.4,metalness:.3}),o=new Xt({color:660516,roughness:.1,metalness:.9,emissive:Ji[this.lo.accent%5],emissiveIntensity:.35});if(t===0&&(this.add(r,new re(.142,22,14,0,Math.PI*2,0,Math.PI*.62),a,0,.02,-.005).scale.set(1,1,1.05),this.add(r,new at(.2,.05,.05),o,0,0,.1),this.add(r,new at(.21,.012,.052),s,0,.032,.103),this.add(r,new at(.03,.06,.1),n,-.14,-.01,0),this.add(r,new at(.03,.06,.1),n,.14,-.01,0),this.add(r,new at(.02,.02,.22),s,0,.14,0)),t===1){this.add(r,new re(.128,20,12,0,Math.PI*2,0,Math.PI*.5),e,0,.03,0),this.add(r,new gn(.12,.012,8,24,Math.PI),n,0,.04,0).rotation.set(0,0,0);for(const l of[-1,1])this.add(r,new ae(.04,.04,.045,14),n,l*.125,0,0).rotation.z=Math.PI/2,this.add(r,new re(.014,8,6),s,l*.152,0,0);this.add(r,new ae(.004,.004,.1,6),n,-.12,-.05,.05).rotation.x=.8}if(t===2){this.add(r,new re(.128,20,12,0,Math.PI*2,0,Math.PI*.5),a,0,.03,0),this.add(r,new at(.2,.014,.12),a,0,.03,.12),this.add(r,new at(.06,.02,.03),s,0,.06,.13);for(let l=0;l<14;l++)this.add(r,new re(.04,8,6),new Xt({color:3811866,roughness:1}),Math.cos(l/14*6.3)*.1,-.04+Math.random()*.03,-.09-Math.abs(Math.sin(l/14*6.3))*.02)}t===3&&(this.add(r,new re(.14,20,14),e,0,0,-.008).scale.set(1,1.08,1.05),this.add(r,new at(.21,.07,.04),new Xt({color:330258,emissive:Ji[this.lo.accent%5],emissiveIntensity:.9}),0,.01,.12),this.add(r,new ss(.08,.18,10),e,0,0,-.17).rotation.x=-Math.PI/2+.5,this.add(r,new at(.17,.09,.05),n,0,-.07,.115))}buildBack(t,e,n,s){const r=this.torso;if(t!==3){if(t===0){this.add(r,new at(.34,.44,.18),e,0,.36,-.22),this.add(r,new at(.3,.1,.14),n,0,.62,-.22),this.add(r,new at(.22,.012,.19),s,0,.36,-.22);for(const a of[-1,1])this.add(r,new at(.07,.18,.06),n,a*.2,.3,-.22)}if(t===1&&(this.add(r,new at(.26,.36,.14),e,0,.36,-.2),this.add(r,new ae(.008,.008,.55,6),s,.1,.8,-.2),this.add(r,new re(.02,8,6),s,.1,1.07,-.2),this.add(r,new at(.2,.08,.02),s,0,.42,-.275)),t===2){this.add(r,new at(.36,.4,.14),e,0,.38,-.2);for(const a of[-1,1])this.add(r,new ae(.06,.07,.5,14),n,a*.14,.3,-.3),this.add(r,new ae(.045,.05,.05,14),s,a*.14,.03,-.3),this.add(r,new ss(.05,.12,12),new de({color:6737151,transparent:!0,opacity:.55}),a*.14,-.05,-.3).rotation.x=Math.PI}}}setWeapon(t){if(this.weapon&&this.weapon.parent?.remove(this.weapon),t){t.rotation.y=Math.PI;const e=new ee;e.add(t),e.position.set(0,-.04,-.02),e.rotation.set(Math.PI/2,0,0),this.hand.add(e),this.weapon=e}else this.weapon=null}shoot(){this.recoil=1}update(t,e,n=1){this.time+=t*n;const s=this.time;this.drone.parent&&(this.drone.position.y=1.95+Math.sin(this.time*2.2)*.06,this.drone.rotation.y=Math.sin(this.time*.8)*.5,this.glow.forEach(w=>w.emissiveIntensity=.8+Math.sin(this.time*3)*.25)),this.recoil=Math.max(0,this.recoil-t*8);const r=Math.sin,a=this.hips,o=!!this.weapon,l=(this.aiming||e==="shoot"||e==="reload")&&o;let c=.96,h=0,d=0,p=0,m=0,g=0,v=0,u=0,f=.08,y=-.08,_=-.3,R=-.3,C=0;if(e==="idle")c+=r(s*1.6)*.006,v=r(s*1.6)*.03,u=-r(s*1.6)*.03,d=-.03,p=.03,C=r(s*.7)*.03,_=-.25,R=-.25;else if(e==="walk"||e==="run"||e==="sprint"||e==="crouchwalk"){const w=e==="walk"?7:e==="run"?10:e==="sprint"?13:6,b=e==="walk"?.55:e==="run"?.85:e==="sprint"?1.1:.5,B=s*w;d=r(B)*b,p=-r(B)*b,m=Math.max(0,-r(B+.9))*b*1.3,g=Math.max(0,r(B+.9))*b*1.3,c+=Math.abs(r(B))*.03*b-.01,v=-r(B)*b*.9,u=r(B)*b*.9,_=-.4-b*.5,R=-.4-b*.5,h=e==="sprint"?.28:e==="run"?.12:.04,C=r(B)*.12,e==="crouchwalk"&&(c-=.28,d-=.5,p-=.5,m+=.9,g+=.9,h=.2)}else e==="jump"?(d=-.7,p=.25,m=1,g=.4,v=-1,u=-1,f=.6,y=-.6,c+=0,h=.05):e==="land"?(c-=.16,d=-.6,p=-.6,m=1.1,g=1.1,h=.25):e==="crouch"?(c-=.3,d=-.95,p=-.8,m=1.7,g=1.55,h=.2,v=-.2,u=-.2):e==="victory"&&(c+=Math.abs(r(s*5))*.07,u=-2.9+r(s*8)*.15,y=-.25,R=-.25,v=-.2+r(s*5)*.25,f=.4,d=r(s*5)*.15,p=-r(s*5)*.15,C=r(s*2.5)*.35);if(e==="reload"&&(v=-.9,f=-.4,_=-1.5),a.position.y=c,a.rotation.x=h,this.torso.rotation.y=C,this.torso.rotation.x=-h*.6,this.hipL.rotation.x=d,this.hipR.rotation.x=p,this.knL.rotation.x=m,this.knR.rotation.x=g,this.shL.rotation.set(v,0,f),this.shR.rotation.set(u,0,y),this.elL.rotation.x=_,this.elR.rotation.x=R,l){const w=this.recoil*.12;this.shR.rotation.set(-1.38+w,-.22,-.1),this.elR.rotation.x=-.15,this.shL.rotation.set(-1.4+w,.55,.3),this.elL.rotation.x=-.6,this.torso.rotation.y=-.18,this.torso.rotation.x-=.02+this.recoil*.05,e==="reload"?(this.shL.rotation.set(-.9+r(s*9)*.2,.2,.55),this.elL.rotation.x=-1.4,this.weapon&&this.weapon.rotation.set(Math.PI/2+.5,0,.35)):this.weapon&&this.weapon.rotation.set(Math.PI/2,0,0)}else o&&(this.shR.rotation.set(-.7,-.15,-.1),this.elR.rotation.x=-.9,this.shL.rotation.x=Math.min(this.shL.rotation.x,-.6),this.shL.rotation.z=.35,this.elL.rotation.x=-1,this.weapon&&this.weapon.rotation.set(Math.PI/2-.35,0,0))}}const Ti={pistol:{id:"pistol",name:"Rook P-9",cat:"Pistol",dmg:26,pellets:1,rate:4.5,mag:12,reload:1.4,range:70,spread:.008,recoil:.9,auto:!1,zoom:1.15,sound:"pistol",blurb:"Reliable sidearm. Accurate and quick to draw."},smg:{id:"smg",name:"Ember-9",cat:"Submachine gun",dmg:13,pellets:1,rate:14,mag:32,reload:1.9,range:55,spread:.022,recoil:.7,auto:!0,zoom:1.2,sound:"smg",blurb:"Very high fire rate for close fights."},rifle:{id:"rifle",name:"VX-7 Vanguard",cat:"Assault rifle",dmg:21,pellets:1,rate:9,mag:30,reload:2.2,range:110,spread:.014,recoil:1,auto:!0,zoom:1.35,sound:"rifle",blurb:"All-round automatic rifle. Balanced damage and range."},shotgun:{id:"shotgun",name:"Thunder-12",cat:"Shotgun",dmg:11,pellets:9,rate:1.3,mag:6,reload:2.8,range:28,spread:.07,recoil:2.4,auto:!1,zoom:1.15,sound:"shotgun",blurb:"Devastating up close, weak at range."},sniper:{id:"sniper",name:"Longwatch X",cat:"Sniper rifle",dmg:95,pellets:1,rate:.85,mag:5,reload:3.2,range:260,spread:.002,recoil:3.2,auto:!1,zoom:3.4,sound:"sniper",blurb:"One-shot power at extreme range. Hold aim to zoom."}},tr=["pistol","smg","rifle","shotgun","sniper"],Je=new Xt({color:1843504,metalness:.7,roughness:.38}),on=new Xt({color:3818068,metalness:.6,roughness:.45}),Fs=new Xt({color:16756782,metalness:.4,roughness:.35,emissive:6961664}),to=new Xt({color:2286847,emissive:2286847,emissiveIntensity:1.2,roughness:.3});function ge(i,t,e,n,s=0,r=0,a=0){const o=new Rt(new at(i,t,e),n);return o.position.set(s,r,a),o.castShadow=!0,o}function Bn(i,t,e,n=0,s=0,r=0,a=12){const o=new Rt(new ae(i,i,t,a),e);return o.rotation.x=Math.PI/2,o.position.set(n,s,r),o.castShadow=!0,o}function dr(i){const t=new ee,e=new Re;return e.name="muzzle",i==="pistol"&&(t.add(ge(.05,.07,.26,on,0,.02,-.1),ge(.045,.1,.06,Je,0,-.06,0),ge(.052,.012,.2,to,0,.058,-.1),Bn(.014,.1,Je,0,.02,-.28)),e.position.set(0,.02,-.34)),i==="smg"&&(t.add(ge(.06,.1,.38,Je,0,.02,-.15),ge(.04,.2,.06,on,0,-.14,-.12),ge(.05,.12,.06,Je,0,-.08,.04),Bn(.016,.22,on,0,.03,-.45),ge(.062,.014,.3,Fs,0,.075,-.15),ge(.04,.05,.16,on,0,0,.22)),e.position.set(0,.03,-.57)),i==="rifle"&&(t.add(ge(.07,.11,.55,Je,0,.02,-.2),ge(.06,.09,.3,on,0,0,-.6),Bn(.018,.34,Je,0,.03,-.9),ge(.045,.2,.08,on,0,-.15,-.12),ge(.05,.14,.07,Je,0,-.1,.06),ge(.07,.1,.3,on,0,-.01,.38),ge(.05,.05,.14,Je,0,.1,-.22),ge(.072,.014,.4,to,0,.078,-.2),ge(.062,.012,.28,Fs,0,0,-.6)),e.position.set(0,.03,-1.08)),i==="shotgun"&&(t.add(ge(.07,.1,.4,on,0,.02,-.1),Bn(.026,.8,Je,0,.04,-.7),Bn(.022,.55,on,0,-.02,-.55),ge(.06,.07,.24,Fs,0,-.02,-.5),ge(.05,.14,.07,Je,0,-.1,.06),ge(.07,.11,.34,Je,0,-.01,.34)),e.position.set(0,.04,-1.1)),i==="sniper"&&(t.add(ge(.065,.1,.6,Je,0,.02,-.15),Bn(.016,.8,on,0,.03,-.95),Bn(.036,.36,Je,0,.12,-.2),Bn(.045,.06,to,0,.12,-.4),ge(.05,.16,.06,Je,0,-.12,.04),ge(.06,.1,.4,on,0,-.01,.42),ge(.05,.14,.05,on,0,-.12,-.3),ge(.1,.01,.1,Fs,0,0,-1.3)),e.position.set(0,.03,-1.4)),t.add(e),t}const xl={outfit:[0,300,300,350,400,0,0],helmet:[0,200,150,250],back:[0,150,300,0],gloves:[0,80,80,80],boots:[0,80,80,80],accent:[0,60,60,60,60]};function vm(){return new Promise(i=>{const t=le;let e="training",n=!0,s=2;const r=new So;r.fog=new or(1714256,24,330);const a=new ze(36,innerWidth/innerHeight,.1,2500),o=()=>{a.aspect=innerWidth/innerHeight,a.updateProjectionMatrix()};o(),addEventListener("resize",o),r.add(uc("#050b22","#27427e","#e8905a")),r.add(new Co(11060479,4864554,1.5));const l=new rc(16763024,2.1);l.position.set(-4,6,9),l.castShadow=xn().shadow>0,l.shadow.mapSize.set(xn().mapSize||512,xn().mapSize||512);const c=l.shadow.camera;c.left=-6,c.right=6,c.top=7,c.bottom=-3,c.far=30,l.shadow.bias=-5e-4,r.add(l);const h=new Bs(2286847,60,16);h.position.set(3.2,2.2,3),r.add(h);const d=new Bs(16756782,40,14);d.position.set(-3.2,2,-2.5),r.add(d);const p=new W0(16777215,140,16,.55,.6);p.position.set(0,7,2.5),p.target.position.set(0,.9,0),p.castShadow=!1,r.add(p,p.target);const m=Xe("hexfloor",3,3),g=Xe("metal",1,1),v=new Rt(new ae(2.6,2.9,.4,48),new Xt({map:m,metalness:.6,roughness:.4,color:11189213}));v.position.y=-.2,v.receiveShadow=!0,r.add(v);const u=new Rt(new gn(2.45,.04,8,72),new de({color:2286847}));u.rotation.x=Math.PI/2,u.position.y=.01,r.add(u);const f=new Rt(new gn(1.5,.025,8,60),new de({color:16756782}));f.rotation.x=Math.PI/2,f.position.y=.012,r.add(f);const y=new Rt(new at(18,.5,14),new Xt({map:Xe("metal",8,6),metalness:.5,roughness:.55,color:9082538}));y.position.set(0,-.65,-1),y.receiveShadow=!0,r.add(y);const _=new Xt({map:g,metalness:.7,roughness:.4,color:8030884});for(const N of[-6.5,6.5])for(const tt of[-5.2,3.2]){const J=new Rt(new at(.5,7,.5),_);J.position.set(N,3.2,tt),J.castShadow=!0,r.add(J);const ut=new Rt(new at(.06,6.4,.06),new de({color:tt<0?2286847:16756782}));ut.position.set(N+(N>0?-.28:.28),3.2,tt),r.add(ut)}for(const N of[-5.2,3.2]){const tt=new Rt(new at(14,.4,.5),_);tt.position.set(0,6.8,N),r.add(tt)}for(const N of[-6.5,6.5]){const tt=new Rt(new at(.5,.4,8.7),_);tt.position.set(N,6.8,-1),r.add(tt)}for(let N=-3;N<=3;N++){const tt=new Rt(new at(.15,.2,8.7),_);tt.position.set(N*2,6.95,-1),r.add(tt)}for(let N=-8;N<=8;N++){const tt=new Rt(new ae(.04,.04,1,8),_);tt.position.set(N*1.05,.2,-6.6),r.add(tt)}const R=new Rt(new at(17.6,.06,.08),new de({color:2286847}));R.position.set(0,.7,-6.6),r.add(R);function C(N,tt,J,ut){const gt=new ee,X=new Rt(new at(1.8,.9,.7),_);X.position.y=.45,X.castShadow=!0,gt.add(X);const wt=new Rt(new Pn(1.5,.7),new de({map:b(ut),side:fn}));return wt.position.set(0,1.35,.1),wt.rotation.x=-.15,gt.add(wt),gt.position.set(N,0,tt),gt.rotation.y=J,r.add(gt),wt}const w=[C(-5,-3.2,.5,2286847),C(5,-3.2,-.5,16756782),C(-5.6,.2,1.2,2286847)];function b(N){const tt=document.createElement("canvas");tt.width=256,tt.height=120;const J=tt.getContext("2d");J.fillStyle="#04101e",J.fillRect(0,0,256,120),J.strokeStyle="#"+N.toString(16).padStart(6,"0"),J.lineWidth=2,J.strokeRect(3,3,250,114);for(let gt=0;gt<9;gt++)J.fillStyle=J.strokeStyle,J.globalAlpha=.6,J.fillRect(12,14+gt*11,20+gt*53%150,5);J.globalAlpha=1,J.beginPath();for(let gt=0;gt<12;gt++)J.lineTo(150+gt*8,80-Math.sin(gt*1.3)*30);J.stroke();const ut=new Eo(tt);return ut.colorSpace=Ee,ut}const B=Xe("crate",1,1);for(const[N,tt,J]of[[4.6,-.6,.9],[5.3,.4,.7],[-5.2,-1.6,.8]]){const ut=new Rt(new at(J,J,J),new Xt({map:B,roughness:.8}));ut.position.set(N,J/2,tt),ut.rotation.y=N,ut.castShadow=!0,r.add(ut)}const x=new ee;x.position.set(-4.2,1.3,.8),r.add(x);const T=new Rt(new ae(.5,.6,.9,20),_);T.position.set(-4.2,.45,.8),r.add(T);const H=new Rt(new Ao(.42,2),new de({color:2286847,wireframe:!0,transparent:!0,opacity:.6}));x.add(H);const $=new Rt(new gn(.55,.01,6,40),new de({color:16756782}));$.rotation.x=1.2,x.add($);const ot=new Pn(420,420,150,150);ot.rotateX(-Math.PI/2);const U=ot.attributes.position,G=new Float32Array(U.count*3);for(let N=0;N<U.count;N++){const tt=U.getX(N),J=U.getZ(N),ut=Math.hypot(tt,J)/190,gt=No(tt*.018+5,J*.018+5,5);let X=(1-ut*ut)*34*(.35+gt)-6+gt*8;ut>1&&(X=-6),U.setY(N,X);const wt=new ne;X<.8?wt.set(14205064):X<14?wt.set(4160064).lerp(new ne(2906672),gt):X<26?wt.set(8024940):wt.set(15397112),G[N*3]=wt.r,G[N*3+1]=wt.g,G[N*3+2]=wt.b}ot.setAttribute("color",new tn(G,3)),ot.computeVertexNormals();const j=new Rt(ot,new Xt({vertexColors:!0,roughness:.95,flatShading:!0}));j.position.set(40,-4,-300),r.add(j);const nt=new Rt(new Pn(1600,1600),new Xt({map:Xe("water",90,90),color:6994136,roughness:.25,metalness:.4,transparent:!0,opacity:.94}));nt.rotation.x=-Math.PI/2,nt.position.y=-5.4,r.add(nt);const Z=new ee;Z.position.set(40,60,-300),r.add(Z);for(let N=0;N<9;N++){const tt=new Rt(new gn(30+N*9,3+N*.5,8,60),new de({color:N%2?2286847:2779848,transparent:!0,opacity:.12}));tt.rotation.x=Math.PI/2,tt.position.y=N*8-30,tt.scale.set(1,1,.6),Z.add(tt)}const Q=new Bs(6741503,0,400);Q.position.set(40,80,-280),r.add(Q);const rt=160,dt=new $e,St=new Float32Array(rt*3);for(let N=0;N<rt;N++)St[N*3]=(Math.random()-.5)*14,St[N*3+1]=Math.random()*6,St[N*3+2]=(Math.random()-.5)*10-1;dt.setAttribute("position",new tn(St,3));const P=new b0(dt,new tc({color:16769200,size:.03,transparent:!0,opacity:.6}));r.add(P);const O=new Oo(t.loadout);r.add(O.root);let K=.25,it=.25,lt=!1,bt=0,vt=0,Tt="idle";function Ht(N){s=N,O.setWeapon(dr(tr[N]))}Ht(2);const z=He('<div class="scr" id="lobby"></div>');ls().appendChild(z);function xe(){return Math.round(t.xp/Qs(t.level)*100)}const Ot=[["training","Training","Practice range - available now",!0],["solo","Solo","Needs online servers",!1],["duo","Duo","Needs online servers",!1],["squad","Squad","Needs online servers",!1],["ranked","Ranked","Needs online servers",!1]];function zt(){const N=ks.map(J=>({...J,v:Math.min(J.goal,t.missions[J.id]||0)})),tt=N.filter(J=>J.v>=J.goal&&!t.claimedMissions.includes(J.id)).length;z.innerHTML=`<div class="top"><div class="pf" id="bProf">${$0(t.avatar,t.name)}<div><div class="pn">${t.name}</div><div class="pid">${t.id}</div></div></div>
      <div class="xpw"><div style="font-size:12px;letter-spacing:.12em"><span style="color:#ffb02e">LV ${t.level}</span> <span style="color:#8fb0d8">${t.xp}/${Qs(t.level)} XP</span></div><div class="xpb"><i style="width:${xe()}%"></i></div></div><div class="sp"></div>
      <div class="chip">${Ki.coin} ${t.credits}</div><button class="ibtn" id="bNote">${Ki.bell}${tt||!t.claimedDay||t.claimedDay!==Xn()?'<span class="dot"></span>':""}</button><button class="ibtn" id="bSet">${Ki.set}</button></div>
      <div class="left">${[["char","Character"],["inv","Inventory"],["col","Collection"],["mis","Missions"],["evt","Events"],["fr","Friends"]].map(([J,ut])=>`<button class="nb" data-k="${J}">${Ki[J]}<span class="t">${ut}</span></button>`).join("")}</div>
      <div class="right">${Ot.map(J=>`<button class="md ${J[0]===e?"sel":""}" data-m="${J[0]}">${J[1]}<small>${J[2]}</small></button>`).join("")}<button class="md" data-m="mm">Matchmaking<small>Server status</small></button></div>
      <div class="hint">DRAG TO ROTATE ${O.weapon,""}</div>
      <button class="btn am play hd" id="bPlay">Play</button>
      <div class="bottom"><div class="panel bc"><b>SEASON 1: VORTEX DAWN</b><br>Level ${t.level}<div class="pr"><i style="width:${xe()}%"></i></div></div>
      <div class="panel bc" id="bDaily" style="cursor:pointer"><b>DAILY MISSIONS</b><br>${N.map(J=>`${J.v>=J.goal?"Done":J.v+"/"+J.goal} ${J.title}`).slice(0,2).join("<br>")}</div>
      <div class="panel bc"><b>EVENT</b><br>No live event yet.<br>Online events need the server.</div>
      <div class="panel bc" id="bRew" style="cursor:pointer"><b>REWARDS</b><br>${t.claimedDay===Xn()?"Daily reward claimed":"Daily reward ready: tap to claim"}<br>${tt?tt+" mission reward(s) ready":""}</div></div>`,z.querySelectorAll(".nb").forEach(J=>J.addEventListener("click",()=>{kt.click(),S(J.dataset.k)})),z.querySelectorAll(".md").forEach(J=>J.addEventListener("click",()=>{kt.click();const ut=J.dataset.m;if(ut==="mm")return S("mm");e=ut,Ot.find(gt=>gt[0]===ut)[3]||S("server"),zt()})),Gt("bPlay").addEventListener("click",()=>{kt.confirm(),e==="training"?Et():S("server")}),Gt("bSet").addEventListener("click",()=>{kt.click(),S("set")}),Gt("bNote").addEventListener("click",()=>{kt.click(),S("note")}),Gt("bProf").addEventListener("click",()=>{kt.click(),S("prof")}),Gt("bDaily").addEventListener("click",()=>{kt.click(),S("mis")}),Gt("bRew").addEventListener("click",()=>{kt.click(),Ct()}),z.querySelectorAll("button").forEach(J=>J.addEventListener("mouseenter",()=>kt.hover()))}function Ct(){const N=am();N?(kt.confirm(),ii("+"+N+" credits: daily reward"),zt()):ii("Daily reward already claimed. Come back tomorrow.")}let qt=null;function Ut(){qt&&(qt.remove(),qt=null)}function S(N){Ut();const tt=M(N);qt=He(`<div class="modal on"><div class="mbox panel">${tt}<div style="margin-top:14px;text-align:right"><button class="btn gh" id="mcl">Close</button></div></div></div>`),z.appendChild(qt),Gt("mcl").addEventListener("click",()=>{kt.click(),Ut(),zt()}),qt.addEventListener("pointerdown",J=>{J.target===qt&&(Ut(),zt())}),ht(N)}function M(N){if(N==="server"||N==="mm")return'<h3 class="hd" style="color:#ffb02e">Online matches</h3><div style="font-weight:600;line-height:1.55">Solo, Duo, Squad and Ranked need the real multiplayer server, which is built in a later stage. It is not running yet, so matchmaking is not available and there are no online players to show. No fake players or counts are used.<br><br><b style="color:#22e4ff">Training</b> is fully playable now: a practice range with all five weapons, targets, loot and a minimap.</div><div class="row" style="margin-top:12px"><div>Server status<small>Not deployed</small></div><div style="color:#ffb02e">OFFLINE</div></div>';if(N==="set")return`<h3 class="hd">Settings</h3>
        <span class="lbl">GRAPHICS</span><div class="opts" id="gfxo">${["low","medium","high"].map(tt=>`<div class="op ${oe.gfx===tt?"sel":""}" data-g="${tt}">${tt.toUpperCase()}</div>`).join("")}</div>
        <span class="lbl">MASTER VOLUME</span><input type="range" id="vm" min="0" max="1" step="0.05" value="${oe.master}"><span class="lbl">MUSIC</span><input type="range" id="vmu" min="0" max="1" step="0.05" value="${oe.music}"><span class="lbl">EFFECTS</span><input type="range" id="vs" min="0" max="1" step="0.05" value="${oe.sfx}">
        <span class="lbl">MOUSE / CAMERA SENSITIVITY</span><input type="range" id="sm" min="0.3" max="2.5" step="0.1" value="${oe.mouse}"><span class="lbl">MOBILE CONTROL SENSITIVITY</span><input type="range" id="st" min="0.3" max="2.5" step="0.1" value="${oe.touch}">
        <span class="lbl">CONTROL LAYOUT</span><div class="opts" id="lay">${["right","left"].map(tt=>`<div class="op ${oe.layout===tt?"sel":""}" data-l="${tt}">${tt==="right"?"Right-handed":"Left-handed"}</div>`).join("")}</div>
        <span class="lbl">LANGUAGE</span><div class="opts"><div class="op sel">English</div></div><div class="note">More languages are planned.</div>
        <span class="lbl">ACCOUNT</span><div class="row"><div>${t.name}<small>${t.id} - ${t.guest?"Guest profile":"Local account"}</small></div><button class="btn gh" id="lo">Logout</button></div>
        <span class="lbl">PRIVACY</span><div class="note">Your profile and progress are stored only in this browser on this device. Nothing is sent to any server yet.</div><button class="btn gh" id="wipe" style="margin-top:8px">Delete all local data</button>`;if(N==="note")return`<h3 class="hd">Notifications</h3>${t.claimedDay!==Xn()?'<div class="row"><div>Daily reward is ready<small>Claim 150 credits from Rewards</small></div></div>':""}${ks.filter(tt=>(t.missions[tt.id]||0)>=tt.goal&&!t.claimedMissions.includes(tt.id)).map(tt=>`<div class="row"><div>Mission complete: ${tt.title}<small>Open Missions to claim ${tt.reward} credits</small></div></div>`).join("")}<div class="row"><div>Welcome to Free Strike<small>Training mode is open. Online modes arrive with the server stage.</small></div></div>`;if(N==="prof"){const tt=t.shots?Math.round(t.hits/t.shots*100):0;return`<h3 class="hd">${t.name}</h3><div class="row"><div>Player ID</div><div>${t.id}</div></div><div class="row"><div>Level</div><div>${t.level}</div></div><div class="row"><div>Targets destroyed</div><div>${t.kills}</div></div><div class="row"><div>Headshots</div><div>${t.headshots}</div></div><div class="row"><div>Accuracy</div><div>${tt}%</div></div><div class="row"><div>Training sessions</div><div>${t.matches}</div></div><div class="row"><div>Wins (online)</div><div>${t.wins}</div></div><span class="lbl">HISTORY</span>${t.history.length?t.history.slice(-6).reverse().map(J=>`<div class="row"><div>${J.mode}<small>${new Date(J.t).toLocaleString()}</small></div><div>${J.kills} kills</div></div>`).join(""):'<div class="note">No sessions yet.</div>'}`}return N==="inv"?`<h3 class="hd">Inventory</h3><div class="note" style="margin:0 0 8px">Pick your display weapon. In Training you can pick up every weapon from the lockers.</div>${tr.map((tt,J)=>{const ut=Ti[tt];return`<div class="row"><div>${ut.name}<small>${ut.cat} - ${ut.blurb}</small><small>DMG ${ut.dmg}${ut.pellets>1?"x"+ut.pellets:""} - RATE ${ut.rate}/s - MAG ${ut.mag} - RELOAD ${ut.reload}s - RANGE ${ut.range}m</small></div><button class="btn ${J===s?"am":"gh"}" data-w="${J}">${J===s?"Equipped":"Show"}</button></div>`}).join("")}`:N==="char"||N==="col"?k():N==="mis"?`<h3 class="hd">Missions</h3><span class="lbl">DAILY (resets every day)</span>${ks.map(tt=>{const J=Math.min(tt.goal,t.missions[tt.id]||0),ut=J>=tt.goal,gt=t.claimedMissions.includes(tt.id);return`<div class="row"><div>${tt.title}<small>${J}/${tt.goal} - reward ${tt.reward} credits + 40 XP</small></div><button class="btn ${ut&&!gt?"am":"gh"}" data-c="${tt.id}" ${ut&&!gt?"":"disabled"}>${gt?"Claimed":ut?"Claim":"In progress"}</button></div>`}).join("")}<span class="lbl">WEEKLY</span><div class="note">Weekly challenges will be added with online progression.</div>`:N==="evt"?'<h3 class="hd">Events</h3><div style="font-weight:600;line-height:1.55">There are no live events right now. Events will appear here once the online server and live operations are running.</div>':N==="fr"?`<h3 class="hd">Friends</h3><div class="row"><div>Your player ID<small>Share it with friends later</small></div><div style="color:#22e4ff">${t.id}</div></div><div style="font-weight:600;line-height:1.55;margin-top:10px">Friend search, requests, online status and squad invites need the multiplayer server, which is built in a later stage. They are not available yet and no fake friends are shown.</div>`:""}function k(){const N=t.loadout,tt=(J,ut,gt,X=!1)=>`<span class="lbl">${J}</span><div class="opts">${gt.map((wt,Vt)=>{const ce=t.unlocked.includes(ut+Vt),Yt=xl[ut][Vt];return X?`<div class="sw ${N[ut]===Vt?"sel":""}" data-s="${ut}:${Vt}" style="background:#${wt.toString(16).padStart(6,"0")}${ce?"":";opacity:.45"}" title="${ce?"":Yt+" credits"}"></div>`:`<div class="op ${N[ut]===Vt?"sel":""}" data-s="${ut}:${Vt}">${wt}${ce?"":" - "+Yt}</div>`}).join("")}</div>`;return`<h3 class="hd">Character</h3><div class="note" style="margin:0 0 4px">Cosmetics only. They never change damage, speed or health. Locked items show their credit price: tap to buy.</div>${tt("OUTFIT","outfit",Vs.map(J=>J.name))}${tt("HELMET / HEAD","helmet",mm)}${tt("BACK ITEM","back",gm)}${tt("GLOVES","gloves",mc,!0)}${tt("BOOTS","boots",gc,!0)}${tt("ACCENT LIGHTS","accent",Ji,!0)}`}function ht(N){const tt=qt;tt.querySelectorAll("[data-s]").forEach(X=>X.addEventListener("click",()=>{const[wt,Vt]=X.dataset.s.split(":"),ce=+Vt,Yt=wt+ce;if(!t.unlocked.includes(Yt)){const mt=xl[wt][ce];if(t.credits<mt)return kt.deny(),ii("Not enough credits ("+mt+" needed)");t.credits-=mt,t.unlocked.push(Yt),kt.confirm(),ii("Unlocked!")}t.loadout[wt]=ce,ki(),O.setLoadout(t.loadout),kt.click(),Tt="victory",setTimeout(()=>Tt="idle",900),Ut(),S(N)})),tt.querySelectorAll("[data-w]").forEach(X=>X.addEventListener("click",()=>{Ht(+X.dataset.w),kt.click(),Ut(),S(N)})),tt.querySelectorAll("[data-c]").forEach(X=>X.addEventListener("click",()=>{const wt=om(X.dataset.c);wt&&(kt.confirm(),ii("+"+wt+" credits")),Ut(),S(N)})),tt.querySelectorAll("#gfxo .op").forEach(X=>X.addEventListener("click",()=>{oe.gfx=X.dataset.g,si(),fo(),Ut(),S(N),kt.click()})),tt.querySelectorAll("#lay .op").forEach(X=>X.addEventListener("click",()=>{oe.layout=X.dataset.l,si(),Ut(),S(N)}));const J=(X,wt)=>{const Vt=document.getElementById(X);Vt&&Vt.addEventListener("input",()=>{wt(+Vt.value),si()})};J("vm",X=>{oe.master=X,kt.setVol("master",X)}),J("vmu",X=>{oe.music=X,kt.setVol("music",X)}),J("vs",X=>{oe.sfx=X,kt.setVol("sfx",X),kt.click()}),J("sm",X=>oe.mouse=X),J("st",X=>oe.touch=X);const ut=document.getElementById("lo");ut&&ut.addEventListener("click",()=>{nm(),location.reload()});const gt=document.getElementById("wipe");gt&&gt.addEventListener("click",()=>{confirm("Delete all Free Strike data on this device?")&&(["fs_profiles_v1","fs_current_v1","fs_settings_v1"].forEach(X=>localStorage.removeItem(X)),location.reload())})}const ct=N=>{N.target.closest(".top,.left,.right,.bottom,.play,.modal")||(lt=!0,bt=N.clientX,vt=0)},ft=N=>{lt&&(it+=(N.clientX-bt)*.012,bt=N.clientX)},Nt=()=>lt=!1;addEventListener("pointerdown",ct),addEventListener("pointermove",ft),addEventListener("pointerup",Nt);function Et(){n=!1,removeEventListener("pointerdown",ct),removeEventListener("pointermove",ft),removeEventListener("pointerup",Nt),removeEventListener("resize",o),rs(z,500).then(()=>{z.remove(),r.traverse(N=>{const tt=N;tt.geometry&&tt.geometry.dispose()}),i("training")})}zt(),cr(z),kt.playMusic("lobby");const At=new oc;let Ft=0;function $t(){if(!n)return;requestAnimationFrame($t);const N=Math.min(.05,At.getDelta()),tt=At.elapsedTime;vt+=N,!lt&&vt>6&&(it+=Math.sin(tt*.3)*.0015),K+=(it-K)*Math.min(1,N*8),O.root.rotation.y=K,O.update(N,Tt),u.rotation.z+=N*.3,f.rotation.z-=N*.5,x.rotation.y+=N*.6,$.rotation.z+=N,Z.rotation.y+=N*.05,Z.children.forEach((X,wt)=>X.rotation.z=tt*(.1+wt*.02)),Ft-=N,Math.random()<.004&&(Ft=.25),Q.intensity=Ft>0?8e3*Ft:0;const J=P.geometry.attributes.position;for(let X=0;X<rt;X++){let wt=J.getY(X)+N*.05;wt>6&&(wt=0),J.setY(X,wt),J.setX(X,J.getX(X)+Math.sin(tt+X)*N*.02)}J.needsUpdate=!0,nt.material.map.offset.x=tt*.004,w.forEach((X,wt)=>X.scale.setScalar(1+Math.sin(tt*2+wt)*.01));const ut=innerWidth/innerHeight,gt=ut<1?7.4:5.6;a.position.set(Math.sin(tt*.2)*.3,1.35+Math.sin(tt*.25)*.03,gt),a.lookAt(0,1.05,0),vn.render(r,a)}$t(),window.__fsLobby={ch:O,equip:Ht,openPanel:S,scene:r,cam:a}})}const Ve=95,_m=(i,t)=>{const e=Math.hypot(i+58,t-12);return Math.max(0,1-e/30)**1.4*9},Ge=(i,t)=>_m(i,t)+(No(i*.04,t*.04,3)-.5)*1.3*Math.min(1,Math.hypot(i,t)/18);let po=null;function vc(){po||(po=xm())}function Be(i,t,e,n=16777215,s=.85,r=0){return new Xt({map:Xe(i,t,e),color:n,roughness:s,metalness:r})}function xm(){const i=new So;i.fog=new or(10129318,60,xn().far*1.4),i.add(uc("#101f4a","#5a74b0","#f0a468")),i.add(new Co(12111103,5917240,1.35));const t=new rc(16767144,2.6);t.position.set(-60,70,40),t.castShadow=xn().shadow>0,t.shadow.mapSize.set(xn().mapSize||512,xn().mapSize||512);const e=t.shadow.camera;e.left=-42,e.right=42,e.top=42,e.bottom=-42,e.near=10,e.far=220,t.shadow.bias=-4e-4,i.add(t,t.target);const n=[],s=[],r=[],a=new ee;i.add(a);const o=new Pn(Ve*2,Ve*2,120,120);o.rotateX(-Math.PI/2);const l=o.attributes.position,c=new Float32Array(l.count*3);for(let P=0;P<l.count;P++){const O=l.getX(P),K=l.getZ(P),it=Ge(O,K);l.setY(P,it);const lt=No(O*.09,K*.09,2),bt=new ne(it>6?9077880:it>3?6982218:5012798).multiplyScalar(.75+lt*.5);c[P*3]=bt.r,c[P*3+1]=bt.g,c[P*3+2]=bt.b}o.setAttribute("color",new tn(c,3)),o.computeVertexNormals();const h=new Xt({map:Xe("grass",60,60),vertexColors:!0,roughness:1}),d=new Rt(o,h);d.receiveShadow=!0,i.add(d);const p=new Rt(new Pn(900,900),new Xt({map:Xe("water",100,100),color:5941448,roughness:.3,metalness:.3}));p.rotation.x=-Math.PI/2,p.position.y=-3,i.add(p);for(let P=0;P<70;P++){const O=P/70*6.283,K=Ve+3+Math.random()*4,it=5+Math.random()*8,lt=new Rt(new Zs(it,0),Be("rock",2,2,10130576));lt.position.set(Math.cos(O)*K,it*.35-1,Math.sin(O)*K),lt.rotation.set(Math.random()*3,Math.random()*3,0),lt.castShadow=!0,i.add(lt)}const m=(P,O,K,it,lt,bt)=>{const vt=new Rt(new Pn(K,it),new Xt({map:Xe(lt,K/bt,it/bt),roughness:.9,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));vt.rotation.x=-Math.PI/2,vt.position.set(P,Ge(P,O)+.03,O),vt.receiveShadow=!0,i.add(vt)};m(0,0,24,24,"concrete",6),m(0,-36,34,44,"concrete",6),m(55,0,44,52,"asphalt",6),m(0,22,6,40,"asphalt",6),m(28,0,40,6,"asphalt",6);const g=(P,O=!0,K=!0)=>{if(P.castShadow=K,P.receiveShadow=!0,i.add(P),O){P.updateMatrixWorld();const it=new Fi().setFromObject(P);n.push({x0:it.min.x,x1:it.max.x,z0:it.min.z,z1:it.max.z,y0:it.min.y,y1:it.max.y})}return P},v=(P,O,K,it,lt,bt,vt,Tt=0,Ht=!0)=>{const z=new Rt(new at(it,lt,bt),vt);return z.position.set(P,O+lt/2,K),z.rotation.y=Tt,g(z,Ht)},u=Be("concrete",1,1);for(const[P,O]of[[-7,-4],[7,-4],[-8,6],[8,7]])v(P,0,O,3,1,.6,u,.2*P);for(const[P,O,K]of[[-4,8,2286847],[4,8,16756782]]){v(P,0,O,.5,2.8,.5,Be("metal",1,1),0);const it=new Rt(new at(.5,.15,.5),new de({color:K}));it.position.set(P,2.9,O),i.add(it)}const f=-62;v(0,0,-24,34,1.1,.8,u);for(const P of[-12,-4,4,12])v(P,0,-22,.4,2.2,3.2,u);v(0,0,f-20,60,9,1.4,Be("concrete",8,2,6975616));for(const P of[-12,-4,4,12])for(const[O,K]of[[-14,"pop"],[-26,"dummy"],[-38,"pop"],[-52,"dummy"]])dt(K,P+(Math.random()-.5)*1.2,-24+O,0);const y=(P,O)=>{dt("rail",O,P,0)};y(-30,-8),y(-44,8),Be("container",1,1);const _=Be("metal",4,3,9082536),R=[12083230,2779816,3836490,11022378,13148202],C=(P,O,K,it=0,lt=0)=>{const bt=new Xt({map:Xe("container",2,1),color:R[lt%5],roughness:.7,metalness:.2}),vt=new Rt(new at(6.1,2.6,2.4),bt);vt.position.set(P,it*2.6+1.3,O),vt.rotation.y=K,g(vt)};[[38,-14,0,0,0],[38,-14,0,1,1],[46,-18,1.57,0,2],[60,-16,0,0,3],[66,8,1.57,0,4],[66,8,1.57,1,0],[42,20,.3,0,1],[74,-4,0,0,2]].forEach(P=>C(P[0],P[1],P[2],P[3],P[4]));const w=54,b=24,B=22,x=14,T=6,H=(P,O,K,it)=>v(P,0,O,K,T,it,_);H(w,b-x/2,B,.5),H(w-B/2,b,.5,x),H(w+B/2,b,.5,x),H(w-7,b+x/2,8,.5),H(w+7,b+x/2,8,.5),v(w,4.2,b+x/2,6,1.8,.5,_),v(w,T,b,B+1,.4,x+1,Be("metal",6,4,5924472));for(const[P,O]of[[-6,0],[4,-2],[8,2]])v(w+P,0,b+O,2,1.4,2,Be("crate",1,1));const $=-58,ot=12,U=Ge($,ot)+.2;for(const[P,O]of[[-2.5,-2.5],[2.5,-2.5],[-2.5,2.5],[2.5,2.5]])v($+P,U,ot+O,.4,7,.4,Be("metal",1,3));v($,U+7,ot,6.5,.3,6.5,Be("metal",2,2));for(const[P,O,K,it]of[[0,-3.1,6.5,.2],[0,3.1,6.5,.2],[-3.1,0,.2,6.5]])v($+P,U+7.3,ot+O,K,1,it,Be("metal",2,1,8029848));{const P=U+7.3;for(let O=0;O<40;O++){const K=$+3.5+O*.5,it=P-.42*(O+1),lt=Ge(K,ot);if(it<=lt+.45){v(K,lt-1,ot,.5,Math.max(.2,it-lt+1),1.8,Be("metal",1,1,6977162));break}v(K,lt-1,ot,.5,it-lt+1,1.8,Be("metal",1,1,6977162))}}const G=Be("crate",1,1,6965802),j=new Xt({map:Xe("grass",2,2),color:2910772,roughness:1});let nt=Math.floor(70*xn().props),Z=0;for(;nt>0&&Z++<600;){const P=(Math.random()*2-1)*(Ve-6),O=(Math.random()*2-1)*(Ve-6);if(Math.hypot(P,O)<20||P>25&&P<90&&Math.abs(O)<40||Math.abs(P)<40&&O<-20&&O>-88||Math.hypot(P+58,O-12)<12)continue;nt--;const K=new ee,it=3+Math.random()*3,lt=new Rt(new ae(.2,.3,it,7),G);lt.position.y=it/2,lt.castShadow=!0,K.add(lt);for(let bt=0;bt<3;bt++){const vt=new Rt(new ss(2.2-bt*.5,2.6,8),j);vt.position.y=it+bt*1.4-.6,vt.castShadow=!0,K.add(vt)}K.position.set(P,Ge(P,O),O),i.add(K),n.push({x0:P-.4,x1:P+.4,z0:O-.4,z1:O+.4,y0:0,y1:99})}for(let P=0;P<22*xn().props;P++){const O=(Math.random()*2-1)*(Ve-8),K=(Math.random()*2-1)*(Ve-8);if(Math.hypot(O,K)<18)continue;const it=.8+Math.random()*1.6,lt=new Rt(new Zs(it,0),Be("rock",1,1));lt.position.set(O,Ge(O,K)+it*.3,K),lt.castShadow=!0,i.add(lt),n.push({x0:O-it*.8,x1:O+it*.8,z0:K-it*.8,z1:K+it*.8,y0:0,y1:Ge(O,K)+it*1.1})}for(const[P,O]of[[8,14],[10,15],[-12,20],[36,-4],[34,2]]){const K=new Rt(new ae(.5,.5,1.1,14),new Xt({color:11024938,roughness:.5,metalness:.5}));K.position.set(P,Ge(P,O)+.55,O),g(K)}const Q=P=>{const O=new ee,K=new Rt(new ae(.5,.6,.15,16),new Xt({color:1713208,metalness:.7,roughness:.4}));K.position.y=.08,O.add(K);const it=new Rt(new gn(.5,.03,6,24),new de({color:P}));return it.rotation.x=Math.PI/2,it.position.y=.17,O.add(it),O},rt=(P,O,K,it)=>{const bt=Q(P==="weapon"?16756782:P==="ammo"?16769594:P==="health"?3866490:4889343),vt=new ee;if(vt.name="it",P==="weapon"){const Tt=dr(it);Tt.scale.setScalar(.9),Tt.position.y=0,vt.add(Tt),vt.position.y=.9}else if(P==="ammo"){const Tt=new Rt(new at(.5,.3,.3),new Xt({color:5917226,roughness:.7})),Ht=new Rt(new at(.52,.06,.32),new de({color:16769594}));Ht.position.y=.05,vt.add(Tt,Ht),vt.position.y=.7}else if(P==="health"){const Tt=new Rt(new at(.5,.36,.34),new Xt({color:15922682})),Ht=new Rt(new at(.34,.1,.36),new de({color:16726602})),z=new Rt(new at(.1,.34,.36),new de({color:16726602}));vt.add(Tt,Ht,z),vt.position.y=.75}else{const Tt=new Rt(new at(.46,.5,.2),new Xt({color:2775720,metalness:.5,roughness:.4,emissive:666218}));vt.add(Tt),vt.position.y=.8}bt.add(vt),bt.position.set(O,Ge(O,K),K),i.add(bt),r.push({kind:P,w:it,g:bt,x:O,z:K,taken:0})};tr.forEach((P,O)=>{P!=="pistol"&&rt("weapon",-8+O*4.5,12,P)}),rt("weapon",0,-18,"rifle"),rt("weapon",46,10,"shotgun"),rt("weapon",$+3,ot+3,"sniper"),rt("weapon",54,24,"smg");for(const[P,O]of[[-3,4],[3,4],[30,6],[-40,14],[-10,-26],[10,-26],[50,22],[58,28]])rt("ammo",P,O);for(const[P,O]of[[-6,-2],[32,-8],[-52,8],[56,22],[0,-30]])rt("health",P,O);for(const[P,O]of[[6,-2],[35,8],[-56,16],[50,26],[0,-34]])rt("armor",P,O);for(const[P,O]of[[20,-26],[-26,-10],[70,24]])dt("turret",P,O,0);function dt(P,O,K,it){const lt=new ee,bt=Ge(O,K);lt.position.set(O,bt,K);const vt=new Xt({color:14169130,roughness:.6}),Tt=new Xt({color:15921906,roughness:.6}),Ht=new Xt({color:2765120,metalness:.5,roughness:.5});let z=60,xe=new D(0,1.62,0),Ot=.38,zt=.2,Ct=10;if(P==="dummy"){const qt=new Rt(new Ae(.28,.7,6,12),vt);qt.position.y=1;const Ut=new Rt(new re(.2,14,10),Tt);Ut.position.y=1.62;const S=new Rt(new ae(.04,.04,.6,6),Ht);S.position.y=.3;const M=new Rt(new ae(.4,.45,.1,14),Ht);M.position.y=.05,[qt,Ut,S,M].forEach(ht=>{ht.castShadow=!0,lt.add(ht)});const k=new Rt(new gn(.22,.03,6,16),new de({color:16777215}));k.position.set(0,1.05,.28),lt.add(k)}if(P==="pop"||P==="rail"){z=40,xe.set(0,1.45,0),Ot=.45,zt=.16;const qt=new Rt(new at(.9,1.5,.08),Tt);qt.position.y=.95,qt.castShadow=!0,lt.add(qt);for(let M=0;M<4;M++){const k=new Rt(new js(.4-M*.1,20),M%2?Tt:vt);k.position.set(0,1,.045+M*.002),lt.add(k)}const Ut=new Rt(new js(.1,14),new de({color:16756782}));Ut.position.set(0,1.45,.06),lt.add(Ut);const S=new Rt(new ae(.05,.05,.4,6),Ht);S.position.y=.2,lt.add(S),Ct=P==="rail"?20:10}if(P==="turret"){z=150,xe.set(0,1.5,0),Ot=.6,zt=.25,Ct=40;const qt=new Rt(new ae(.5,.7,.9,10),Ht);qt.position.y=.45;const Ut=new Rt(new re(.42,16,12),new Xt({color:4872304,metalness:.7,roughness:.3}));Ut.position.y=1.25;const S=new Rt(new ae(.07,.07,.9,8),Ht);S.rotation.x=Math.PI/2,S.position.set(0,1.25,.6);const M=new Rt(new re(.1,10,8),new de({color:16726602}));M.position.set(0,1.35,.38),[qt,Ut,S,M].forEach(k=>{k.castShadow=!0,lt.add(k)}),lt.userData.pivot=Ut}i.add(lt),s.push({kind:P,g:lt,hp:z,max:z,head:xe,r:Ot,hr:zt,alive:!0,respawn:0,base:lt.position.clone(),ph:Math.random()*6,down:0,pts:Ct,nextShot:2+Math.random()*2,lane:it})}return{scene:i,boxes:n,tg:s,picks:r,sun:t,dyn:a,zones:[{n:"Spawn Plaza",x:0,z:0,r:16},{n:"Firing Range",x:0,z:-45,r:26},{n:"Warehouse Yard",x:55,z:10,r:30},{n:"Sniper Hill",x:-58,z:12,r:20}]}}function _c(){return new Promise(i=>{vc();const t=po,e=le,n=t.scene;t.tg.forEach(A=>{A.alive=!0,A.hp=A.max,A.g.visible=!0,A.g.position.copy(A.base),A.down=0}),t.picks.forEach(A=>{A.taken=0,A.g.visible=!0});const s=new ze(62,innerWidth/innerHeight,.08,2500),r=()=>{s.aspect=innerWidth/innerHeight,s.updateProjectionMatrix()};addEventListener("resize",r),n.add(s);const a=new Oo(e.loadout);n.add(a.root);const o={pos:new D(0,Ge(0,6),6),vel:new D,yaw:0,pitch:.12,face:Math.PI,grounded:!0,crouch:!1,hp:100,armor:0,kills:0,heads:0,shots:0,hits:0,t:0,xp:0,aim:!1,fire:!1,sprint:!1,slot:2,recoilKick:0,spread:0,reloadT:0,reloadN:0,swapT:0,fireCd:0,step:0,hurt:0,dead:0,loot:0,visited:new Set,landT:0,shootAnim:0,paused:!1,over:!1},l=[{id:null,mag:0,res:0},{id:null,mag:0,res:0},{id:"pistol",mag:12,res:36},{id:"knife",mag:0,res:0}],c={},h=/Android|iPhone|iPad|Mobile/i.test(navigator.userAgent)||"ontouchstart"in window&&innerWidth<1100,d=He(`<div class="scr" id="hud" style="pointer-events:none">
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
      <div id="tcn" style="display:none"></div></div>`);ls().appendChild(d);const p=He(`<style>.xl{position:absolute;background:#fff;box-shadow:0 0 3px #000}.hb{height:12px;border-radius:7px;background:#0009;border:2px solid #ffffff44;overflow:hidden}.hb i{display:block;height:100%;width:100%;transition:width .15s}.sk{background:#0a1430cc;border:2px solid #ffffff33;border-radius:8px;padding:3px 9px;font-size:12px;min-width:34px;text-align:center}.sk.sel{border-color:#ffb02e;color:#ffb02e}
      .tb{position:absolute;pointer-events:auto;border-radius:50%;background:#0a143099;border:3px solid #ffffff55;display:flex;align-items:center;justify-content:center;font-family:Lilita;font-size:15px;color:#fff;touch-action:none}.tb:active{background:#22e4ff88}</style>`);document.head.appendChild(p),cr(d),kt.playMusic("none");const m=He(`<div class="modal"><div class="mbox panel"><h3 class="hd">Paused</h3><span class="lbl">MOUSE / CAMERA SENSITIVITY</span><input type="range" id="psm" min="0.3" max="2.5" step="0.1" value="${oe.mouse}"><span class="lbl">MOBILE CONTROL SENSITIVITY</span><input type="range" id="pst" min="0.3" max="2.5" step="0.1" value="${oe.touch}"><span class="lbl">MASTER VOLUME</span><input type="range" id="pvm" min="0" max="1" step="0.05" value="${oe.master}"><span class="lbl">EFFECTS</span><input type="range" id="pvs" min="0" max="1" step="0.05" value="${oe.sfx}"><div style="margin-top:14px;display:flex;gap:10px;justify-content:flex-end"><button class="btn gh" id="pEx">Exit to lobby</button><button class="btn am" id="pRe">Resume</button></div></div></div>`);d.appendChild(m),m.style.pointerEvents="auto",Gt("psm").oninput=A=>{oe.mouse=+A.target.value,si()},Gt("pst").oninput=A=>{oe.touch=+A.target.value,si()},Gt("pvm").oninput=A=>{oe.master=+A.target.value,kt.setVol("master",oe.master),si()},Gt("pvs").oninput=A=>{oe.sfx=+A.target.value,kt.setVol("sfx",oe.sfx),si()};const g=A=>{o.over||(o.paused=A,m.classList.toggle("on",A),A&&document.pointerLockElement&&document.exitPointerLock())};Gt("pRe").onclick=()=>{g(!1),b()},Gt("pEx").onclick=()=>Yt();const v=A=>{if(!o.over){if(c[A.code]=!0,A.code==="Escape"){g(!o.paused);return}o.paused||(A.code==="KeyR"&&Q(),A.code==="KeyE"&&dt(),A.code==="Digit1"&&nt(0),A.code==="Digit2"&&nt(1),A.code==="Digit3"&&nt(2),A.code==="Digit4"&&nt(3),A.code==="Space"&&rt(),(A.code==="KeyC"||A.code==="ControlLeft")&&(o.crouch=!o.crouch),A.code==="KeyM"&&kt.setVol("master",kt.vol.master>0?0:oe.master))}},u=A=>{c[A.code]=!1},f=A=>{o.paused||o.over||document.pointerLockElement===Gs&&B(A.movementX*.0022*oe.mouse,A.movementY*.0022*oe.mouse)},y=A=>{if(!(o.paused||o.over||h)){if(document.pointerLockElement!==Gs){b();return}A.button===0&&(o.fire=!0),A.button===2&&(o.aim=!0)}},_=A=>{A.button===0&&(o.fire=!1),A.button===2&&(o.aim=!1)},R=A=>{o.paused||o.over||nt((o.slot+(A.deltaY>0?1:3))%4)},C=A=>A.preventDefault(),w=()=>{!document.pointerLockElement&&!o.paused&&!o.over&&!h&&g(!0)};addEventListener("keydown",v),addEventListener("keyup",u),addEventListener("mousemove",f),addEventListener("mousedown",y),addEventListener("mouseup",_),addEventListener("wheel",R),addEventListener("contextmenu",C),document.addEventListener("pointerlockchange",w);function b(){if(!h)try{Gs.requestPointerLock()?.catch?.(()=>0)}catch{}}function B(A,L){o.yaw-=A,o.pitch=Math.max(-.9,Math.min(1.1,o.pitch+L))}let x={x:0,y:0,id:-1,ox:0,oy:0},T=-1,H=0,$=0;if(h){const A=oe.layout==="left",L=(st,Pt,It,Jt,he,pe)=>{const me=He(`<div class="tb" style="${A?"left":"right"}:${Pt}px;bottom:${It}px;width:${Jt}px;height:${Jt}px">${st}</div>`);return me.addEventListener("pointerdown",Me=>{Me.stopPropagation(),he()}),pe&&(me.addEventListener("pointerup",pe),me.addEventListener("pointercancel",pe),me.addEventListener("pointerleave",pe)),d.appendChild(me),me};L("FIRE",24,70,86,()=>o.fire=!0,()=>o.fire=!1),L("JUMP",120,40,62,()=>rt()),L("CROUCH",120,114,58,()=>o.crouch=!o.crouch),L("RELOAD",24,170,56,()=>Q()),L("USE",90,186,50,()=>dt()),L("AIM",30,236,52,()=>o.aim=!o.aim),L("SWAP",150,180,52,()=>nt(o.slot===2||o.slot+1>3?0:o.slot+1)),Gt("pbtn").style.display="flex",Gt("pbtn").onclick=()=>g(!0);const V=He(`<div style="position:absolute;left:${A?"auto":"0"};right:${A?"0":"auto"};bottom:0;width:46vw;height:56vh;pointer-events:auto;touch-action:none"></div>`),et=He('<div style="position:absolute;width:110px;height:110px;border-radius:50%;border:3px solid #ffffff55;background:#ffffff14;display:none"><i style="position:absolute;left:35px;top:35px;width:40px;height:40px;border-radius:50%;background:#22e4ffcc"></i></div>');d.appendChild(V),V.appendChild(et),V.addEventListener("pointerdown",st=>{x.id=st.pointerId;const Pt=V.getBoundingClientRect();x.ox=st.clientX,x.oy=st.clientY,et.style.display="block",et.style.left=st.clientX-Pt.left-55+"px",et.style.top=st.clientY-Pt.top-55+"px",V.setPointerCapture(st.pointerId)}),V.addEventListener("pointermove",st=>{if(st.pointerId!==x.id)return;let Pt=(st.clientX-x.ox)/50,It=(st.clientY-x.oy)/50;const Jt=Math.hypot(Pt,It);Jt>1&&(Pt/=Jt,It/=Jt),x.x=Pt,x.y=It,et.firstElementChild.style.transform=`translate(${Pt*30}px,${It*30}px)`,o.sprint=Jt>1.25});const pt=st=>{st.pointerId===x.id&&(x.id=-1,x.x=x.y=0,et.style.display="none",o.sprint=!1)};V.addEventListener("pointerup",pt),V.addEventListener("pointercancel",pt);const xt=He(`<div style="position:absolute;${A?"left":"right"}:0;top:0;width:55vw;height:70vh;pointer-events:auto;touch-action:none"></div>`);d.insertBefore(xt,d.firstChild),xt.addEventListener("pointerdown",st=>{T=st.pointerId,H=st.clientX,$=st.clientY,xt.setPointerCapture(st.pointerId)}),xt.addEventListener("pointermove",st=>{st.pointerId===T&&(B((st.clientX-H)*.0055*oe.touch,(st.clientY-$)*.0055*oe.touch),H=st.clientX,$=st.clientY)}),xt.addEventListener("pointerup",()=>T=-1)}else{const A=He('<div style="position:absolute;left:50%;bottom:12px;transform:translateX(-50%);font-size:11px;letter-spacing:.12em;color:#9fb4d4;text-shadow:0 1px 4px #000;white-space:nowrap">WASD MOVE  -  SHIFT SPRINT  -  C CROUCH  -  SPACE JUMP  -  LMB FIRE  -  RMB AIM  -  R RELOAD  -  E USE  -  1-4 WEAPONS  -  ESC PAUSE</div>');d.appendChild(A)}const ot=()=>l[o.slot];function U(){const A=ot();return A.id&&A.id!=="knife"?Ti[A.id]:null}function G(){const A=ot();a.setWeapon(A.id==="knife"?j():A.id?dr(A.id):null)}function j(){const A=new ee,L=new Rt(new at(.03,.04,.26),new Xt({color:13620962,metalness:.9,roughness:.2}));L.position.z=-.2;const V=new Rt(new at(.04,.05,.12),new Xt({color:1711656}));return A.add(L,V),A}function nt(A){if(A===o.slot||!l[A].id){l[A].id||Z("Slot "+(A+1)+" is empty");return}o.slot=A,o.reloadT=0,o.swapT=.35,G(),kt.reload(0),Vt()}function Z(A){const L=Gt("nf"),V=document.createElement("div");for(V.textContent=A,V.style.cssText="background:#0a1430cc;border-left:4px solid #22e4ff;padding:4px 10px;margin-bottom:4px;border-radius:6px",L.appendChild(V),setTimeout(()=>V.remove(),3500);L.children.length>5;)L.firstChild.remove()}function Q(){const A=ot(),L=U();!L||o.reloadT>0||A.mag>=L.mag||A.res<=0||(o.reloadT=L.reload,o.reloadN=0,kt.reload(0))}function rt(){o.grounded&&!o.dead&&(o.vel.y=6.4,o.grounded=!1,kt.jump())}function dt(){const A=St();A&&P(A)}function St(){let A=null,L=2.6;for(const V of t.picks){if(V.taken>0)continue;const et=Math.hypot(V.x-o.pos.x,V.z-o.pos.z);et<L&&(L=et,A=V)}return A}function P(A){if(A.kind==="weapon"){const L=A.w,V=Ti[L];let et=l.findIndex((pt,xt)=>xt<2&&pt.id===L);et>=0?(l[et].res+=V.mag*2,Z("Ammo: "+V.name)):(et=l[0].id?l[1].id?o.slot<2?o.slot:0:1:0,l[et]={id:L,mag:V.mag,res:V.mag*2},o.slot=et,G(),Z("Picked up "+V.name))}else if(A.kind==="ammo")l.forEach(L=>{L.id&&L.id!=="knife"&&(L.res+=Ti[L.id].mag)}),Z("Ammo restocked");else if(A.kind==="health"){if(o.hp>=100){Z("Health is full");return}o.hp=Math.min(100,o.hp+50),Z("+50 health")}else{if(o.armor>=100){Z("Armor is full");return}o.armor=Math.min(100,o.armor+50),Z("+50 armor")}A.taken=18,A.g.visible=!1,kt.pickup(),o.loot++,Ns("loot3"),Vt()}function O(A){if(o.dead||o.over)return;const L=Math.min(o.armor,A*.6);o.armor-=L,o.hp-=A-L,o.hurt=.5,Gt("dmg").style.opacity="1",setTimeout(()=>Gt("dmg").style.opacity="0",160),o.hp<=0&&(o.hp=0,o.dead=3,Gt("dead").style.display="flex",o.fire=!1),Vt()}new Y0;const K=new D;function it(A,L,V,et){let pt=0,xt=et;const st=[A.x,A.y,A.z],Pt=[L.x,L.y,L.z],It=[V.x0,V.y0,V.z0],Jt=[V.x1,V.y1,V.z1];for(let he=0;he<3;he++)if(Math.abs(Pt[he])<1e-8){if(st[he]<It[he]||st[he]>Jt[he])return 1/0}else{let pe=(It[he]-st[he])/Pt[he],me=(Jt[he]-st[he])/Pt[he];if(pe>me){const Me=pe;pe=me,me=Me}if(pt=Math.max(pt,pe),xt=Math.min(xt,me),pt>xt)return 1/0}return pt}function lt(A,L,V,et){const pt=K.copy(A).sub(V),xt=pt.dot(L),st=pt.dot(pt)-et*et,Pt=xt*xt-st;if(Pt<0)return 1/0;const It=-xt-Math.sqrt(Pt);return It>0?It:1/0}function bt(A,L,V,et=!1){let pt=V,xt="none",st=null,Pt=!1;for(const It of t.boxes){const Jt=it(A,L,It,pt);Jt<pt&&(pt=Jt,xt="world")}for(let It=.5;It<pt;It+=.5){const Jt=A.x+L.x*It,he=A.y+L.y*It,pe=A.z+L.z*It;if(he<Ge(Jt,pe)){pt=It,xt="world";break}}if(!et)for(const It of t.tg){if(!It.alive||It.down>0)continue;const Jt=It.g.position,he=new D(Jt.x,Jt.y+It.head.y,Jt.z),pe=new D(Jt.x,Jt.y+(It.kind==="turret"?1:(It.kind==="dummy",.95)),Jt.z),me=lt(A,L,he,It.hr);if(me<pt){pt=me,xt="tgt",st=It,Pt=!0;continue}for(let Me=0;Me<4;Me++){const yn=new D(pe.x,Jt.y+.45+Me*.38,pe.z),Un=lt(A,L,yn,It.r);Un<pt&&(pt=Un,xt="tgt",st=It,Pt=!1)}}return{t:pt,kind:xt,tgt:st,head:Pt}}const vt=[],Tt=[],Ht=new de({color:16771496,transparent:!0,opacity:.9}),z=new at(.04,.04,.04),xe=new de({color:16765040});function Ot(A,L,V=16771496,et=.012){const pt=L.clone().sub(A),xt=pt.length(),st=new Rt(new ae(et,et,xt,5),V===16771496?Ht:new de({color:V,transparent:!0,opacity:.9}));st.position.copy(A).addScaledVector(pt,.5),st.quaternion.setFromUnitVectors(new D(0,1,0),pt.normalize()),n.add(st),vt.push({m:st,l:.07})}function zt(A,L,V=16765040){for(let et=0;et<L;et++){const pt=new Rt(z,V===16765040?xe:new de({color:V}));pt.position.copy(A),n.add(pt),Tt.push({m:pt,v:new D((Math.random()-.5)*4,Math.random()*3,(Math.random()-.5)*4),l:.4})}}const Ct=new Bs(16762992,0,12);n.add(Ct);let qt=0;function Ut(A){const L=a.weapon?.getObjectByName("muzzle");return L?L.getWorldPosition(A):A.copy(o.pos).add(new D(0,1.4,0)),A}function S(A,L,V){const et=V?L*2:L;A.hp-=et,o.hits++,M(V,et,A.hp<=0),kt.hit(V),A.kind!=="turret"&&(A.g.rotation.x=-.15,setTimeout(()=>A.g.rotation.x=0,90)),A.hp<=0&&(A.alive=!1,A.respawn=A.kind==="turret"?14:8,o.kills++,V&&o.heads++,o.xp+=A.pts+(V?5:0),Ns("kills10"),V&&Ns("head3"),Z((V?"Headshot! ":"Target down. ")+"+"+(A.pts+(V?5:0))+" XP"),zt(A.g.position.clone().add(new D(0,1,0)),14,A.kind==="turret"?16738858:16777215),A.kind==="turret"&&kt.explode(),A.down=1,Vt())}function M(A,L,V){const et=Gt("hm");et.style.opacity="1",et.style.borderColor=V?"#ff4a5a":A?"#ffb02e":"#fff",setTimeout(()=>et.style.opacity="0",110);const pt=Gt("dn");pt.textContent=String(Math.round(L)),pt.style.color=A?"#ffb02e":"#fff",pt.style.opacity="1",pt.style.transform="translate(-50%,0)",setTimeout(()=>{pt.style.opacity="0"},380)}const k=new D,ht=new D,ct=new D;function ft(A){const L=ot(),V=U();if(o.fireCd>0||o.reloadT>0||o.swapT>0||o.dead)return;if(L.id==="knife"){o.fireCd=.55,a.shoot(),o.shootAnim=.3,kt.jump(),ht.set(-Math.sin(o.yaw),0,-Math.cos(o.yaw));for(const xt of t.tg){if(!xt.alive||xt.down>0)continue;const st=xt.g.position.x-o.pos.x,Pt=xt.g.position.z-o.pos.z;if(Math.hypot(st,Pt)<2.2&&st*ht.x+Pt*ht.z>.5){S(xt,40,!1);break}}return}if(!V)return;if(L.mag<=0){kt.empty(),o.fireCd=.25,L.res>0&&Q();return}L.mag--,o.fireCd=1/V.rate,o.shots++,o.shootAnim=.25,a.shoot(),kt.shot(V.sound),qt=.05,o.recoilKick+=V.recoil*.006*(o.aim?.6:1),o.spread=Math.min(.06,o.spread+V.spread*.4);const et=V.spread*(o.aim?.45:1)*(o.crouch?.7:1)*(1+Math.min(1,Math.hypot(o.vel.x,o.vel.z)/6)*1.2)+o.spread*.4;s.getWorldPosition(k);const pt=new D;s.getWorldDirection(pt),Ut(ct);for(let xt=0;xt<V.pellets;xt++){const st=pt.clone();st.x+=(Math.random()-.5)*2*et,st.y+=(Math.random()-.5)*2*et,st.z+=(Math.random()-.5)*2*et,st.normalize();const Pt=bt(k.clone().addScaledVector(st,.6),st,V.range),It=k.clone().addScaledVector(st,Pt.t+.6);Ot(ct,It),Pt.kind==="tgt"&&Pt.tgt?(S(Pt.tgt,V.dmg*Math.max(.4,1-Pt.t/V.range*.5),Pt.head),zt(It,4,16743002)):Pt.kind==="world"&&zt(It,5)}L.mag===0&&L.res>0&&setTimeout(()=>Q(),250),Vt()}function Nt(A,L,V,et){let pt=Ge(A,L);for(const xt of t.boxes)xt.y1>50||A>xt.x0-et*.5&&A<xt.x1+et*.5&&L>xt.z0-et*.5&&L<xt.z1+et*.5&&V>=xt.y1-.5&&(pt=Math.max(pt,xt.y1));return pt}function Et(A,L){for(let V=0;V<2;V++)for(const et of t.boxes){if(A.y>=et.y1-.46||A.y+1.7<=et.y0)continue;const pt=Math.max(et.x0,Math.min(A.x,et.x1)),xt=Math.max(et.z0,Math.min(A.z,et.z1)),st=A.x-pt,Pt=A.z-xt,It=st*st+Pt*Pt;if(It<L*L)if(It>1e-8){const Jt=Math.sqrt(It),he=(L-Jt)/Jt;A.x+=st*he,A.z+=Pt*he}else{const Jt=A.x-et.x0,he=et.x1-A.x,pe=A.z-et.z0,me=et.z1-A.z,Me=Math.min(Jt,he,pe,me);Me===Jt?A.x=et.x0-L:Me===he?A.x=et.x1+L:Me===pe?A.z=et.z0-L:A.z=et.z1+L}}A.x=Math.max(-Ve+1,Math.min(Ve-1,A.x)),A.z=Math.max(-Ve+1,Math.min(Ve-1,A.z))}let At=!1,Ft=0;const $t=new D;function N(A){if(o.dead>0){o.dead-=A,o.dead<=0&&(o.hp=100,o.armor=0,o.pos.set(0,Ge(0,6),6),o.vel.set(0,0,0),Gt("dead").style.display="none",Vt());return}let L=0,V=0;(c.KeyW||c.ArrowUp)&&(V+=1),(c.KeyS||c.ArrowDown)&&(V-=1),(c.KeyD||c.ArrowRight)&&(L+=1),(c.KeyA||c.ArrowLeft)&&(L-=1),x.id>=0&&(L+=x.x,V-=x.y);const et=Math.hypot(L,V);et>1&&(L/=et,V/=et);const pt=(c.ShiftLeft||c.ShiftRight||o.sprint)&&V>.3&&!o.aim&&!o.crouch&&o.reloadT<=0,xt=o.crouch?2.3:pt?8.2:o.aim?3:5.4,st=Math.sin(o.yaw),Pt=Math.cos(o.yaw);$t.set((-st*V+Pt*L)*xt,0,(-Pt*V-st*L)*xt);const It=o.grounded?14:4;o.vel.x+=($t.x-o.vel.x)*Math.min(1,It*A),o.vel.z+=($t.z-o.vel.z)*Math.min(1,It*A),o.vel.y-=18*A,o.pos.x+=o.vel.x*A,o.pos.z+=o.vel.z*A,o.pos.y+=o.vel.y*A,Et(o.pos,.42);const Jt=Nt(o.pos.x,o.pos.z,o.pos.y+.46,.42),he=o.grounded;o.pos.y<=Jt+.001&&o.vel.y<=0?(!he&&o.vel.y<-4&&(kt.land(),o.landT=.25),o.pos.y=Jt,o.vel.y=0,o.grounded=!0):o.pos.y>Jt+.15?o.grounded=!1:o.grounded&&o.vel.y<=0&&(o.pos.y+=(Jt-o.pos.y)*Math.min(1,14*A)),At=et>.1,Ft=Math.hypot(o.vel.x,o.vel.z),At&&o.grounded&&(o.step+=Ft*A,o.step>(pt?2.2:1.8)&&(o.step=0,kt.step(Ft)));const pe=o.aim||o.fire||o.shootAnim>0||!At?o.yaw+Math.PI:Math.atan2(o.vel.x,o.vel.z);if(At||o.aim||o.fire){let me=pe-o.face;me=Math.atan2(Math.sin(me),Math.cos(me)),o.face+=me*Math.min(1,12*A)}o.t+=A,a.aiming=o.aim||o.fire,a._sp=pt,o.sprint=!!pt&&(c.ShiftLeft||c.ShiftRight||o.sprint)}function tt(A){const L=U(),V=o.aim&&L?L.zoom:1;s.fov+=(62/V-s.fov)*Math.min(1,A*12),s.updateProjectionMatrix();const et=o.pos.clone();et.y+=o.crouch?1.15:1.58;const pt=o.aim?L&&L.id==="sniper"?.6:1.9:3.4,xt=o.aim?.45:.6,st=.1,Pt=Math.cos(o.pitch),It=Math.sin(o.yaw)*Pt,Jt=Math.cos(o.yaw)*Pt,he=Math.sin(o.pitch),pe=Math.cos(o.yaw),me=-Math.sin(o.yaw);let Me=new D(et.x+It*pt+pe*xt,et.y+he*pt+st,et.z+Jt*pt+me*xt);const yn=Me.clone().sub(et),Un=yn.length();yn.normalize();let Gi=Un;for(const F of t.boxes){const W=it(et,yn,F,Un);W<Gi&&(Gi=Math.max(.4,W-.25))}Me=et.clone().addScaledVector(yn,Gi);const cs=Ge(Me.x,Me.z)+.3;Me.y<cs&&(Me.y=cs),s.position.lerp(Me,Math.min(1,A*20));const ur=new D(et.x-It*20+pe*xt,et.y-he*20,et.z-Jt*20+me*xt);s.lookAt(ur),Gt("sc").style.display=o.aim&&L&&L.id==="sniper"?"block":"none",Gt("xh").style.opacity=o.aim&&L&&L.id==="sniper"?"0":"1";const E=6+o.spread*220+Math.min(10,Ft*1.2);document.querySelectorAll(".xl").forEach((F,W)=>{const Y=F.style;W===0&&(Y.left=-(E+8)+"px"),W===1&&(Y.left=E-1+"px"),W===2&&(Y.top=-(E+8)+"px"),W===3&&(Y.top=E-1+"px")})}function J(A){for(const L of t.tg){if(!L.alive){L.down>0&&(L.down-=A*2,L.g.rotation.x=-Math.min(1.5,(1-L.down)*1.5*2),L.down<=0&&(L.g.visible=!1)),L.respawn-=A,L.respawn<=0&&(L.alive=!0,L.hp=L.max,L.g.visible=!0,L.g.rotation.x=0,L.g.position.copy(L.base),L.down=0);continue}if(L.ph+=A,L.kind==="rail"&&(L.g.position.x=L.base.x+Math.sin(L.ph*.9)*8),L.kind==="pop"){const V=Math.sin(L.ph*.5+L.base.x)>-.3;L.g.position.y=L.base.y+(V?0:-1.6),V||(L.g.visible=!0)}if(L.kind==="turret"){const V=o.pos.x-L.g.position.x,et=o.pos.z-L.g.position.z,pt=Math.hypot(V,et);if(L.g.userData.pivot,pt<38&&!o.dead&&(L.g.rotation.y=Math.atan2(V,et),L.nextShot-=A,L.nextShot<=0)){L.nextShot=1.6;const xt=new D(L.g.position.x,L.g.position.y+1.3,L.g.position.z),st=new D(o.pos.x,o.pos.y+1.1,o.pos.z),Pt=st.clone().sub(xt),It=Pt.length();Pt.normalize(),bt(xt,Pt,It,!0).kind==="none"&&(Ot(xt,st.clone().add(new D((Math.random()-.5)*1.5,Math.random()-.5,(Math.random()-.5)*1.5)),16726602,.02),kt.shot("smg"),Math.random()<.55&&O(6))}}}}function ut(A){for(let L=vt.length-1;L>=0;L--){const V=vt[L];V.l-=A,V.l<=0&&(n.remove(V.m),V.m.geometry.dispose(),vt.splice(L,1))}for(let L=Tt.length-1;L>=0;L--){const V=Tt[L];V.l-=A,V.v.y-=12*A,V.m.position.addScaledVector(V.v,A),V.l<=0&&(n.remove(V.m),Tt.splice(L,1))}qt-=A,Ct.intensity=qt>0?60:0,qt>0&&(Ut(ct),Ct.position.copy(ct));for(const L of t.picks)if(L.taken>0)L.taken-=A,L.taken<=0&&(L.g.visible=!0);else{const V=L.g.getObjectByName("it");V&&(V.rotation.y+=A*1.6)}}const gt=Gt("mm"),X=gt.getContext("2d");function wt(){X.clearRect(0,0,160,160),X.save(),X.translate(80,80),X.rotate(o.yaw);const A=80/55;X.fillStyle="#16284a",X.fillRect(-80,-80,160,160),X.strokeStyle="#ffffff22",X.lineWidth=1,X.strokeRect((-Ve-o.pos.x)*A,(-Ve-o.pos.z)*A,Ve*2*A,Ve*2*A),X.fillStyle="#3a4a3a";for(const L of t.boxes)L.y1>50||X.fillRect((L.x0-o.pos.x)*A,(L.z0-o.pos.z)*A,Math.max(2,(L.x1-L.x0)*A),Math.max(2,(L.z1-L.z0)*A));for(const L of t.tg)L.alive&&(X.fillStyle=L.kind==="turret"?"#ff9a2a":"#ff4a5a",X.beginPath(),X.arc((L.g.position.x-o.pos.x)*A,(L.g.position.z-o.pos.z)*A,2.5,0,6.3),X.fill());for(const L of t.picks)L.taken<=0&&(X.fillStyle=L.kind==="health"?"#3aff7a":L.kind==="armor"?"#4a9aff":"#ffe23a",X.fillRect((L.x-o.pos.x)*A-2,(L.z-o.pos.z)*A-2,4,4));X.restore(),X.fillStyle="#fff",X.beginPath(),X.moveTo(80,72),X.lineTo(86,88),X.lineTo(80,84),X.lineTo(74,88),X.closePath(),X.fill()}function Vt(){Gt("hpn").textContent=String(Math.round(o.hp)),Gt("hpb").style.width=o.hp+"%",Gt("arn").textContent=String(Math.round(o.armor)),Gt("arb").style.width=o.armor+"%";const A=ot(),L=U();Gt("wn").textContent=A.id==="knife"?"Combat Knife":L?L.name:"",Gt("am").textContent=L?A.mag+" / "+A.res:"-",Gt("sl").innerHTML=l.map((et,pt)=>`<div class="sk ${pt===o.slot?"sel":""}">${pt+1} ${et.id?et.id==="knife"?"KNIFE":Ti[et.id].name.split(" ")[0].toUpperCase():"-"}</div>`).join("");const V=t.tg.filter(et=>et.alive&&et.kind!=="turret").length;Gt("tc").innerHTML=`TARGETS DESTROYED <b style="color:#ffb02e">${o.kills}</b> &nbsp;|&nbsp; TARGETS REMAINING <b style="color:#22e4ff">${V}</b>`}function ce(){const A=(-o.yaw*180/Math.PI%360+360)%360,V=["N","NE","E","SE","S","SW","W","NW"][Math.round(A/45)%8];Gt("cmp").textContent=V+" "+Math.round(A)+"°"}function Yt(){if(o.over)return;o.over=!0,mt=!1,g(!1),o.over=!0,document.exitPointerLock?.();const A=o.shots?Math.round(o.hits/o.shots*100):0,L=o.xp+10,V=20+o.kills*5,et=Io(L);e.credits+=V,e.kills+=o.kills,e.headshots+=o.heads,e.shots+=o.shots,e.hits+=o.hits,e.matches++,e.history.push({t:Date.now(),mode:"Training",kills:o.kills,place:0,xp:L,time:Math.round(o.t)}),ki();const pt=He(`<div class="modal on" style="z-index:50"><div class="mbox panel"><h3 class="hd" style="color:#22e4ff">Session results</h3>
        <div class="row"><div>Mode</div><div>Training</div></div><div class="row"><div>Survival time</div><div>${Math.floor(o.t/60)}:${String(Math.floor(o.t%60)).padStart(2,"0")}</div></div><div class="row"><div>Targets destroyed</div><div>${o.kills}</div></div><div class="row"><div>Headshots</div><div>${o.heads}</div></div><div class="row"><div>Shots fired / accuracy</div><div>${o.shots} / ${A}%</div></div><div class="row"><div>Items collected</div><div>${o.loot}</div></div>
        <div class="row"><div>XP earned</div><div style="color:#ffb02e">+${L}${et?" (LEVEL UP x"+et+")":""}</div></div><div class="row"><div>Credits earned</div><div style="color:#ffb02e">+${V}</div></div><div class="row"><div>Placement</div><div>Not ranked in Training</div></div>
        <div style="margin-top:14px;display:flex;gap:10px;justify-content:flex-end;flex-wrap:wrap"><button class="btn gh" id="rSt">View statistics</button><button class="btn" id="rAg">Play again</button><button class="btn am" id="rLb">Return to lobby</button></div></div></div>`);d.appendChild(pt),pt.style.pointerEvents="auto",kt.confirm();const xt=()=>{removeEventListener("keydown",v),removeEventListener("keyup",u),removeEventListener("mousemove",f),removeEventListener("mousedown",y),removeEventListener("mouseup",_),removeEventListener("wheel",R),removeEventListener("contextmenu",C),removeEventListener("resize",r),document.removeEventListener("pointerlockchange",w),p.remove(),n.remove(a.root,s,Ct),vt.forEach(st=>n.remove(st.m)),Tt.forEach(st=>n.remove(st.m))};Gt("rLb").onclick=async()=>{xt(),await rs(d,400),d.remove(),i()},Gt("rAg").onclick=async()=>{xt(),await rs(d,300),d.remove(),await _c(),i()},Gt("rSt").onclick=()=>{ii("Lifetime: "+e.kills+" targets, "+e.headshots+" headshots, "+(e.shots?Math.round(e.hits/e.shots*100):0)+"% accuracy")}}let mt=!0;const I=new oc;let Mt="";l[2].id="pistol",o.slot=2,G(),Vt(),ii(h?"Left stick moves, right side looks":"Click the screen to capture the mouse"),Z("Training range: shoot targets, pick up loot"),window.__fs={st:o,slots:l,W:t,hurt:O,finish:Yt,cam:s,ch:a,castRay:bt,take:P,swap:nt};function yt(){if(!mt)return;requestAnimationFrame(yt);const A=Math.min(.05,I.getDelta());if(!o.paused){if(o.fireCd=Math.max(0,o.fireCd-A),o.swapT=Math.max(0,o.swapT-A),o.shootAnim=Math.max(0,o.shootAnim-A),o.landT=Math.max(0,o.landT-A),o.spread=Math.max(0,o.spread-A*.08),o.recoilKick*=Math.pow(.001,A),o.recoilKick>5e-4&&(o.pitch+=o.recoilKick*A*18),o.reloadT>0){const st=U();if(o.reloadT-=A,st&&o.reloadN===0&&o.reloadT<st.reload*.5&&(o.reloadN=1,kt.reload(1)),o.reloadT<=0){const Pt=ot();if(st){const It=st.mag-Pt.mag,Jt=Math.min(It,Pt.res);Pt.mag+=Jt,Pt.res-=Jt}Vt()}}N(A);const L=U();o.fire&&(L?L.auto||o.fireCd<=0:ot().id==="knife")?ft():!o.fire&&L&&L.auto,J(A),ut(A);let V="idle";const et=a._sp;o.grounded?o.landT>0?V="land":o.reloadT>0?V="reload":o.shootAnim>0?V="shoot":o.crouch?V=At?"crouchwalk":"crouch":At&&(V=et?"sprint":Ft>4.8?"run":"walk"):V="jump",o.dead>0&&(V="victory"),a.root.position.copy(o.pos),a.root.rotation.y=o.face,a.update(A,V,V==="walk"||V==="run"||V==="sprint"?Math.max(.6,Ft/5.4):1);const pt=St(),xt=Gt("pr");pt?(xt.style.display="block",xt.textContent=(h?"USE":"E")+" - "+(pt.kind==="weapon"?"Pick up "+Ti[pt.w].name:pt.kind==="ammo"?"Take ammo":pt.kind==="health"?"Use medkit":"Equip armor plate")):xt.style.display="none";for(const st of t.zones)Math.hypot(o.pos.x-st.x,o.pos.z-st.z)<st.r&&Mt!==st.n&&(Mt=st.n,Gt("zn").textContent=st.n.toUpperCase(),o.visited.has(st.n)||(o.visited.add(st.n),Ns("explore2"),Z("Discovered: "+st.n)));o.hurt>0&&(o.hurt-=A),t.sun.position.set(o.pos.x-60,70,o.pos.z+40),t.sun.target.position.copy(o.pos),t.sun.target.updateMatrixWorld(),tt(A),wt(),ce()}vn.render(n,s)}yt()})}async function Mm(){const i=location.search,t=/[?&]fast=/.test(i);/[?&]nointro=/.test(i)||await j0(),cm();const n=[{label:"Loading game fonts",group:"assets",weight:2,run:async()=>{await Promise.all([document.fonts.load("28px Lilita"),document.fonts.load("800 16px Exo")])}},...um.map(s=>({label:"Generating texture: "+s,group:"assets",weight:1,run:()=>{pc(s)}})),{label:"Starting audio engine",group:"assets",weight:1,run:()=>{kt.init(),kt.setVol("master",oe.master),kt.setVol("music",oe.music),kt.setVol("sfx",oe.sfx)}},{label:"Connecting to servers",group:"server",weight:2,run:async()=>(await new Promise(s=>setTimeout(s,t?10:500)),"offline")},{label:"Building characters and weapons",group:"battlefield",weight:3,run:()=>{const s=new So,r=new Oo({outfit:0,helmet:0,back:0,gloves:0,boots:0,accent:0});s.add(r.root),tr.forEach(a=>s.add(dr(a))),s.add(new Co(16777215,4473924,1)),vn.compile(s,new ze)}},{label:"Preparing training battlefield",group:"battlefield",weight:5,run:()=>{vc()}}];for(await Q0(n),await lm();;)await vm(),await _c()}Mm().catch(i=>{console.error(i),document.body.insertAdjacentHTML("beforeend",'<pre style="position:fixed;z-index:99;color:#f66;top:0;left:0;padding:10px">'+String(i)+"</pre>")});
