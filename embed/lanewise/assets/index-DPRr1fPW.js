(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2023 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Bl="160",Kf=0,_c=1,jf=2,xu=1,vu=2,pi=3,_i=0,gn=1,ze=2,Ni=0,Ys=1,xl=2,Mc=3,yc=4,$f=5,ns=100,Jf=101,Qf=102,Sc=103,bc=104,td=200,ed=201,nd=202,id=203,vl=204,_l=205,sd=206,rd=207,od=208,ad=209,ld=210,cd=211,hd=212,ud=213,fd=214,dd=0,pd=1,md=2,qo=3,gd=4,xd=5,vd=6,_d=7,_u=0,Md=1,yd=2,zi=0,Sd=1,bd=2,wd=3,Mu=4,Ed=5,Td=6,yu=300,$s=301,Js=302,Ml=303,yl=304,ca=306,Or=1e3,On=1001,Sl=1002,pn=1003,wc=1004,Ta=1005,zn=1006,Ad=1007,Qs=1008,Oi=1009,Rd=1010,Cd=1011,Hl=1012,Su=1013,Ii=1014,Ui=1015,Fr=1016,bu=1017,wu=1018,hs=1020,Ld=1021,qn=1023,Pd=1024,Dd=1025,us=1026,tr=1027,Id=1028,Eu=1029,Ud=1030,Tu=1031,Au=1033,Aa=33776,Ra=33777,Ca=33778,La=33779,Ec=35840,Tc=35841,Ac=35842,Rc=35843,Ru=36196,Cc=37492,Lc=37496,Pc=37808,Dc=37809,Ic=37810,Uc=37811,Nc=37812,zc=37813,Oc=37814,Fc=37815,kc=37816,Bc=37817,Hc=37818,Gc=37819,Vc=37820,Wc=37821,Pa=36492,Xc=36494,qc=36495,Nd=36283,Yc=36284,Zc=36285,Kc=36286,Cu=3e3,fs=3001,zd=3200,Lu=3201,Pu=0,Od=1,yn="",Ne="srgb",Mi="srgb-linear",Gl="display-p3",ha="display-p3-linear",Yo="linear",ye="srgb",Zo="rec709",Ko="p3",Ss=7680,jc=519,Fd=512,kd=513,Bd=514,Du=515,Hd=516,Gd=517,Vd=518,Wd=519,$c=35044,Jc="300 es",bl=1035,gi=2e3,jo=2001;class rr{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const i=this._listeners[t.type];if(i!==void 0){t.target=this;const s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const on=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Da=Math.PI/180,$o=180/Math.PI;function or(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(on[n&255]+on[n>>8&255]+on[n>>16&255]+on[n>>24&255]+"-"+on[t&255]+on[t>>8&255]+"-"+on[t>>16&15|64]+on[t>>24&255]+"-"+on[e&63|128]+on[e>>8&255]+"-"+on[e>>16&255]+on[e>>24&255]+on[i&255]+on[i>>8&255]+on[i>>16&255]+on[i>>24&255]).toLowerCase()}function Je(n,t,e){return Math.max(t,Math.min(e,n))}function Xd(n,t){return(n%t+t)%t}function Ia(n,t,e){return(1-e)*n+e*t}function Qc(n){return(n&n-1)===0&&n!==0}function wl(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function dr(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function vn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}class Nt{constructor(t=0,e=0){Nt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Je(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class oe{constructor(t,e,i,s,r,o,a,l,c){oe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],f=i[2],d=i[5],g=i[8],v=s[0],p=s[3],m=s[6],_=s[1],M=s[4],y=s[7],C=s[2],A=s[5],w=s[8];return r[0]=o*v+a*_+l*C,r[3]=o*p+a*M+l*A,r[6]=o*m+a*y+l*w,r[1]=c*v+h*_+u*C,r[4]=c*p+h*M+u*A,r[7]=c*m+h*y+u*w,r[2]=f*v+d*_+g*C,r[5]=f*p+d*M+g*A,r[8]=f*m+d*y+g*w,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,g=e*u+i*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=u*v,t[1]=(s*c-h*i)*v,t[2]=(a*i-s*o)*v,t[3]=f*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-a*e)*v,t[6]=d*v,t[7]=(i*l-c*e)*v,t[8]=(o*e-i*r)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Ua.makeScale(t,e)),this}rotate(t){return this.premultiply(Ua.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ua.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Ua=new oe;function Iu(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function kr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function qd(){const n=kr("canvas");return n.style.display="block",n}const th={};function Pr(n){n in th||(th[n]=!0,console.warn(n))}const eh=new oe().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),nh=new oe().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Qr={[Mi]:{transfer:Yo,primaries:Zo,toReference:n=>n,fromReference:n=>n},[Ne]:{transfer:ye,primaries:Zo,toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[ha]:{transfer:Yo,primaries:Ko,toReference:n=>n.applyMatrix3(nh),fromReference:n=>n.applyMatrix3(eh)},[Gl]:{transfer:ye,primaries:Ko,toReference:n=>n.convertSRGBToLinear().applyMatrix3(nh),fromReference:n=>n.applyMatrix3(eh).convertLinearToSRGB()}},Yd=new Set([Mi,ha]),me={enabled:!0,_workingColorSpace:Mi,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!Yd.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,t,e){if(this.enabled===!1||t===e||!t||!e)return n;const i=Qr[t].toReference,s=Qr[e].fromReference;return s(i(n))},fromWorkingColorSpace:function(n,t){return this.convert(n,this._workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this._workingColorSpace)},getPrimaries:function(n){return Qr[n].primaries},getTransfer:function(n){return n===yn?Yo:Qr[n].transfer}};function Zs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Na(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let bs;class Uu{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{bs===void 0&&(bs=kr("canvas")),bs.width=t.width,bs.height=t.height;const i=bs.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=bs}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=kr("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Zs(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Zs(e[i]/255)*255):e[i]=Zs(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Zd=0;class Nu{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Zd++}),this.uuid=or(),this.data=t,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(za(s[o].image)):r.push(za(s[o]))}else r=za(s);i.url=r}return e||(t.images[this.uuid]=i),i}}function za(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Uu.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Kd=0;class xn extends rr{constructor(t=xn.DEFAULT_IMAGE,e=xn.DEFAULT_MAPPING,i=On,s=On,r=zn,o=Qs,a=qn,l=Oi,c=xn.DEFAULT_ANISOTROPY,h=yn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Kd++}),this.uuid=or(),this.name="",this.source=new Nu(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Nt(0,0),this.repeat=new Nt(1,1),this.center=new Nt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new oe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(Pr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===fs?Ne:yn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==yu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Or:t.x=t.x-Math.floor(t.x);break;case On:t.x=t.x<0?0:1;break;case Sl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Or:t.y=t.y-Math.floor(t.y);break;case On:t.y=t.y<0?0:1;break;case Sl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return Pr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===Ne?fs:Cu}set encoding(t){Pr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=t===fs?Ne:yn}}xn.DEFAULT_IMAGE=null;xn.DEFAULT_MAPPING=yu;xn.DEFAULT_ANISOTROPY=1;class qe{constructor(t=0,e=0,i=0,s=1){qe.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r;const l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],g=l[9],v=l[2],p=l[6],m=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(g+p)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const M=(c+1)/2,y=(d+1)/2,C=(m+1)/2,A=(h+f)/4,w=(u+v)/4,N=(g+p)/4;return M>y&&M>C?M<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(M),s=A/i,r=w/i):y>C?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=A/s,r=N/s):C<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),i=w/r,s=N/r),this.set(i,s,r,e),this}let _=Math.sqrt((p-g)*(p-g)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(p-g)/_,this.y=(u-v)/_,this.z=(f-h)/_,this.w=Math.acos((c+d+m-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class jd extends rr{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new qe(0,0,t,e),this.scissorTest=!1,this.viewport=new qe(0,0,t,e);const s={width:t,height:e,depth:1};i.encoding!==void 0&&(Pr("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),i.colorSpace=i.encoding===fs?Ne:yn),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:zn,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},i),this.texture=new xn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=i.generateMipmaps,this.texture.internalFormat=i.internalFormat,this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}setSize(t,e,i=1){(this.width!==t||this.height!==e||this.depth!==i)&&(this.width=t,this.height=e,this.depth=i,this.texture.image.width=t,this.texture.image.height=e,this.texture.image.depth=i,this.dispose()),this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.texture=t.texture.clone(),this.texture.isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Nu(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class yi extends jd{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class zu extends xn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=pn,this.minFilter=pn,this.wrapR=On,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class $d extends xn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=pn,this.minFilter=pn,this.wrapR=On,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Kn{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3];const f=r[o+0],d=r[o+1],g=r[o+2],v=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=v;return}if(u!==v||l!==f||c!==d||h!==g){let p=1-a;const m=l*f+c*d+h*g+u*v,_=m>=0?1:-1,M=1-m*m;if(M>Number.EPSILON){const C=Math.sqrt(M),A=Math.atan2(C,m*_);p=Math.sin(p*A)/C,a=Math.sin(a*A)/C}const y=a*_;if(l=l*p+f*y,c=c*p+d*y,h=h*p+g*y,u=u*p+v*y,p===1-a){const C=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=C,c*=C,h*=C,u*=C}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,o){const a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return t[e]=a*g+h*u+l*d-c*f,t[e+1]=l*g+h*f+c*u-a*d,t[e+2]=c*g+h*d+a*f-l*u,t[e+3]=h*g-a*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),u=a(r/2),f=l(i/2),d=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"YZX":this._x=f*h*u+c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u-f*d*g;break;case"XZY":this._x=f*h*u-c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=i+a+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(i>a&&i>u){const d=2*Math.sqrt(1+i-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>u){const d=2*Math.sqrt(1+a-i-u);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{const d=2*Math.sqrt(1+u-i-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Je(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const d=1-e;return this._w=d*o+e*this._w,this._x=d*i+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=o*u+this._w*f,this._x=i*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=Math.random(),e=Math.sqrt(1-t),i=Math.sqrt(t),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(e*Math.cos(s),i*Math.sin(r),i*Math.cos(r),e*Math.sin(s))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class W{constructor(t=0,e=0,i=0){W.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ih.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ih.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*e-r*s),u=2*(r*i-o*e);return this.x=e+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Oa.copy(this).projectOnVector(t),this.sub(Oa)}reflect(t){return this.sub(Oa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Je(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=(Math.random()-.5)*2,e=Math.random()*Math.PI*2,i=Math.sqrt(1-t**2);return this.x=i*Math.cos(e),this.y=i*Math.sin(e),this.z=t,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Oa=new W,ih=new Kn;class Ms{constructor(t=new W(1/0,1/0,1/0),e=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Hn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Hn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=Hn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Hn):Hn.fromBufferAttribute(r,o),Hn.applyMatrix4(t.matrixWorld),this.expandByPoint(Hn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),to.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),to.copy(i.boundingBox)),to.applyMatrix4(t.matrixWorld),this.union(to)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,Hn),Hn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(pr),eo.subVectors(this.max,pr),ws.subVectors(t.a,pr),Es.subVectors(t.b,pr),Ts.subVectors(t.c,pr),wi.subVectors(Es,ws),Ei.subVectors(Ts,Es),qi.subVectors(ws,Ts);let e=[0,-wi.z,wi.y,0,-Ei.z,Ei.y,0,-qi.z,qi.y,wi.z,0,-wi.x,Ei.z,0,-Ei.x,qi.z,0,-qi.x,-wi.y,wi.x,0,-Ei.y,Ei.x,0,-qi.y,qi.x,0];return!Fa(e,ws,Es,Ts,eo)||(e=[1,0,0,0,1,0,0,0,1],!Fa(e,ws,Es,Ts,eo))?!1:(no.crossVectors(wi,Ei),e=[no.x,no.y,no.z],Fa(e,ws,Es,Ts,eo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Hn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Hn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(li),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const li=[new W,new W,new W,new W,new W,new W,new W,new W],Hn=new W,to=new Ms,ws=new W,Es=new W,Ts=new W,wi=new W,Ei=new W,qi=new W,pr=new W,eo=new W,no=new W,Yi=new W;function Fa(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Yi.fromArray(n,r);const a=s.x*Math.abs(Yi.x)+s.y*Math.abs(Yi.y)+s.z*Math.abs(Yi.z),l=t.dot(Yi),c=e.dot(Yi),h=i.dot(Yi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const Jd=new Ms,mr=new W,ka=new W;class ar{constructor(t=new W,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):Jd.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;mr.subVectors(t,this.center);const e=mr.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(mr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ka.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(mr.copy(t.center).add(ka)),this.expandByPoint(mr.copy(t.center).sub(ka))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const ci=new W,Ba=new W,io=new W,Ti=new W,Ha=new W,so=new W,Ga=new W;class Vl{constructor(t=new W,e=new W(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ci)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=ci.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ci.copy(this.origin).addScaledVector(this.direction,e),ci.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Ba.copy(t).add(e).multiplyScalar(.5),io.copy(e).sub(t).normalize(),Ti.copy(this.origin).sub(Ba);const r=t.distanceTo(e)*.5,o=-this.direction.dot(io),a=Ti.dot(this.direction),l=-Ti.dot(io),c=Ti.lengthSq(),h=Math.abs(1-o*o);let u,f,d,g;if(h>0)if(u=o*l-a,f=o*a-l,g=r*h,u>=0)if(f>=-g)if(f<=g){const v=1/h;u*=v,f*=v,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Ba).addScaledVector(io,f),d}intersectSphere(t,e){ci.subVectors(t.center,this.origin);const i=ci.dot(this.direction),s=ci.dot(ci)-i*i,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,ci)!==null}intersectTriangle(t,e,i,s,r){Ha.subVectors(e,t),so.subVectors(i,t),Ga.crossVectors(Ha,so);let o=this.direction.dot(Ga),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ti.subVectors(this.origin,t);const l=a*this.direction.dot(so.crossVectors(Ti,so));if(l<0)return null;const c=a*this.direction.dot(Ha.cross(Ti));if(c<0||l+c>o)return null;const h=-a*Ti.dot(Ga);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class fe{constructor(t,e,i,s,r,o,a,l,c,h,u,f,d,g,v,p){fe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,h,u,f,d,g,v,p)}set(t,e,i,s,r,o,a,l,c,h,u,f,d,g,v,p){const m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=f,m[3]=d,m[7]=g,m[11]=v,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new fe().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,s=1/As.setFromMatrixColumn(t,0).length(),r=1/As.setFromMatrixColumn(t,1).length(),o=1/As.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const f=o*h,d=o*u,g=a*h,v=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+g*c,e[5]=f-v*c,e[9]=-a*l,e[2]=v-f*c,e[6]=g+d*c,e[10]=o*l}else if(t.order==="YXZ"){const f=l*h,d=l*u,g=c*h,v=c*u;e[0]=f+v*a,e[4]=g*a-d,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-g,e[6]=v+f*a,e[10]=o*l}else if(t.order==="ZXY"){const f=l*h,d=l*u,g=c*h,v=c*u;e[0]=f-v*a,e[4]=-o*u,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*h,e[9]=v-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const f=o*h,d=o*u,g=a*h,v=a*u;e[0]=l*h,e[4]=g*c-d,e[8]=f*c+v,e[1]=l*u,e[5]=v*c+f,e[9]=d*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const f=o*l,d=o*c,g=a*l,v=a*c;e[0]=l*h,e[4]=v-f*u,e[8]=g*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*u+g,e[10]=f-v*u}else if(t.order==="XZY"){const f=o*l,d=o*c,g=a*l,v=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+v,e[5]=o*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=a*h,e[10]=v*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Qd,t,tp)}lookAt(t,e,i){const s=this.elements;return wn.subVectors(t,e),wn.lengthSq()===0&&(wn.z=1),wn.normalize(),Ai.crossVectors(i,wn),Ai.lengthSq()===0&&(Math.abs(i.z)===1?wn.x+=1e-4:wn.z+=1e-4,wn.normalize(),Ai.crossVectors(i,wn)),Ai.normalize(),ro.crossVectors(wn,Ai),s[0]=Ai.x,s[4]=ro.x,s[8]=wn.x,s[1]=Ai.y,s[5]=ro.y,s[9]=wn.y,s[2]=Ai.z,s[6]=ro.z,s[10]=wn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],f=i[9],d=i[13],g=i[2],v=i[6],p=i[10],m=i[14],_=i[3],M=i[7],y=i[11],C=i[15],A=s[0],w=s[4],N=s[8],S=s[12],T=s[1],k=s[5],B=s[9],Y=s[13],I=s[2],V=s[6],Z=s[10],Q=s[14],nt=s[3],pt=s[7],lt=s[11],dt=s[15];return r[0]=o*A+a*T+l*I+c*nt,r[4]=o*w+a*k+l*V+c*pt,r[8]=o*N+a*B+l*Z+c*lt,r[12]=o*S+a*Y+l*Q+c*dt,r[1]=h*A+u*T+f*I+d*nt,r[5]=h*w+u*k+f*V+d*pt,r[9]=h*N+u*B+f*Z+d*lt,r[13]=h*S+u*Y+f*Q+d*dt,r[2]=g*A+v*T+p*I+m*nt,r[6]=g*w+v*k+p*V+m*pt,r[10]=g*N+v*B+p*Z+m*lt,r[14]=g*S+v*Y+p*Q+m*dt,r[3]=_*A+M*T+y*I+C*nt,r[7]=_*w+M*k+y*V+C*pt,r[11]=_*N+M*B+y*Z+C*lt,r[15]=_*S+M*Y+y*Q+C*dt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],g=t[3],v=t[7],p=t[11],m=t[15];return g*(+r*l*u-s*c*u-r*a*f+i*c*f+s*a*d-i*l*d)+v*(+e*l*d-e*c*f+r*o*f-s*o*d+s*c*h-r*l*h)+p*(+e*c*u-e*a*d-r*o*u+i*o*d+r*a*h-i*c*h)+m*(-s*a*h-e*l*u+e*a*f+s*o*u-i*o*f+i*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],g=t[12],v=t[13],p=t[14],m=t[15],_=u*p*c-v*f*c+v*l*d-a*p*d-u*l*m+a*f*m,M=g*f*c-h*p*c-g*l*d+o*p*d+h*l*m-o*f*m,y=h*v*c-g*u*c+g*a*d-o*v*d-h*a*m+o*u*m,C=g*u*l-h*v*l-g*a*f+o*v*f+h*a*p-o*u*p,A=e*_+i*M+s*y+r*C;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const w=1/A;return t[0]=_*w,t[1]=(v*f*r-u*p*r-v*s*d+i*p*d+u*s*m-i*f*m)*w,t[2]=(a*p*r-v*l*r+v*s*c-i*p*c-a*s*m+i*l*m)*w,t[3]=(u*l*r-a*f*r-u*s*c+i*f*c+a*s*d-i*l*d)*w,t[4]=M*w,t[5]=(h*p*r-g*f*r+g*s*d-e*p*d-h*s*m+e*f*m)*w,t[6]=(g*l*r-o*p*r-g*s*c+e*p*c+o*s*m-e*l*m)*w,t[7]=(o*f*r-h*l*r+h*s*c-e*f*c-o*s*d+e*l*d)*w,t[8]=y*w,t[9]=(g*u*r-h*v*r-g*i*d+e*v*d+h*i*m-e*u*m)*w,t[10]=(o*v*r-g*a*r+g*i*c-e*v*c-o*i*m+e*a*m)*w,t[11]=(h*a*r-o*u*r-h*i*c+e*u*c+o*i*d-e*a*d)*w,t[12]=C*w,t[13]=(h*v*s-g*u*s+g*i*f-e*v*f-h*i*p+e*u*p)*w,t[14]=(g*a*s-o*v*s-g*i*l+e*v*l+o*i*p-e*a*p)*w,t[15]=(o*u*s-h*a*s+h*i*l-e*u*l-o*i*f+e*a*f)*w,this}scale(t){const e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){const s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,g=r*u,v=o*h,p=o*u,m=a*u,_=l*c,M=l*h,y=l*u,C=i.x,A=i.y,w=i.z;return s[0]=(1-(v+m))*C,s[1]=(d+y)*C,s[2]=(g-M)*C,s[3]=0,s[4]=(d-y)*A,s[5]=(1-(f+m))*A,s[6]=(p+_)*A,s[7]=0,s[8]=(g+M)*w,s[9]=(p-_)*w,s[10]=(1-(f+v))*w,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){const s=this.elements;let r=As.set(s[0],s[1],s[2]).length();const o=As.set(s[4],s[5],s[6]).length(),a=As.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Gn.copy(this);const c=1/r,h=1/o,u=1/a;return Gn.elements[0]*=c,Gn.elements[1]*=c,Gn.elements[2]*=c,Gn.elements[4]*=h,Gn.elements[5]*=h,Gn.elements[6]*=h,Gn.elements[8]*=u,Gn.elements[9]*=u,Gn.elements[10]*=u,e.setFromRotationMatrix(Gn),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=gi){const l=this.elements,c=2*r/(e-t),h=2*r/(i-s),u=(e+t)/(e-t),f=(i+s)/(i-s);let d,g;if(a===gi)d=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===jo)d=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=gi){const l=this.elements,c=1/(e-t),h=1/(i-s),u=1/(o-r),f=(e+t)*c,d=(i+s)*h;let g,v;if(a===gi)g=(o+r)*u,v=-2*u;else if(a===jo)g=r*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const As=new W,Gn=new fe,Qd=new W(0,0,0),tp=new W(1,1,1),Ai=new W,ro=new W,wn=new W,sh=new fe,rh=new Kn;class lr{constructor(t=0,e=0,i=0,s=lr.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Je(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Je(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Je(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Je(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return sh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(sh,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return rh.setFromEuler(this),this.setFromQuaternion(rh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}lr.DEFAULT_ORDER="XYZ";class Wl{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let ep=0;const oh=new W,Rs=new Kn,hi=new fe,oo=new W,gr=new W,np=new W,ip=new Kn,ah=new W(1,0,0),lh=new W(0,1,0),ch=new W(0,0,1),sp={type:"added"},rp={type:"removed"};class Be extends rr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ep++}),this.uuid=or(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Be.DEFAULT_UP.clone();const t=new W,e=new lr,i=new Kn,s=new W(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new fe},normalMatrix:{value:new oe}}),this.matrix=new fe,this.matrixWorld=new fe,this.matrixAutoUpdate=Be.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Be.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Wl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Rs.setFromAxisAngle(t,e),this.quaternion.multiply(Rs),this}rotateOnWorldAxis(t,e){return Rs.setFromAxisAngle(t,e),this.quaternion.premultiply(Rs),this}rotateX(t){return this.rotateOnAxis(ah,t)}rotateY(t){return this.rotateOnAxis(lh,t)}rotateZ(t){return this.rotateOnAxis(ch,t)}translateOnAxis(t,e){return oh.copy(t).applyQuaternion(this.quaternion),this.position.add(oh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ah,t)}translateY(t){return this.translateOnAxis(lh,t)}translateZ(t){return this.translateOnAxis(ch,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(hi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?oo.copy(t):oo.set(t,e,i);const s=this.parent;this.updateWorldMatrix(!0,!1),gr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?hi.lookAt(gr,oo,this.up):hi.lookAt(oo,gr,this.up),this.quaternion.setFromRotationMatrix(hi),s&&(hi.extractRotation(s.matrixWorld),Rs.setFromRotationMatrix(hi),this.quaternion.premultiply(Rs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(sp)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(rp)),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),hi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),hi.multiply(t.parent.matrixWorld)),t.applyMatrix4(hi),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){const o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gr,t,np),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gr,ip,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,s=e.length;i<s;i++){const r=e[i];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++){const a=s[r];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const s=t.children[i];this.add(s.clone())}return this}}Be.DEFAULT_UP=new W(0,1,0);Be.DEFAULT_MATRIX_AUTO_UPDATE=!0;Be.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Vn=new W,ui=new W,Va=new W,fi=new W,Cs=new W,Ls=new W,hh=new W,Wa=new W,Xa=new W,qa=new W;let ao=!1;class Xn{constructor(t=new W,e=new W,i=new W){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Vn.subVectors(t,e),s.cross(Vn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Vn.subVectors(s,e),ui.subVectors(i,e),Va.subVectors(t,e);const o=Vn.dot(Vn),a=Vn.dot(ui),l=Vn.dot(Va),c=ui.dot(ui),h=ui.dot(Va),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;const f=1/u,d=(c*l-a*h)*f,g=(o*h-a*l)*f;return r.set(1-d-g,g,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,fi)===null?!1:fi.x>=0&&fi.y>=0&&fi.x+fi.y<=1}static getUV(t,e,i,s,r,o,a,l){return ao===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),ao=!0),this.getInterpolation(t,e,i,s,r,o,a,l)}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,fi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,fi.x),l.addScaledVector(o,fi.y),l.addScaledVector(a,fi.z),l)}static isFrontFacing(t,e,i,s){return Vn.subVectors(i,e),ui.subVectors(t,e),Vn.cross(ui).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Vn.subVectors(this.c,this.b),ui.subVectors(this.a,this.b),Vn.cross(ui).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Xn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Xn.getBarycoord(t,this.a,this.b,this.c,e)}getUV(t,e,i,s,r){return ao===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),ao=!0),Xn.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}getInterpolation(t,e,i,s,r){return Xn.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return Xn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Xn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,s=this.b,r=this.c;let o,a;Cs.subVectors(s,i),Ls.subVectors(r,i),Wa.subVectors(t,i);const l=Cs.dot(Wa),c=Ls.dot(Wa);if(l<=0&&c<=0)return e.copy(i);Xa.subVectors(t,s);const h=Cs.dot(Xa),u=Ls.dot(Xa);if(h>=0&&u<=h)return e.copy(s);const f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(i).addScaledVector(Cs,o);qa.subVectors(t,r);const d=Cs.dot(qa),g=Ls.dot(qa);if(g>=0&&d<=g)return e.copy(r);const v=d*c-l*g;if(v<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(i).addScaledVector(Ls,a);const p=h*g-d*u;if(p<=0&&u-h>=0&&d-g>=0)return hh.subVectors(r,s),a=(u-h)/(u-h+(d-g)),e.copy(s).addScaledVector(hh,a);const m=1/(p+v+f);return o=v*m,a=f*m,e.copy(i).addScaledVector(Cs,o).addScaledVector(Ls,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Ou={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ri={h:0,s:0,l:0},lo={h:0,s:0,l:0};function Ya(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class Wt{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ne){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,me.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=me.workingColorSpace){return this.r=t,this.g=e,this.b=i,me.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=me.workingColorSpace){if(t=Xd(t,1),e=Je(e,0,1),i=Je(i,0,1),e===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Ya(o,r,t+1/3),this.g=Ya(o,r,t),this.b=Ya(o,r,t-1/3)}return me.toWorkingColorSpace(this,s),this}setStyle(t,e=Ne){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ne){const i=Ou[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Zs(t.r),this.g=Zs(t.g),this.b=Zs(t.b),this}copyLinearToSRGB(t){return this.r=Na(t.r),this.g=Na(t.g),this.b=Na(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ne){return me.fromWorkingColorSpace(an.copy(this),t),Math.round(Je(an.r*255,0,255))*65536+Math.round(Je(an.g*255,0,255))*256+Math.round(Je(an.b*255,0,255))}getHexString(t=Ne){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=me.workingColorSpace){me.fromWorkingColorSpace(an.copy(this),e);const i=an.r,s=an.g,r=an.b,o=Math.max(i,s,r),a=Math.min(i,s,r);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=me.workingColorSpace){return me.fromWorkingColorSpace(an.copy(this),e),t.r=an.r,t.g=an.g,t.b=an.b,t}getStyle(t=Ne){me.fromWorkingColorSpace(an.copy(this),t);const e=an.r,i=an.g,s=an.b;return t!==Ne?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Ri),this.setHSL(Ri.h+t,Ri.s+e,Ri.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ri),t.getHSL(lo);const i=Ia(Ri.h,lo.h,e),s=Ia(Ri.s,lo.s,e),r=Ia(Ri.l,lo.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const an=new Wt;Wt.NAMES=Ou;let op=0;class cr extends rr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:op++}),this.uuid=or(),this.name="",this.type="Material",this.blending=Ys,this.side=_i,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=vl,this.blendDst=_l,this.blendEquation=ns,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Wt(0,0,0),this.blendAlpha=0,this.depthFunc=qo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=jc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ss,this.stencilZFail=Ss,this.stencilZPass=Ss,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ys&&(i.blending=this.blending),this.side!==_i&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==vl&&(i.blendSrc=this.blendSrc),this.blendDst!==_l&&(i.blendDst=this.blendDst),this.blendEquation!==ns&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==qo&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==jc&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ss&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ss&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ss&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class mn extends cr{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=_u,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const ke=new W,co=new Nt;class ve{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=$c,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Ui,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)co.fromBufferAttribute(this,e),co.applyMatrix3(t),this.setXY(e,co.x,co.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)ke.fromBufferAttribute(this,e),ke.applyMatrix3(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)ke.fromBufferAttribute(this,e),ke.applyMatrix4(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)ke.fromBufferAttribute(this,e),ke.applyNormalMatrix(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)ke.fromBufferAttribute(this,e),ke.transformDirection(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=dr(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=vn(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=dr(e,this.array)),e}setX(t,e){return this.normalized&&(e=vn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=dr(e,this.array)),e}setY(t,e){return this.normalized&&(e=vn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=dr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=vn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=dr(e,this.array)),e}setW(t,e){return this.normalized&&(e=vn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=vn(e,this.array),i=vn(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=vn(e,this.array),i=vn(i,this.array),s=vn(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=vn(e,this.array),i=vn(i,this.array),s=vn(s,this.array),r=vn(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==$c&&(t.usage=this.usage),t}}class Fu extends ve{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class ku extends ve{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class se extends ve{constructor(t,e,i){super(new Float32Array(t),e,i)}}let ap=0;const Dn=new fe,Za=new Be,Ps=new W,En=new Ms,xr=new Ms,je=new W;class Ae extends rr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ap++}),this.uuid=or(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Iu(t)?ku:Fu)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new oe().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Dn.makeRotationFromQuaternion(t),this.applyMatrix4(Dn),this}rotateX(t){return Dn.makeRotationX(t),this.applyMatrix4(Dn),this}rotateY(t){return Dn.makeRotationY(t),this.applyMatrix4(Dn),this}rotateZ(t){return Dn.makeRotationZ(t),this.applyMatrix4(Dn),this}translate(t,e,i){return Dn.makeTranslation(t,e,i),this.applyMatrix4(Dn),this}scale(t,e,i){return Dn.makeScale(t,e,i),this.applyMatrix4(Dn),this}lookAt(t){return Za.lookAt(t),Za.updateMatrix(),this.applyMatrix4(Za.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ps).negate(),this.translate(Ps.x,Ps.y,Ps.z),this}setFromPoints(t){const e=[];for(let i=0,s=t.length;i<s;i++){const r=t[i];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new se(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ms);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){const r=e[i];En.setFromBufferAttribute(r),this.morphTargetsRelative?(je.addVectors(this.boundingBox.min,En.min),this.boundingBox.expandByPoint(je),je.addVectors(this.boundingBox.max,En.max),this.boundingBox.expandByPoint(je)):(this.boundingBox.expandByPoint(En.min),this.boundingBox.expandByPoint(En.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ar);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new W,1/0);return}if(t){const i=this.boundingSphere.center;if(En.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];xr.setFromBufferAttribute(a),this.morphTargetsRelative?(je.addVectors(En.min,xr.min),En.expandByPoint(je),je.addVectors(En.max,xr.max),En.expandByPoint(je)):(En.expandByPoint(xr.min),En.expandByPoint(xr.max))}En.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)je.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(je));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)je.fromBufferAttribute(a,c),l&&(Ps.fromBufferAttribute(t,c),je.add(Ps)),s=Math.max(s,i.distanceToSquared(je))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.array,s=e.position.array,r=e.normal.array,o=e.uv.array,a=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ve(new Float32Array(4*a),4));const l=this.getAttribute("tangent").array,c=[],h=[];for(let T=0;T<a;T++)c[T]=new W,h[T]=new W;const u=new W,f=new W,d=new W,g=new Nt,v=new Nt,p=new Nt,m=new W,_=new W;function M(T,k,B){u.fromArray(s,T*3),f.fromArray(s,k*3),d.fromArray(s,B*3),g.fromArray(o,T*2),v.fromArray(o,k*2),p.fromArray(o,B*2),f.sub(u),d.sub(u),v.sub(g),p.sub(g);const Y=1/(v.x*p.y-p.x*v.y);isFinite(Y)&&(m.copy(f).multiplyScalar(p.y).addScaledVector(d,-v.y).multiplyScalar(Y),_.copy(d).multiplyScalar(v.x).addScaledVector(f,-p.x).multiplyScalar(Y),c[T].add(m),c[k].add(m),c[B].add(m),h[T].add(_),h[k].add(_),h[B].add(_))}let y=this.groups;y.length===0&&(y=[{start:0,count:i.length}]);for(let T=0,k=y.length;T<k;++T){const B=y[T],Y=B.start,I=B.count;for(let V=Y,Z=Y+I;V<Z;V+=3)M(i[V+0],i[V+1],i[V+2])}const C=new W,A=new W,w=new W,N=new W;function S(T){w.fromArray(r,T*3),N.copy(w);const k=c[T];C.copy(k),C.sub(w.multiplyScalar(w.dot(k))).normalize(),A.crossVectors(N,k);const Y=A.dot(h[T])<0?-1:1;l[T*4]=C.x,l[T*4+1]=C.y,l[T*4+2]=C.z,l[T*4+3]=Y}for(let T=0,k=y.length;T<k;++T){const B=y[T],Y=B.start,I=B.count;for(let V=Y,Z=Y+I;V<Z;V+=3)S(i[V+0]),S(i[V+1]),S(i[V+2])}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new ve(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);const s=new W,r=new W,o=new W,a=new W,l=new W,c=new W,h=new W,u=new W;if(t)for(let f=0,d=t.count;f<d;f+=3){const g=t.getX(f+0),v=t.getX(f+1),p=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,p),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,p),a.add(h),l.add(h),c.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)je.fromBufferAttribute(t,e),je.normalize(),t.setXYZ(e,je.x,je.y,je.z)}toNonIndexed(){function t(a,l){const c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h);let d=0,g=0;for(let v=0,p=l.length;v<p;v++){a.isInterleavedBufferAttribute?d=l[v]*a.data.stride+a.offset:d=l[v]*h;for(let m=0;m<h;m++)f[g++]=c[d++]}return new ve(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ae,i=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=t(l,i);e.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){const f=c[h],d=t(f,i);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const l in i){const c=i[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){const d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone(e));const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,h=o.length;c<h;c++){const u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const uh=new fe,Zi=new Vl,ho=new ar,fh=new W,Ds=new W,Is=new W,Us=new W,Ka=new W,uo=new W,fo=new Nt,po=new Nt,mo=new Nt,dh=new W,ph=new W,mh=new W,go=new W,xo=new W;class Pt extends Be{constructor(t=new Ae,e=new mn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){uo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=a[l],u=r[l];h!==0&&(Ka.fromBufferAttribute(u,t),o?uo.addScaledVector(Ka,h):uo.addScaledVector(Ka.sub(e),h))}e.add(uo)}return e}raycast(t,e){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ho.copy(i.boundingSphere),ho.applyMatrix4(r),Zi.copy(t.ray).recast(t.near),!(ho.containsPoint(Zi.origin)===!1&&(Zi.intersectSphere(ho,fh)===null||Zi.origin.distanceToSquared(fh)>(t.far-t.near)**2))&&(uh.copy(r).invert(),Zi.copy(t.ray).applyMatrix4(uh),!(i.boundingBox!==null&&Zi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Zi)))}_computeIntersections(t,e,i){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=f.length;g<v;g++){const p=f[g],m=o[p.materialIndex],_=Math.max(p.start,d.start),M=Math.min(a.count,Math.min(p.start+p.count,d.start+d.count));for(let y=_,C=M;y<C;y+=3){const A=a.getX(y),w=a.getX(y+1),N=a.getX(y+2);s=vo(this,m,t,i,c,h,u,A,w,N),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const g=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let p=g,m=v;p<m;p+=3){const _=a.getX(p),M=a.getX(p+1),y=a.getX(p+2);s=vo(this,o,t,i,c,h,u,_,M,y),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,v=f.length;g<v;g++){const p=f[g],m=o[p.materialIndex],_=Math.max(p.start,d.start),M=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let y=_,C=M;y<C;y+=3){const A=y,w=y+1,N=y+2;s=vo(this,m,t,i,c,h,u,A,w,N),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const g=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let p=g,m=v;p<m;p+=3){const _=p,M=p+1,y=p+2;s=vo(this,o,t,i,c,h,u,_,M,y),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}}function lp(n,t,e,i,s,r,o,a){let l;if(t.side===gn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===_i,a),l===null)return null;xo.copy(a),xo.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(xo);return c<e.near||c>e.far?null:{distance:c,point:xo.clone(),object:n}}function vo(n,t,e,i,s,r,o,a,l,c){n.getVertexPosition(a,Ds),n.getVertexPosition(l,Is),n.getVertexPosition(c,Us);const h=lp(n,t,e,i,Ds,Is,Us,go);if(h){s&&(fo.fromBufferAttribute(s,a),po.fromBufferAttribute(s,l),mo.fromBufferAttribute(s,c),h.uv=Xn.getInterpolation(go,Ds,Is,Us,fo,po,mo,new Nt)),r&&(fo.fromBufferAttribute(r,a),po.fromBufferAttribute(r,l),mo.fromBufferAttribute(r,c),h.uv1=Xn.getInterpolation(go,Ds,Is,Us,fo,po,mo,new Nt),h.uv2=h.uv1),o&&(dh.fromBufferAttribute(o,a),ph.fromBufferAttribute(o,l),mh.fromBufferAttribute(o,c),h.normal=Xn.getInterpolation(go,Ds,Is,Us,dh,ph,mh,new W),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const u={a,b:l,c,normal:new W,materialIndex:0};Xn.getNormal(Ds,Is,Us,u.normal),h.face=u}return h}class pe extends Ae{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],h=[],u=[];let f=0,d=0;g("z","y","x",-1,-1,i,e,t,o,r,0),g("z","y","x",1,-1,i,e,-t,o,r,1),g("x","z","y",1,1,t,i,e,s,o,2),g("x","z","y",1,-1,t,i,-e,s,o,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new se(c,3)),this.setAttribute("normal",new se(h,3)),this.setAttribute("uv",new se(u,2));function g(v,p,m,_,M,y,C,A,w,N,S){const T=y/w,k=C/N,B=y/2,Y=C/2,I=A/2,V=w+1,Z=N+1;let Q=0,nt=0;const pt=new W;for(let lt=0;lt<Z;lt++){const dt=lt*k-Y;for(let ut=0;ut<V;ut++){const tt=ut*T-B;pt[v]=tt*_,pt[p]=dt*M,pt[m]=I,c.push(pt.x,pt.y,pt.z),pt[v]=0,pt[p]=0,pt[m]=A>0?1:-1,h.push(pt.x,pt.y,pt.z),u.push(ut/w),u.push(1-lt/N),Q+=1}}for(let lt=0;lt<N;lt++)for(let dt=0;dt<w;dt++){const ut=f+dt+V*lt,tt=f+dt+V*(lt+1),rt=f+(dt+1)+V*(lt+1),vt=f+(dt+1)+V*lt;l.push(ut,tt,vt),l.push(tt,rt,vt),nt+=6}a.addGroup(d,nt,S),d+=nt,f+=Q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new pe(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function er(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function fn(n){const t={};for(let e=0;e<n.length;e++){const i=er(n[e]);for(const s in i)t[s]=i[s]}return t}function cp(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Bu(n){return n.getRenderTarget()===null?n.outputColorSpace:me.workingColorSpace}const hp={clone:er,merge:fn};var up=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,fp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ln extends cr{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=up,this.fragmentShader=fp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=er(t.uniforms),this.uniformsGroups=cp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class Hu extends Be{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new fe,this.projectionMatrix=new fe,this.projectionMatrixInverse=new fe,this.coordinateSystem=gi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}class Mn extends Hu{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=$o*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Da*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return $o*2*Math.atan(Math.tan(Da*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Da*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Ns=-90,zs=1;class dp extends Be{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Mn(Ns,zs,t,e);s.layers=this.layers,this.add(s);const r=new Mn(Ns,zs,t,e);r.layers=this.layers,this.add(r);const o=new Mn(Ns,zs,t,e);o.layers=this.layers,this.add(o);const a=new Mn(Ns,zs,t,e);a.layers=this.layers,this.add(a);const l=new Mn(Ns,zs,t,e);l.layers=this.layers,this.add(l);const c=new Mn(Ns,zs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(const c of e)this.remove(c);if(t===gi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===jo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=v,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class Gu extends xn{constructor(t,e,i,s,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:$s,super(t,e,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class pp extends yi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];e.encoding!==void 0&&(Pr("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),e.colorSpace=e.encoding===fs?Ne:yn),this.texture=new Gu(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:zn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new pe(5,5,5),r=new Ln({name:"CubemapFromEquirect",uniforms:er(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:gn,blending:Ni});r.uniforms.tEquirect.value=e;const o=new Pt(s,r),a=e.minFilter;return e.minFilter===Qs&&(e.minFilter=zn),new dp(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,s){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}}const ja=new W,mp=new W,gp=new oe;class Qi{constructor(t=new W(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const s=ja.subVectors(i,e).cross(mp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(ja),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||gp.getNormalMatrix(t),s=this.coplanarPoint(ja).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ki=new ar,_o=new W;class Xl{constructor(t=new Qi,e=new Qi,i=new Qi,s=new Qi,r=new Qi,o=new Qi){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=gi){const i=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],u=s[6],f=s[7],d=s[8],g=s[9],v=s[10],p=s[11],m=s[12],_=s[13],M=s[14],y=s[15];if(i[0].setComponents(l-r,f-c,p-d,y-m).normalize(),i[1].setComponents(l+r,f+c,p+d,y+m).normalize(),i[2].setComponents(l+o,f+h,p+g,y+_).normalize(),i[3].setComponents(l-o,f-h,p-g,y-_).normalize(),i[4].setComponents(l-a,f-u,p-v,y-M).normalize(),e===gi)i[5].setComponents(l+a,f+u,p+v,y+M).normalize();else if(e===jo)i[5].setComponents(a,u,v,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ki.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ki.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ki)}intersectsSprite(t){return Ki.center.set(0,0,0),Ki.radius=.7071067811865476,Ki.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ki)}intersectsSphere(t){const e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const s=e[i];if(_o.x=s.normal.x>0?t.max.x:t.min.x,_o.y=s.normal.y>0?t.max.y:t.min.y,_o.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(_o)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Vu(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function xp(n,t){const e=t.isWebGL2,i=new WeakMap;function s(c,h){const u=c.array,f=c.usage,d=u.byteLength,g=n.createBuffer();n.bindBuffer(h,g),n.bufferData(h,u,f),c.onUploadCallback();let v;if(u instanceof Float32Array)v=n.FLOAT;else if(u instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(e)v=n.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else v=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)v=n.SHORT;else if(u instanceof Uint32Array)v=n.UNSIGNED_INT;else if(u instanceof Int32Array)v=n.INT;else if(u instanceof Int8Array)v=n.BYTE;else if(u instanceof Uint8Array)v=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)v=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:g,type:v,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version,size:d}}function r(c,h,u){const f=h.array,d=h._updateRange,g=h.updateRanges;if(n.bindBuffer(u,c),d.count===-1&&g.length===0&&n.bufferSubData(u,0,f),g.length!==0){for(let v=0,p=g.length;v<p;v++){const m=g[v];e?n.bufferSubData(u,m.start*f.BYTES_PER_ELEMENT,f,m.start,m.count):n.bufferSubData(u,m.start*f.BYTES_PER_ELEMENT,f.subarray(m.start,m.start+m.count))}h.clearUpdateRanges()}d.count!==-1&&(e?n.bufferSubData(u,d.offset*f.BYTES_PER_ELEMENT,f,d.offset,d.count):n.bufferSubData(u,d.offset*f.BYTES_PER_ELEMENT,f.subarray(d.offset,d.offset+d.count)),d.count=-1),h.onUploadCallback()}function o(c){return c.isInterleavedBufferAttribute&&(c=c.data),i.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);const h=i.get(c);h&&(n.deleteBuffer(h.buffer),i.delete(c))}function l(c,h){if(c.isGLBufferAttribute){const f=i.get(c);(!f||f.version<c.version)&&i.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);const u=i.get(c);if(u===void 0)i.set(c,s(c,h));else if(u.version<c.version){if(u.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(u.buffer,c,h),u.version=c.version}}return{get:o,remove:a,update:l}}class tn extends Ae{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,u=t/a,f=e/l,d=[],g=[],v=[],p=[];for(let m=0;m<h;m++){const _=m*f-o;for(let M=0;M<c;M++){const y=M*u-r;g.push(y,-_,0),v.push(0,0,1),p.push(M/a),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let _=0;_<a;_++){const M=_+c*m,y=_+c*(m+1),C=_+1+c*(m+1),A=_+1+c*m;d.push(M,y,A),d.push(y,C,A)}this.setIndex(d),this.setAttribute("position",new se(g,3)),this.setAttribute("normal",new se(v,3)),this.setAttribute("uv",new se(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new tn(t.width,t.height,t.widthSegments,t.heightSegments)}}var vp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,_p=`#ifdef USE_ALPHAHASH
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
#endif`,Mp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,yp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Sp=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,bp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,wp=`#ifdef USE_AOMAP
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
#endif`,Ep=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Tp=`#ifdef USE_BATCHING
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
#endif`,Ap=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,Rp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Cp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Lp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Pp=`#ifdef USE_IRIDESCENCE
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
#endif`,Dp=`#ifdef USE_BUMPMAP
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
#endif`,Ip=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Up=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Np=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,zp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Op=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Fp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,kp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,Bp=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,Hp=`#define PI 3.141592653589793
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
} // validated`,Gp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Vp=`vec3 transformedNormal = objectNormal;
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
#endif`,Wp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Xp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,qp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Yp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Zp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Kp=`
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
}`,jp=`#ifdef USE_ENVMAP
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
#endif`,$p=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Jp=`#ifdef USE_ENVMAP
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
#endif`,Qp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,t0=`#ifdef USE_ENVMAP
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
#endif`,e0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,n0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,i0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,s0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,r0=`#ifdef USE_GRADIENTMAP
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
}`,o0=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,a0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,l0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,c0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,h0=`uniform bool receiveShadow;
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
#endif`,u0=`#ifdef USE_ENVMAP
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
#endif`,f0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,d0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,p0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,m0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,g0=`PhysicalMaterial material;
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
#endif`,x0=`struct PhysicalMaterial {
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
}`,v0=`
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
#endif`,_0=`#if defined( RE_IndirectDiffuse )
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
#endif`,M0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,y0=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,S0=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,b0=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,w0=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,E0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,T0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,A0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,R0=`#if defined( USE_POINTS_UV )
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
#endif`,C0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,L0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,P0=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,D0=`#ifdef USE_MORPHNORMALS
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
#endif`,I0=`#ifdef USE_MORPHTARGETS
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
#endif`,U0=`#ifdef USE_MORPHTARGETS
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
#endif`,N0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,z0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,O0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,F0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,k0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,B0=`#ifdef USE_NORMALMAP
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
#endif`,H0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,G0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,V0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,W0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,X0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,q0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Y0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Z0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,K0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,j0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,$0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,J0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Q0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,tm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,em=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,nm=`float getShadowMask() {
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
}`,im=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,sm=`#ifdef USE_SKINNING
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
#endif`,rm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,om=`#ifdef USE_SKINNING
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
#endif`,am=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,lm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,cm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,hm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,um=`#ifdef USE_TRANSMISSION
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
#endif`,fm=`#ifdef USE_TRANSMISSION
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
#endif`,dm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const xm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,vm=`uniform sampler2D t2D;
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
}`,_m=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Mm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,ym=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bm=`#include <common>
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
}`,wm=`#if DEPTH_PACKING == 3200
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
}`,Em=`#define DISTANCE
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
}`,Tm=`#define DISTANCE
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
}`,Am=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Rm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cm=`uniform float scale;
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
}`,Lm=`uniform vec3 diffuse;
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
}`,Pm=`#include <common>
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
}`,Dm=`uniform vec3 diffuse;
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
}`,Im=`#define LAMBERT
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
}`,Um=`#define LAMBERT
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
}`,Nm=`#define MATCAP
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
}`,zm=`#define MATCAP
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
}`,Om=`#define NORMAL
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
}`,Fm=`#define NORMAL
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
}`,km=`#define PHONG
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
}`,Bm=`#define PHONG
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
}`,Hm=`#define STANDARD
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
}`,Gm=`#define STANDARD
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
}`,Vm=`#define TOON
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
}`,Wm=`#define TOON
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
}`,Xm=`uniform float size;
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
}`,qm=`uniform vec3 diffuse;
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
}`,Ym=`#include <common>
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
}`,Zm=`uniform vec3 color;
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
}`,Km=`uniform float rotation;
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
}`,jm=`uniform vec3 diffuse;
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
}`,ne={alphahash_fragment:vp,alphahash_pars_fragment:_p,alphamap_fragment:Mp,alphamap_pars_fragment:yp,alphatest_fragment:Sp,alphatest_pars_fragment:bp,aomap_fragment:wp,aomap_pars_fragment:Ep,batching_pars_vertex:Tp,batching_vertex:Ap,begin_vertex:Rp,beginnormal_vertex:Cp,bsdfs:Lp,iridescence_fragment:Pp,bumpmap_pars_fragment:Dp,clipping_planes_fragment:Ip,clipping_planes_pars_fragment:Up,clipping_planes_pars_vertex:Np,clipping_planes_vertex:zp,color_fragment:Op,color_pars_fragment:Fp,color_pars_vertex:kp,color_vertex:Bp,common:Hp,cube_uv_reflection_fragment:Gp,defaultnormal_vertex:Vp,displacementmap_pars_vertex:Wp,displacementmap_vertex:Xp,emissivemap_fragment:qp,emissivemap_pars_fragment:Yp,colorspace_fragment:Zp,colorspace_pars_fragment:Kp,envmap_fragment:jp,envmap_common_pars_fragment:$p,envmap_pars_fragment:Jp,envmap_pars_vertex:Qp,envmap_physical_pars_fragment:u0,envmap_vertex:t0,fog_vertex:e0,fog_pars_vertex:n0,fog_fragment:i0,fog_pars_fragment:s0,gradientmap_pars_fragment:r0,lightmap_fragment:o0,lightmap_pars_fragment:a0,lights_lambert_fragment:l0,lights_lambert_pars_fragment:c0,lights_pars_begin:h0,lights_toon_fragment:f0,lights_toon_pars_fragment:d0,lights_phong_fragment:p0,lights_phong_pars_fragment:m0,lights_physical_fragment:g0,lights_physical_pars_fragment:x0,lights_fragment_begin:v0,lights_fragment_maps:_0,lights_fragment_end:M0,logdepthbuf_fragment:y0,logdepthbuf_pars_fragment:S0,logdepthbuf_pars_vertex:b0,logdepthbuf_vertex:w0,map_fragment:E0,map_pars_fragment:T0,map_particle_fragment:A0,map_particle_pars_fragment:R0,metalnessmap_fragment:C0,metalnessmap_pars_fragment:L0,morphcolor_vertex:P0,morphnormal_vertex:D0,morphtarget_pars_vertex:I0,morphtarget_vertex:U0,normal_fragment_begin:N0,normal_fragment_maps:z0,normal_pars_fragment:O0,normal_pars_vertex:F0,normal_vertex:k0,normalmap_pars_fragment:B0,clearcoat_normal_fragment_begin:H0,clearcoat_normal_fragment_maps:G0,clearcoat_pars_fragment:V0,iridescence_pars_fragment:W0,opaque_fragment:X0,packing:q0,premultiplied_alpha_fragment:Y0,project_vertex:Z0,dithering_fragment:K0,dithering_pars_fragment:j0,roughnessmap_fragment:$0,roughnessmap_pars_fragment:J0,shadowmap_pars_fragment:Q0,shadowmap_pars_vertex:tm,shadowmap_vertex:em,shadowmask_pars_fragment:nm,skinbase_vertex:im,skinning_pars_vertex:sm,skinning_vertex:rm,skinnormal_vertex:om,specularmap_fragment:am,specularmap_pars_fragment:lm,tonemapping_fragment:cm,tonemapping_pars_fragment:hm,transmission_fragment:um,transmission_pars_fragment:fm,uv_pars_fragment:dm,uv_pars_vertex:pm,uv_vertex:mm,worldpos_vertex:gm,background_vert:xm,background_frag:vm,backgroundCube_vert:_m,backgroundCube_frag:Mm,cube_vert:ym,cube_frag:Sm,depth_vert:bm,depth_frag:wm,distanceRGBA_vert:Em,distanceRGBA_frag:Tm,equirect_vert:Am,equirect_frag:Rm,linedashed_vert:Cm,linedashed_frag:Lm,meshbasic_vert:Pm,meshbasic_frag:Dm,meshlambert_vert:Im,meshlambert_frag:Um,meshmatcap_vert:Nm,meshmatcap_frag:zm,meshnormal_vert:Om,meshnormal_frag:Fm,meshphong_vert:km,meshphong_frag:Bm,meshphysical_vert:Hm,meshphysical_frag:Gm,meshtoon_vert:Vm,meshtoon_frag:Wm,points_vert:Xm,points_frag:qm,shadow_vert:Ym,shadow_frag:Zm,sprite_vert:Km,sprite_frag:jm},Lt={common:{diffuse:{value:new Wt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new oe},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new oe}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new oe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new oe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new oe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new oe},normalScale:{value:new Nt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new oe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new oe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new oe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new oe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Wt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Wt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0},uvTransform:{value:new oe}},sprite:{diffuse:{value:new Wt(16777215)},opacity:{value:1},center:{value:new Nt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new oe},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0}}},Qn={basic:{uniforms:fn([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.fog]),vertexShader:ne.meshbasic_vert,fragmentShader:ne.meshbasic_frag},lambert:{uniforms:fn([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new Wt(0)}}]),vertexShader:ne.meshlambert_vert,fragmentShader:ne.meshlambert_frag},phong:{uniforms:fn([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new Wt(0)},specular:{value:new Wt(1118481)},shininess:{value:30}}]),vertexShader:ne.meshphong_vert,fragmentShader:ne.meshphong_frag},standard:{uniforms:fn([Lt.common,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.roughnessmap,Lt.metalnessmap,Lt.fog,Lt.lights,{emissive:{value:new Wt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag},toon:{uniforms:fn([Lt.common,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.gradientmap,Lt.fog,Lt.lights,{emissive:{value:new Wt(0)}}]),vertexShader:ne.meshtoon_vert,fragmentShader:ne.meshtoon_frag},matcap:{uniforms:fn([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,{matcap:{value:null}}]),vertexShader:ne.meshmatcap_vert,fragmentShader:ne.meshmatcap_frag},points:{uniforms:fn([Lt.points,Lt.fog]),vertexShader:ne.points_vert,fragmentShader:ne.points_frag},dashed:{uniforms:fn([Lt.common,Lt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ne.linedashed_vert,fragmentShader:ne.linedashed_frag},depth:{uniforms:fn([Lt.common,Lt.displacementmap]),vertexShader:ne.depth_vert,fragmentShader:ne.depth_frag},normal:{uniforms:fn([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,{opacity:{value:1}}]),vertexShader:ne.meshnormal_vert,fragmentShader:ne.meshnormal_frag},sprite:{uniforms:fn([Lt.sprite,Lt.fog]),vertexShader:ne.sprite_vert,fragmentShader:ne.sprite_frag},background:{uniforms:{uvTransform:{value:new oe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ne.background_vert,fragmentShader:ne.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:ne.backgroundCube_vert,fragmentShader:ne.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ne.cube_vert,fragmentShader:ne.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ne.equirect_vert,fragmentShader:ne.equirect_frag},distanceRGBA:{uniforms:fn([Lt.common,Lt.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ne.distanceRGBA_vert,fragmentShader:ne.distanceRGBA_frag},shadow:{uniforms:fn([Lt.lights,Lt.fog,{color:{value:new Wt(0)},opacity:{value:1}}]),vertexShader:ne.shadow_vert,fragmentShader:ne.shadow_frag}};Qn.physical={uniforms:fn([Qn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new oe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new oe},clearcoatNormalScale:{value:new Nt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new oe},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new oe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new oe},sheen:{value:0},sheenColor:{value:new Wt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new oe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new oe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new oe},transmissionSamplerSize:{value:new Nt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new oe},attenuationDistance:{value:0},attenuationColor:{value:new Wt(0)},specularColor:{value:new Wt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new oe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new oe},anisotropyVector:{value:new Nt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new oe}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag};const Mo={r:0,b:0,g:0};function $m(n,t,e,i,s,r,o){const a=new Wt(0);let l=r===!0?0:1,c,h,u=null,f=0,d=null;function g(p,m){let _=!1,M=m.isScene===!0?m.background:null;M&&M.isTexture&&(M=(m.backgroundBlurriness>0?e:t).get(M)),M===null?v(a,l):M&&M.isColor&&(v(M,1),_=!0);const y=n.xr.getEnvironmentBlendMode();y==="additive"?i.buffers.color.setClear(0,0,0,1,o):y==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||_)&&n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil),M&&(M.isCubeTexture||M.mapping===ca)?(h===void 0&&(h=new Pt(new pe(1,1,1),new Ln({name:"BackgroundCubeMaterial",uniforms:er(Qn.backgroundCube.uniforms),vertexShader:Qn.backgroundCube.vertexShader,fragmentShader:Qn.backgroundCube.fragmentShader,side:gn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(C,A,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),h.material.uniforms.envMap.value=M,h.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=m.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,h.material.toneMapped=me.getTransfer(M.colorSpace)!==ye,(u!==M||f!==M.version||d!==n.toneMapping)&&(h.material.needsUpdate=!0,u=M,f=M.version,d=n.toneMapping),h.layers.enableAll(),p.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new Pt(new tn(2,2),new Ln({name:"BackgroundMaterial",uniforms:er(Qn.background.uniforms),vertexShader:Qn.background.vertexShader,fragmentShader:Qn.background.fragmentShader,side:_i,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,c.material.toneMapped=me.getTransfer(M.colorSpace)!==ye,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||f!==M.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,u=M,f=M.version,d=n.toneMapping),c.layers.enableAll(),p.unshift(c,c.geometry,c.material,0,0,null))}function v(p,m){p.getRGB(Mo,Bu(n)),i.buffers.color.setClear(Mo.r,Mo.g,Mo.b,m,o)}return{getClearColor:function(){return a},setClearColor:function(p,m=1){a.set(p),l=m,v(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(p){l=p,v(a,l)},render:g}}function Jm(n,t,e,i){const s=n.getParameter(n.MAX_VERTEX_ATTRIBS),r=i.isWebGL2?null:t.get("OES_vertex_array_object"),o=i.isWebGL2||r!==null,a={},l=p(null);let c=l,h=!1;function u(I,V,Z,Q,nt){let pt=!1;if(o){const lt=v(Q,Z,V);c!==lt&&(c=lt,d(c.object)),pt=m(I,Q,Z,nt),pt&&_(I,Q,Z,nt)}else{const lt=V.wireframe===!0;(c.geometry!==Q.id||c.program!==Z.id||c.wireframe!==lt)&&(c.geometry=Q.id,c.program=Z.id,c.wireframe=lt,pt=!0)}nt!==null&&e.update(nt,n.ELEMENT_ARRAY_BUFFER),(pt||h)&&(h=!1,N(I,V,Z,Q),nt!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(nt).buffer))}function f(){return i.isWebGL2?n.createVertexArray():r.createVertexArrayOES()}function d(I){return i.isWebGL2?n.bindVertexArray(I):r.bindVertexArrayOES(I)}function g(I){return i.isWebGL2?n.deleteVertexArray(I):r.deleteVertexArrayOES(I)}function v(I,V,Z){const Q=Z.wireframe===!0;let nt=a[I.id];nt===void 0&&(nt={},a[I.id]=nt);let pt=nt[V.id];pt===void 0&&(pt={},nt[V.id]=pt);let lt=pt[Q];return lt===void 0&&(lt=p(f()),pt[Q]=lt),lt}function p(I){const V=[],Z=[],Q=[];for(let nt=0;nt<s;nt++)V[nt]=0,Z[nt]=0,Q[nt]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:V,enabledAttributes:Z,attributeDivisors:Q,object:I,attributes:{},index:null}}function m(I,V,Z,Q){const nt=c.attributes,pt=V.attributes;let lt=0;const dt=Z.getAttributes();for(const ut in dt)if(dt[ut].location>=0){const rt=nt[ut];let vt=pt[ut];if(vt===void 0&&(ut==="instanceMatrix"&&I.instanceMatrix&&(vt=I.instanceMatrix),ut==="instanceColor"&&I.instanceColor&&(vt=I.instanceColor)),rt===void 0||rt.attribute!==vt||vt&&rt.data!==vt.data)return!0;lt++}return c.attributesNum!==lt||c.index!==Q}function _(I,V,Z,Q){const nt={},pt=V.attributes;let lt=0;const dt=Z.getAttributes();for(const ut in dt)if(dt[ut].location>=0){let rt=pt[ut];rt===void 0&&(ut==="instanceMatrix"&&I.instanceMatrix&&(rt=I.instanceMatrix),ut==="instanceColor"&&I.instanceColor&&(rt=I.instanceColor));const vt={};vt.attribute=rt,rt&&rt.data&&(vt.data=rt.data),nt[ut]=vt,lt++}c.attributes=nt,c.attributesNum=lt,c.index=Q}function M(){const I=c.newAttributes;for(let V=0,Z=I.length;V<Z;V++)I[V]=0}function y(I){C(I,0)}function C(I,V){const Z=c.newAttributes,Q=c.enabledAttributes,nt=c.attributeDivisors;Z[I]=1,Q[I]===0&&(n.enableVertexAttribArray(I),Q[I]=1),nt[I]!==V&&((i.isWebGL2?n:t.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](I,V),nt[I]=V)}function A(){const I=c.newAttributes,V=c.enabledAttributes;for(let Z=0,Q=V.length;Z<Q;Z++)V[Z]!==I[Z]&&(n.disableVertexAttribArray(Z),V[Z]=0)}function w(I,V,Z,Q,nt,pt,lt){lt===!0?n.vertexAttribIPointer(I,V,Z,nt,pt):n.vertexAttribPointer(I,V,Z,Q,nt,pt)}function N(I,V,Z,Q){if(i.isWebGL2===!1&&(I.isInstancedMesh||Q.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;M();const nt=Q.attributes,pt=Z.getAttributes(),lt=V.defaultAttributeValues;for(const dt in pt){const ut=pt[dt];if(ut.location>=0){let tt=nt[dt];if(tt===void 0&&(dt==="instanceMatrix"&&I.instanceMatrix&&(tt=I.instanceMatrix),dt==="instanceColor"&&I.instanceColor&&(tt=I.instanceColor)),tt!==void 0){const rt=tt.normalized,vt=tt.itemSize,$=e.get(tt);if($===void 0)continue;const st=$.buffer,mt=$.type,xt=$.bytesPerElement,Mt=i.isWebGL2===!0&&(mt===n.INT||mt===n.UNSIGNED_INT||tt.gpuType===Su);if(tt.isInterleavedBufferAttribute){const bt=tt.data,x=bt.stride,L=tt.offset;if(bt.isInstancedInterleavedBuffer){for(let R=0;R<ut.locationSize;R++)C(ut.location+R,bt.meshPerAttribute);I.isInstancedMesh!==!0&&Q._maxInstanceCount===void 0&&(Q._maxInstanceCount=bt.meshPerAttribute*bt.count)}else for(let R=0;R<ut.locationSize;R++)y(ut.location+R);n.bindBuffer(n.ARRAY_BUFFER,st);for(let R=0;R<ut.locationSize;R++)w(ut.location+R,vt/ut.locationSize,mt,rt,x*xt,(L+vt/ut.locationSize*R)*xt,Mt)}else{if(tt.isInstancedBufferAttribute){for(let bt=0;bt<ut.locationSize;bt++)C(ut.location+bt,tt.meshPerAttribute);I.isInstancedMesh!==!0&&Q._maxInstanceCount===void 0&&(Q._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let bt=0;bt<ut.locationSize;bt++)y(ut.location+bt);n.bindBuffer(n.ARRAY_BUFFER,st);for(let bt=0;bt<ut.locationSize;bt++)w(ut.location+bt,vt/ut.locationSize,mt,rt,vt*xt,vt/ut.locationSize*bt*xt,Mt)}}else if(lt!==void 0){const rt=lt[dt];if(rt!==void 0)switch(rt.length){case 2:n.vertexAttrib2fv(ut.location,rt);break;case 3:n.vertexAttrib3fv(ut.location,rt);break;case 4:n.vertexAttrib4fv(ut.location,rt);break;default:n.vertexAttrib1fv(ut.location,rt)}}}}A()}function S(){B();for(const I in a){const V=a[I];for(const Z in V){const Q=V[Z];for(const nt in Q)g(Q[nt].object),delete Q[nt];delete V[Z]}delete a[I]}}function T(I){if(a[I.id]===void 0)return;const V=a[I.id];for(const Z in V){const Q=V[Z];for(const nt in Q)g(Q[nt].object),delete Q[nt];delete V[Z]}delete a[I.id]}function k(I){for(const V in a){const Z=a[V];if(Z[I.id]===void 0)continue;const Q=Z[I.id];for(const nt in Q)g(Q[nt].object),delete Q[nt];delete Z[I.id]}}function B(){Y(),h=!0,c!==l&&(c=l,d(c.object))}function Y(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:u,reset:B,resetDefaultState:Y,dispose:S,releaseStatesOfGeometry:T,releaseStatesOfProgram:k,initAttributes:M,enableAttribute:y,disableUnusedAttributes:A}}function Qm(n,t,e,i){const s=i.isWebGL2;let r;function o(h){r=h}function a(h,u){n.drawArrays(r,h,u),e.update(u,r,1)}function l(h,u,f){if(f===0)return;let d,g;if(s)d=n,g="drawArraysInstanced";else if(d=t.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",d===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}d[g](r,h,u,f),e.update(u,r,f)}function c(h,u,f){if(f===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<f;g++)this.render(h[g],u[g]);else{d.multiDrawArraysWEBGL(r,h,0,u,0,f);let g=0;for(let v=0;v<f;v++)g+=u[v];e.update(g,r,1)}}this.setMode=o,this.render=a,this.renderInstances=l,this.renderMultiDraw=c}function tg(n,t,e){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const w=t.get("EXT_texture_filter_anisotropic");i=n.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(w){if(w==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}const o=typeof WebGL2RenderingContext<"u"&&n.constructor.name==="WebGL2RenderingContext";let a=e.precision!==void 0?e.precision:"highp";const l=r(a);l!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",l,"instead."),a=l);const c=o||t.has("WEBGL_draw_buffers"),h=e.logarithmicDepthBuffer===!0,u=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),f=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),d=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),v=n.getParameter(n.MAX_VERTEX_ATTRIBS),p=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),m=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),M=f>0,y=o||t.has("OES_texture_float"),C=M&&y,A=o?n.getParameter(n.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:c,getMaxAnisotropy:s,getMaxPrecision:r,precision:a,logarithmicDepthBuffer:h,maxTextures:u,maxVertexTextures:f,maxTextureSize:d,maxCubemapSize:g,maxAttributes:v,maxVertexUniforms:p,maxVaryings:m,maxFragmentUniforms:_,vertexTextures:M,floatFragmentTextures:y,floatVertexTextures:C,maxSamples:A}}function eg(n){const t=this;let e=null,i=0,s=!1,r=!1;const o=new Qi,a=new oe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||i!==0||s;return s=f,i=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){const g=u.clippingPlanes,v=u.clipIntersection,p=u.clipShadows,m=n.get(u);if(!s||g===null||g.length===0||r&&!p)r?h(null):c();else{const _=r?0:i,M=_*4;let y=m.clippingState||null;l.value=y,y=h(g,f,M,d);for(let C=0;C!==M;++C)y[C]=e[C];m.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,f,d,g){const v=u!==null?u.length:0;let p=null;if(v!==0){if(p=l.value,g!==!0||p===null){const m=d+v*4,_=f.matrixWorldInverse;a.getNormalMatrix(_),(p===null||p.length<m)&&(p=new Float32Array(m));for(let M=0,y=d;M!==v;++M,y+=4)o.copy(u[M]).applyMatrix4(_,a),o.normal.toArray(p,y),p[y+3]=o.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,p}}function ng(n){let t=new WeakMap;function e(o,a){return a===Ml?o.mapping=$s:a===yl&&(o.mapping=Js),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===Ml||a===yl)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new pp(l.height/2);return c.fromEquirectangularTexture(n,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}class ua extends Hu{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const Hs=4,gh=[.125,.215,.35,.446,.526,.582],is=20,$a=new ua,xh=new Wt;let Ja=null,Qa=0,tl=0;const ts=(1+Math.sqrt(5))/2,Os=1/ts,vh=[new W(1,1,1),new W(-1,1,1),new W(1,1,-1),new W(-1,1,-1),new W(0,ts,Os),new W(0,ts,-Os),new W(Os,0,ts),new W(-Os,0,ts),new W(ts,Os,0),new W(-ts,Os,0)];class El{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){Ja=this._renderer.getRenderTarget(),Qa=this._renderer.getActiveCubeFace(),tl=this._renderer.getActiveMipmapLevel(),this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=yh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Mh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ja,Qa,tl),t.scissorTest=!1,yo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===$s||t.mapping===Js?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ja=this._renderer.getRenderTarget(),Qa=this._renderer.getActiveCubeFace(),tl=this._renderer.getActiveMipmapLevel();const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:zn,minFilter:zn,generateMipmaps:!1,type:Fr,format:qn,colorSpace:Mi,depthBuffer:!1},s=_h(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=_h(t,e,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ig(r)),this._blurMaterial=sg(r,t,e)}return s}_compileMaterial(t){const e=new Pt(this._lodPlanes[0],t);this._renderer.compile(e,$a)}_sceneToCubeUV(t,e,i,s){const a=new Mn(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(xh),h.toneMapping=zi,h.autoClear=!1;const d=new mn({name:"PMREM.Background",side:gn,depthWrite:!1,depthTest:!1}),g=new Pt(new pe,d);let v=!1;const p=t.background;p?p.isColor&&(d.color.copy(p),t.background=null,v=!0):(d.color.copy(xh),v=!0);for(let m=0;m<6;m++){const _=m%3;_===0?(a.up.set(0,l[m],0),a.lookAt(c[m],0,0)):_===1?(a.up.set(0,0,l[m]),a.lookAt(0,c[m],0)):(a.up.set(0,l[m],0),a.lookAt(0,0,c[m]));const M=this._cubeSize;yo(s,_*M,m>2?M:0,M,M),h.setRenderTarget(s),v&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=p}_textureToCubeUV(t,e){const i=this._renderer,s=t.mapping===$s||t.mapping===Js;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=yh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Mh());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new Pt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const l=this._cubeSize;yo(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,$a)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){const r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=vh[(s-1)%vh.length];this._blur(t,s-1,s,r,o)}e.autoClear=i}_blur(t,e,i,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new Pt(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*is-1),v=r/g,p=isFinite(r)?1+Math.floor(h*v):is;p>is&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${is}`);const m=[];let _=0;for(let w=0;w<is;++w){const N=w/v,S=Math.exp(-N*N/2);m.push(S),w===0?_+=S:w<p&&(_+=2*S)}for(let w=0;w<m.length;w++)m[w]=m[w]/_;f.envMap.value=t.texture,f.samples.value=p,f.weights.value=m,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:M}=this;f.dTheta.value=g,f.mipInt.value=M-i;const y=this._sizeLods[s],C=3*y*(s>M-Hs?s-M+Hs:0),A=4*(this._cubeSize-y);yo(e,C,A,3*y,2*y),l.setRenderTarget(e),l.render(u,$a)}}function ig(n){const t=[],e=[],i=[];let s=n;const r=n-Hs+1+gh.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let l=1/a;o>n-Hs?l=gh[o-n+Hs-1]:o===0&&(l=0),i.push(l);const c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,v=3,p=2,m=1,_=new Float32Array(v*g*d),M=new Float32Array(p*g*d),y=new Float32Array(m*g*d);for(let A=0;A<d;A++){const w=A%3*2/3-1,N=A>2?0:-1,S=[w,N,0,w+2/3,N,0,w+2/3,N+1,0,w,N,0,w+2/3,N+1,0,w,N+1,0];_.set(S,v*g*A),M.set(f,p*g*A);const T=[A,A,A,A,A,A];y.set(T,m*g*A)}const C=new Ae;C.setAttribute("position",new ve(_,v)),C.setAttribute("uv",new ve(M,p)),C.setAttribute("faceIndex",new ve(y,m)),t.push(C),s>Hs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function _h(n,t,e){const i=new yi(n,t,e);return i.texture.mapping=ca,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function yo(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function sg(n,t,e){const i=new Float32Array(is),s=new W(0,1,0);return new Ln({name:"SphericalGaussianBlur",defines:{n:is,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:ql(),fragmentShader:`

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
		`,blending:Ni,depthTest:!1,depthWrite:!1})}function Mh(){return new Ln({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ql(),fragmentShader:`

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
		`,blending:Ni,depthTest:!1,depthWrite:!1})}function yh(){return new Ln({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ql(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ni,depthTest:!1,depthWrite:!1})}function ql(){return`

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
	`}function rg(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){const l=a.mapping,c=l===Ml||l===yl,h=l===$s||l===Js;if(c||h)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let u=t.get(a);return e===null&&(e=new El(n)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),t.set(a,u),u.texture}else{if(t.has(a))return t.get(a).texture;{const u=a.image;if(c&&u&&u.height>0||h&&u&&s(u)){e===null&&(e=new El(n));const f=c?e.fromEquirectangular(a):e.fromCubemap(a);return t.set(a,f),a.addEventListener("dispose",r),f.texture}else return null}}}return a}function s(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function og(n){const t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(i){i.isWebGL2?(e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance")):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(i){const s=e(i);return s===null&&console.warn("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function ag(n,t,e,i){const s={},r=new WeakMap;function o(u){const f=u.target;f.index!==null&&t.remove(f.index);for(const g in f.attributes)t.remove(f.attributes[g]);for(const g in f.morphAttributes){const v=f.morphAttributes[g];for(let p=0,m=v.length;p<m;p++)t.remove(v[p])}f.removeEventListener("dispose",o),delete s[f.id];const d=r.get(f);d&&(t.remove(d),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function l(u){const f=u.attributes;for(const g in f)t.update(f[g],n.ARRAY_BUFFER);const d=u.morphAttributes;for(const g in d){const v=d[g];for(let p=0,m=v.length;p<m;p++)t.update(v[p],n.ARRAY_BUFFER)}}function c(u){const f=[],d=u.index,g=u.attributes.position;let v=0;if(d!==null){const _=d.array;v=d.version;for(let M=0,y=_.length;M<y;M+=3){const C=_[M+0],A=_[M+1],w=_[M+2];f.push(C,A,A,w,w,C)}}else if(g!==void 0){const _=g.array;v=g.version;for(let M=0,y=_.length/3-1;M<y;M+=3){const C=M+0,A=M+1,w=M+2;f.push(C,A,A,w,w,C)}}else return;const p=new(Iu(f)?ku:Fu)(f,1);p.version=v;const m=r.get(u);m&&t.remove(m),r.set(u,p)}function h(u){const f=r.get(u);if(f){const d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function lg(n,t,e,i){const s=i.isWebGL2;let r;function o(d){r=d}let a,l;function c(d){a=d.type,l=d.bytesPerElement}function h(d,g){n.drawElements(r,g,a,d*l),e.update(g,r,1)}function u(d,g,v){if(v===0)return;let p,m;if(s)p=n,m="drawElementsInstanced";else if(p=t.get("ANGLE_instanced_arrays"),m="drawElementsInstancedANGLE",p===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[m](r,g,a,d*l,v),e.update(g,r,v)}function f(d,g,v){if(v===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<v;m++)this.render(d[m]/l,g[m]);else{p.multiDrawElementsWEBGL(r,g,0,a,d,0,v);let m=0;for(let _=0;_<v;_++)m+=g[_];e.update(m,r,1)}}this.setMode=o,this.setIndex=c,this.render=h,this.renderInstances=u,this.renderMultiDraw=f}function cg(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function hg(n,t){return n[0]-t[0]}function ug(n,t){return Math.abs(t[1])-Math.abs(n[1])}function fg(n,t,e){const i={},s=new Float32Array(8),r=new WeakMap,o=new qe,a=[];for(let c=0;c<8;c++)a[c]=[c,0];function l(c,h,u){const f=c.morphTargetInfluences;if(t.isWebGL2===!0){const g=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,v=g!==void 0?g.length:0;let p=r.get(h);if(p===void 0||p.count!==v){let V=function(){Y.dispose(),r.delete(h),h.removeEventListener("dispose",V)};var d=V;p!==void 0&&p.texture.dispose();const M=h.morphAttributes.position!==void 0,y=h.morphAttributes.normal!==void 0,C=h.morphAttributes.color!==void 0,A=h.morphAttributes.position||[],w=h.morphAttributes.normal||[],N=h.morphAttributes.color||[];let S=0;M===!0&&(S=1),y===!0&&(S=2),C===!0&&(S=3);let T=h.attributes.position.count*S,k=1;T>t.maxTextureSize&&(k=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);const B=new Float32Array(T*k*4*v),Y=new zu(B,T,k,v);Y.type=Ui,Y.needsUpdate=!0;const I=S*4;for(let Z=0;Z<v;Z++){const Q=A[Z],nt=w[Z],pt=N[Z],lt=T*k*4*Z;for(let dt=0;dt<Q.count;dt++){const ut=dt*I;M===!0&&(o.fromBufferAttribute(Q,dt),B[lt+ut+0]=o.x,B[lt+ut+1]=o.y,B[lt+ut+2]=o.z,B[lt+ut+3]=0),y===!0&&(o.fromBufferAttribute(nt,dt),B[lt+ut+4]=o.x,B[lt+ut+5]=o.y,B[lt+ut+6]=o.z,B[lt+ut+7]=0),C===!0&&(o.fromBufferAttribute(pt,dt),B[lt+ut+8]=o.x,B[lt+ut+9]=o.y,B[lt+ut+10]=o.z,B[lt+ut+11]=pt.itemSize===4?o.w:1)}}p={count:v,texture:Y,size:new Nt(T,k)},r.set(h,p),h.addEventListener("dispose",V)}let m=0;for(let M=0;M<f.length;M++)m+=f[M];const _=h.morphTargetsRelative?1:1-m;u.getUniforms().setValue(n,"morphTargetBaseInfluence",_),u.getUniforms().setValue(n,"morphTargetInfluences",f),u.getUniforms().setValue(n,"morphTargetsTexture",p.texture,e),u.getUniforms().setValue(n,"morphTargetsTextureSize",p.size)}else{const g=f===void 0?0:f.length;let v=i[h.id];if(v===void 0||v.length!==g){v=[];for(let y=0;y<g;y++)v[y]=[y,0];i[h.id]=v}for(let y=0;y<g;y++){const C=v[y];C[0]=y,C[1]=f[y]}v.sort(ug);for(let y=0;y<8;y++)y<g&&v[y][1]?(a[y][0]=v[y][0],a[y][1]=v[y][1]):(a[y][0]=Number.MAX_SAFE_INTEGER,a[y][1]=0);a.sort(hg);const p=h.morphAttributes.position,m=h.morphAttributes.normal;let _=0;for(let y=0;y<8;y++){const C=a[y],A=C[0],w=C[1];A!==Number.MAX_SAFE_INTEGER&&w?(p&&h.getAttribute("morphTarget"+y)!==p[A]&&h.setAttribute("morphTarget"+y,p[A]),m&&h.getAttribute("morphNormal"+y)!==m[A]&&h.setAttribute("morphNormal"+y,m[A]),s[y]=w,_+=w):(p&&h.hasAttribute("morphTarget"+y)===!0&&h.deleteAttribute("morphTarget"+y),m&&h.hasAttribute("morphNormal"+y)===!0&&h.deleteAttribute("morphNormal"+y),s[y]=0)}const M=h.morphTargetsRelative?1:1-_;u.getUniforms().setValue(n,"morphTargetBaseInfluence",M),u.getUniforms().setValue(n,"morphTargetInfluences",s)}}return{update:l}}function dg(n,t,e,i){let s=new WeakMap;function r(l){const c=i.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function o(){s=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}class Wu extends xn{constructor(t,e,i,s,r,o,a,l,c,h){if(h=h!==void 0?h:us,h!==us&&h!==tr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===us&&(i=Ii),i===void 0&&h===tr&&(i=hs),super(null,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:pn,this.minFilter=l!==void 0?l:pn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const Xu=new xn,qu=new Wu(1,1);qu.compareFunction=Du;const Yu=new zu,Zu=new $d,Ku=new Gu,Sh=[],bh=[],wh=new Float32Array(16),Eh=new Float32Array(9),Th=new Float32Array(4);function hr(n,t,e){const i=n[0];if(i<=0||i>0)return n;const s=t*e;let r=Sh[s];if(r===void 0&&(r=new Float32Array(s),Sh[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Ye(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Ze(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function fa(n,t){let e=bh[t];e===void 0&&(e=new Int32Array(t),bh[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function pg(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function mg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;n.uniform2fv(this.addr,t),Ze(e,t)}}function gg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ye(e,t))return;n.uniform3fv(this.addr,t),Ze(e,t)}}function xg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;n.uniform4fv(this.addr,t),Ze(e,t)}}function vg(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ye(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Ze(e,t)}else{if(Ye(e,i))return;Th.set(i),n.uniformMatrix2fv(this.addr,!1,Th),Ze(e,i)}}function _g(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ye(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Ze(e,t)}else{if(Ye(e,i))return;Eh.set(i),n.uniformMatrix3fv(this.addr,!1,Eh),Ze(e,i)}}function Mg(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ye(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Ze(e,t)}else{if(Ye(e,i))return;wh.set(i),n.uniformMatrix4fv(this.addr,!1,wh),Ze(e,i)}}function yg(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Sg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;n.uniform2iv(this.addr,t),Ze(e,t)}}function bg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ye(e,t))return;n.uniform3iv(this.addr,t),Ze(e,t)}}function wg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;n.uniform4iv(this.addr,t),Ze(e,t)}}function Eg(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Tg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;n.uniform2uiv(this.addr,t),Ze(e,t)}}function Ag(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ye(e,t))return;n.uniform3uiv(this.addr,t),Ze(e,t)}}function Rg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;n.uniform4uiv(this.addr,t),Ze(e,t)}}function Cg(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);const r=this.type===n.SAMPLER_2D_SHADOW?qu:Xu;e.setTexture2D(t||r,s)}function Lg(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Zu,s)}function Pg(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Ku,s)}function Dg(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Yu,s)}function Ig(n){switch(n){case 5126:return pg;case 35664:return mg;case 35665:return gg;case 35666:return xg;case 35674:return vg;case 35675:return _g;case 35676:return Mg;case 5124:case 35670:return yg;case 35667:case 35671:return Sg;case 35668:case 35672:return bg;case 35669:case 35673:return wg;case 5125:return Eg;case 36294:return Tg;case 36295:return Ag;case 36296:return Rg;case 35678:case 36198:case 36298:case 36306:case 35682:return Cg;case 35679:case 36299:case 36307:return Lg;case 35680:case 36300:case 36308:case 36293:return Pg;case 36289:case 36303:case 36311:case 36292:return Dg}}function Ug(n,t){n.uniform1fv(this.addr,t)}function Ng(n,t){const e=hr(t,this.size,2);n.uniform2fv(this.addr,e)}function zg(n,t){const e=hr(t,this.size,3);n.uniform3fv(this.addr,e)}function Og(n,t){const e=hr(t,this.size,4);n.uniform4fv(this.addr,e)}function Fg(n,t){const e=hr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function kg(n,t){const e=hr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Bg(n,t){const e=hr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Hg(n,t){n.uniform1iv(this.addr,t)}function Gg(n,t){n.uniform2iv(this.addr,t)}function Vg(n,t){n.uniform3iv(this.addr,t)}function Wg(n,t){n.uniform4iv(this.addr,t)}function Xg(n,t){n.uniform1uiv(this.addr,t)}function qg(n,t){n.uniform2uiv(this.addr,t)}function Yg(n,t){n.uniform3uiv(this.addr,t)}function Zg(n,t){n.uniform4uiv(this.addr,t)}function Kg(n,t,e){const i=this.cache,s=t.length,r=fa(e,s);Ye(i,r)||(n.uniform1iv(this.addr,r),Ze(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Xu,r[o])}function jg(n,t,e){const i=this.cache,s=t.length,r=fa(e,s);Ye(i,r)||(n.uniform1iv(this.addr,r),Ze(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Zu,r[o])}function $g(n,t,e){const i=this.cache,s=t.length,r=fa(e,s);Ye(i,r)||(n.uniform1iv(this.addr,r),Ze(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Ku,r[o])}function Jg(n,t,e){const i=this.cache,s=t.length,r=fa(e,s);Ye(i,r)||(n.uniform1iv(this.addr,r),Ze(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Yu,r[o])}function Qg(n){switch(n){case 5126:return Ug;case 35664:return Ng;case 35665:return zg;case 35666:return Og;case 35674:return Fg;case 35675:return kg;case 35676:return Bg;case 5124:case 35670:return Hg;case 35667:case 35671:return Gg;case 35668:case 35672:return Vg;case 35669:case 35673:return Wg;case 5125:return Xg;case 36294:return qg;case 36295:return Yg;case 36296:return Zg;case 35678:case 36198:case 36298:case 36306:case 35682:return Kg;case 35679:case 36299:case 36307:return jg;case 35680:case 36300:case 36308:case 36293:return $g;case 36289:case 36303:case 36311:case 36292:return Jg}}class t1{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Ig(e.type)}}class e1{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Qg(e.type)}}class n1{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],i)}}}const el=/(\w+)(\])?(\[|\.)?/g;function Ah(n,t){n.seq.push(t),n.map[t.id]=t}function i1(n,t,e){const i=n.name,s=i.length;for(el.lastIndex=0;;){const r=el.exec(i),o=el.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Ah(e,c===void 0?new t1(a,n,t):new e1(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new n1(a),Ah(e,u)),e=u}}}class zo{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);i1(r,o,this)}}setValue(t,e,i,s){const r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){const s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){const i=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&i.push(o)}return i}}function Rh(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const s1=37297;let r1=0;function o1(n,t){const e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}function a1(n){const t=me.getPrimaries(me.workingColorSpace),e=me.getPrimaries(n);let i;switch(t===e?i="":t===Ko&&e===Zo?i="LinearDisplayP3ToLinearSRGB":t===Zo&&e===Ko&&(i="LinearSRGBToLinearDisplayP3"),n){case Mi:case ha:return[i,"LinearTransferOETF"];case Ne:case Gl:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[i,"LinearTransferOETF"]}}function Ch(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+o1(n.getShaderSource(t),o)}else return s}function l1(n,t){const e=a1(t);return`vec4 ${n}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function c1(n,t){let e;switch(t){case Sd:e="Linear";break;case bd:e="Reinhard";break;case wd:e="OptimizedCineon";break;case Mu:e="ACESFilmic";break;case Td:e="AgX";break;case Ed:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function h1(n){return[n.extensionDerivatives||n.envMapCubeUVHeight||n.bumpMap||n.normalMapTangentSpace||n.clearcoatNormalMap||n.flatShading||n.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(n.extensionFragDepth||n.logarithmicDepthBuffer)&&n.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",n.extensionDrawBuffers&&n.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(n.extensionShaderTextureLOD||n.envMap||n.transmission)&&n.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Gs).join(`
`)}function u1(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(Gs).join(`
`)}function f1(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function d1(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(t,s),o=r.name;let a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Gs(n){return n!==""}function Lh(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Ph(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const p1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Tl(n){return n.replace(p1,g1)}const m1=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function g1(n,t){let e=ne[t];if(e===void 0){const i=m1.get(t);if(i!==void 0)e=ne[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Tl(e)}const x1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Dh(n){return n.replace(x1,v1)}function v1(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ih(n){let t="precision "+n.precision+` float;
precision `+n.precision+" int;";return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function _1(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===xu?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===vu?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===pi&&(t="SHADOWMAP_TYPE_VSM"),t}function M1(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case $s:case Js:t="ENVMAP_TYPE_CUBE";break;case ca:t="ENVMAP_TYPE_CUBE_UV";break}return t}function y1(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Js:t="ENVMAP_MODE_REFRACTION";break}return t}function S1(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case _u:t="ENVMAP_BLENDING_MULTIPLY";break;case Md:t="ENVMAP_BLENDING_MIX";break;case yd:t="ENVMAP_BLENDING_ADD";break}return t}function b1(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:i,maxMip:e}}function w1(n,t,e,i){const s=n.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=_1(e),c=M1(e),h=y1(e),u=S1(e),f=b1(e),d=e.isWebGL2?"":h1(e),g=u1(e),v=f1(r),p=s.createProgram();let m,_,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(Gs).join(`
`),m.length>0&&(m+=`
`),_=[d,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(Gs).join(`
`),_.length>0&&(_+=`
`)):(m=[Ih(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Gs).join(`
`),_=[d,Ih(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==zi?"#define TONE_MAPPING":"",e.toneMapping!==zi?ne.tonemapping_pars_fragment:"",e.toneMapping!==zi?c1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ne.colorspace_pars_fragment,l1("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Gs).join(`
`)),o=Tl(o),o=Lh(o,e),o=Ph(o,e),a=Tl(a),a=Lh(a,e),a=Ph(a,e),o=Dh(o),a=Dh(a),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,_=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===Jc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Jc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);const y=M+m+o,C=M+_+a,A=Rh(s,s.VERTEX_SHADER,y),w=Rh(s,s.FRAGMENT_SHADER,C);s.attachShader(p,A),s.attachShader(p,w),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function N(B){if(n.debug.checkShaderErrors){const Y=s.getProgramInfoLog(p).trim(),I=s.getShaderInfoLog(A).trim(),V=s.getShaderInfoLog(w).trim();let Z=!0,Q=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(Z=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,p,A,w);else{const nt=Ch(s,A,"vertex"),pt=Ch(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Program Info Log: `+Y+`
`+nt+`
`+pt)}else Y!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Y):(I===""||V==="")&&(Q=!1);Q&&(B.diagnostics={runnable:Z,programLog:Y,vertexShader:{log:I,prefix:m},fragmentShader:{log:V,prefix:_}})}s.deleteShader(A),s.deleteShader(w),S=new zo(s,p),T=d1(s,p)}let S;this.getUniforms=function(){return S===void 0&&N(this),S};let T;this.getAttributes=function(){return T===void 0&&N(this),T};let k=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return k===!1&&(k=s.getProgramParameter(p,s1)),k},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=r1++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=A,this.fragmentShader=w,this}let E1=0;class T1{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new A1(t),e.set(t,i)),i}}class A1{constructor(t){this.id=E1++,this.code=t,this.usedTimes=0}}function R1(n,t,e,i,s,r,o){const a=new Wl,l=new T1,c=[],h=s.isWebGL2,u=s.logarithmicDepthBuffer,f=s.vertexTextures;let d=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(S){return S===0?"uv":`uv${S}`}function p(S,T,k,B,Y){const I=B.fog,V=Y.geometry,Z=S.isMeshStandardMaterial?B.environment:null,Q=(S.isMeshStandardMaterial?e:t).get(S.envMap||Z),nt=Q&&Q.mapping===ca?Q.image.height:null,pt=g[S.type];S.precision!==null&&(d=s.getMaxPrecision(S.precision),d!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",d,"instead."));const lt=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,dt=lt!==void 0?lt.length:0;let ut=0;V.morphAttributes.position!==void 0&&(ut=1),V.morphAttributes.normal!==void 0&&(ut=2),V.morphAttributes.color!==void 0&&(ut=3);let tt,rt,vt,$;if(pt){const Ge=Qn[pt];tt=Ge.vertexShader,rt=Ge.fragmentShader}else tt=S.vertexShader,rt=S.fragmentShader,l.update(S),vt=l.getVertexShaderID(S),$=l.getFragmentShaderID(S);const st=n.getRenderTarget(),mt=Y.isInstancedMesh===!0,xt=Y.isBatchedMesh===!0,Mt=!!S.map,bt=!!S.matcap,x=!!Q,L=!!S.aoMap,R=!!S.lightMap,D=!!S.bumpMap,U=!!S.normalMap,F=!!S.displacementMap,P=!!S.emissiveMap,E=!!S.metalnessMap,b=!!S.roughnessMap,G=S.anisotropy>0,X=S.clearcoat>0,z=S.iridescence>0,K=S.sheen>0,j=S.transmission>0,it=G&&!!S.anisotropyMap,ot=X&&!!S.clearcoatMap,_t=X&&!!S.clearcoatNormalMap,Ct=X&&!!S.clearcoatRoughnessMap,at=z&&!!S.iridescenceMap,zt=z&&!!S.iridescenceThicknessMap,At=K&&!!S.sheenColorMap,Ut=K&&!!S.sheenRoughnessMap,Et=!!S.specularMap,gt=!!S.specularColorMap,yt=!!S.specularIntensityMap,Ft=j&&!!S.transmissionMap,Qt=j&&!!S.thicknessMap,Gt=!!S.gradientMap,wt=!!S.alphaMap,q=S.alphaTest>0,Dt=!!S.alphaHash,It=!!S.extensions,Tt=!!V.attributes.uv1,Rt=!!V.attributes.uv2,jt=!!V.attributes.uv3;let ae=zi;return S.toneMapped&&(st===null||st.isXRRenderTarget===!0)&&(ae=n.toneMapping),{isWebGL2:h,shaderID:pt,shaderType:S.type,shaderName:S.name,vertexShader:tt,fragmentShader:rt,defines:S.defines,customVertexShaderID:vt,customFragmentShaderID:$,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:d,batching:xt,instancing:mt,instancingColor:mt&&Y.instanceColor!==null,supportsVertexTextures:f,outputColorSpace:st===null?n.outputColorSpace:st.isXRRenderTarget===!0?st.texture.colorSpace:Mi,map:Mt,matcap:bt,envMap:x,envMapMode:x&&Q.mapping,envMapCubeUVHeight:nt,aoMap:L,lightMap:R,bumpMap:D,normalMap:U,displacementMap:f&&F,emissiveMap:P,normalMapObjectSpace:U&&S.normalMapType===Od,normalMapTangentSpace:U&&S.normalMapType===Pu,metalnessMap:E,roughnessMap:b,anisotropy:G,anisotropyMap:it,clearcoat:X,clearcoatMap:ot,clearcoatNormalMap:_t,clearcoatRoughnessMap:Ct,iridescence:z,iridescenceMap:at,iridescenceThicknessMap:zt,sheen:K,sheenColorMap:At,sheenRoughnessMap:Ut,specularMap:Et,specularColorMap:gt,specularIntensityMap:yt,transmission:j,transmissionMap:Ft,thicknessMap:Qt,gradientMap:Gt,opaque:S.transparent===!1&&S.blending===Ys,alphaMap:wt,alphaTest:q,alphaHash:Dt,combine:S.combine,mapUv:Mt&&v(S.map.channel),aoMapUv:L&&v(S.aoMap.channel),lightMapUv:R&&v(S.lightMap.channel),bumpMapUv:D&&v(S.bumpMap.channel),normalMapUv:U&&v(S.normalMap.channel),displacementMapUv:F&&v(S.displacementMap.channel),emissiveMapUv:P&&v(S.emissiveMap.channel),metalnessMapUv:E&&v(S.metalnessMap.channel),roughnessMapUv:b&&v(S.roughnessMap.channel),anisotropyMapUv:it&&v(S.anisotropyMap.channel),clearcoatMapUv:ot&&v(S.clearcoatMap.channel),clearcoatNormalMapUv:_t&&v(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ct&&v(S.clearcoatRoughnessMap.channel),iridescenceMapUv:at&&v(S.iridescenceMap.channel),iridescenceThicknessMapUv:zt&&v(S.iridescenceThicknessMap.channel),sheenColorMapUv:At&&v(S.sheenColorMap.channel),sheenRoughnessMapUv:Ut&&v(S.sheenRoughnessMap.channel),specularMapUv:Et&&v(S.specularMap.channel),specularColorMapUv:gt&&v(S.specularColorMap.channel),specularIntensityMapUv:yt&&v(S.specularIntensityMap.channel),transmissionMapUv:Ft&&v(S.transmissionMap.channel),thicknessMapUv:Qt&&v(S.thicknessMap.channel),alphaMapUv:wt&&v(S.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(U||G),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,vertexUv1s:Tt,vertexUv2s:Rt,vertexUv3s:jt,pointsUvs:Y.isPoints===!0&&!!V.attributes.uv&&(Mt||wt),fog:!!I,useFog:S.fog===!0,fogExp2:I&&I.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,skinning:Y.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:dt,morphTextureStride:ut,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:n.shadowMap.enabled&&k.length>0,shadowMapType:n.shadowMap.type,toneMapping:ae,useLegacyLights:n._useLegacyLights,decodeVideoTexture:Mt&&S.map.isVideoTexture===!0&&me.getTransfer(S.map.colorSpace)===ye,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===ze,flipSided:S.side===gn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionDerivatives:It&&S.extensions.derivatives===!0,extensionFragDepth:It&&S.extensions.fragDepth===!0,extensionDrawBuffers:It&&S.extensions.drawBuffers===!0,extensionShaderTextureLOD:It&&S.extensions.shaderTextureLOD===!0,extensionClipCullDistance:It&&S.extensions.clipCullDistance&&i.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||i.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()}}function m(S){const T=[];if(S.shaderID?T.push(S.shaderID):(T.push(S.customVertexShaderID),T.push(S.customFragmentShaderID)),S.defines!==void 0)for(const k in S.defines)T.push(k),T.push(S.defines[k]);return S.isRawShaderMaterial===!1&&(_(T,S),M(T,S),T.push(n.outputColorSpace)),T.push(S.customProgramCacheKey),T.join()}function _(S,T){S.push(T.precision),S.push(T.outputColorSpace),S.push(T.envMapMode),S.push(T.envMapCubeUVHeight),S.push(T.mapUv),S.push(T.alphaMapUv),S.push(T.lightMapUv),S.push(T.aoMapUv),S.push(T.bumpMapUv),S.push(T.normalMapUv),S.push(T.displacementMapUv),S.push(T.emissiveMapUv),S.push(T.metalnessMapUv),S.push(T.roughnessMapUv),S.push(T.anisotropyMapUv),S.push(T.clearcoatMapUv),S.push(T.clearcoatNormalMapUv),S.push(T.clearcoatRoughnessMapUv),S.push(T.iridescenceMapUv),S.push(T.iridescenceThicknessMapUv),S.push(T.sheenColorMapUv),S.push(T.sheenRoughnessMapUv),S.push(T.specularMapUv),S.push(T.specularColorMapUv),S.push(T.specularIntensityMapUv),S.push(T.transmissionMapUv),S.push(T.thicknessMapUv),S.push(T.combine),S.push(T.fogExp2),S.push(T.sizeAttenuation),S.push(T.morphTargetsCount),S.push(T.morphAttributeCount),S.push(T.numDirLights),S.push(T.numPointLights),S.push(T.numSpotLights),S.push(T.numSpotLightMaps),S.push(T.numHemiLights),S.push(T.numRectAreaLights),S.push(T.numDirLightShadows),S.push(T.numPointLightShadows),S.push(T.numSpotLightShadows),S.push(T.numSpotLightShadowsWithMaps),S.push(T.numLightProbes),S.push(T.shadowMapType),S.push(T.toneMapping),S.push(T.numClippingPlanes),S.push(T.numClipIntersection),S.push(T.depthPacking)}function M(S,T){a.disableAll(),T.isWebGL2&&a.enable(0),T.supportsVertexTextures&&a.enable(1),T.instancing&&a.enable(2),T.instancingColor&&a.enable(3),T.matcap&&a.enable(4),T.envMap&&a.enable(5),T.normalMapObjectSpace&&a.enable(6),T.normalMapTangentSpace&&a.enable(7),T.clearcoat&&a.enable(8),T.iridescence&&a.enable(9),T.alphaTest&&a.enable(10),T.vertexColors&&a.enable(11),T.vertexAlphas&&a.enable(12),T.vertexUv1s&&a.enable(13),T.vertexUv2s&&a.enable(14),T.vertexUv3s&&a.enable(15),T.vertexTangents&&a.enable(16),T.anisotropy&&a.enable(17),T.alphaHash&&a.enable(18),T.batching&&a.enable(19),S.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.skinning&&a.enable(4),T.morphTargets&&a.enable(5),T.morphNormals&&a.enable(6),T.morphColors&&a.enable(7),T.premultipliedAlpha&&a.enable(8),T.shadowMapEnabled&&a.enable(9),T.useLegacyLights&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),S.push(a.mask)}function y(S){const T=g[S.type];let k;if(T){const B=Qn[T];k=hp.clone(B.uniforms)}else k=S.uniforms;return k}function C(S,T){let k;for(let B=0,Y=c.length;B<Y;B++){const I=c[B];if(I.cacheKey===T){k=I,++k.usedTimes;break}}return k===void 0&&(k=new w1(n,T,S,r),c.push(k)),k}function A(S){if(--S.usedTimes===0){const T=c.indexOf(S);c[T]=c[c.length-1],c.pop(),S.destroy()}}function w(S){l.remove(S)}function N(){l.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:y,acquireProgram:C,releaseProgram:A,releaseShaderCache:w,programs:c,dispose:N}}function C1(){let n=new WeakMap;function t(r){let o=n.get(r);return o===void 0&&(o={},n.set(r,o)),o}function e(r){n.delete(r)}function i(r,o,a){n.get(r)[o]=a}function s(){n=new WeakMap}return{get:t,remove:e,update:i,dispose:s}}function L1(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Uh(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Nh(){const n=[];let t=0;const e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(u,f,d,g,v,p){let m=n[t];return m===void 0?(m={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:v,group:p},n[t]=m):(m.id=u.id,m.object=u,m.geometry=f,m.material=d,m.groupOrder=g,m.renderOrder=u.renderOrder,m.z=v,m.group=p),t++,m}function a(u,f,d,g,v,p){const m=o(u,f,d,g,v,p);d.transmission>0?i.push(m):d.transparent===!0?s.push(m):e.push(m)}function l(u,f,d,g,v,p){const m=o(u,f,d,g,v,p);d.transmission>0?i.unshift(m):d.transparent===!0?s.unshift(m):e.unshift(m)}function c(u,f){e.length>1&&e.sort(u||L1),i.length>1&&i.sort(f||Uh),s.length>1&&s.sort(f||Uh)}function h(){for(let u=t,f=n.length;u<f;u++){const d=n[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function P1(){let n=new WeakMap;function t(i,s){const r=n.get(i);let o;return r===void 0?(o=new Nh,n.set(i,[o])):s>=r.length?(o=new Nh,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function D1(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new W,color:new Wt};break;case"SpotLight":e={position:new W,direction:new W,color:new Wt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new W,color:new Wt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new W,skyColor:new Wt,groundColor:new Wt};break;case"RectAreaLight":e={color:new Wt,position:new W,halfWidth:new W,halfHeight:new W};break}return n[t.id]=e,e}}}function I1(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let U1=0;function N1(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function z1(n,t){const e=new D1,i=I1(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)s.probe.push(new W);const r=new W,o=new fe,a=new fe;function l(h,u){let f=0,d=0,g=0;for(let B=0;B<9;B++)s.probe[B].set(0,0,0);let v=0,p=0,m=0,_=0,M=0,y=0,C=0,A=0,w=0,N=0,S=0;h.sort(N1);const T=u===!0?Math.PI:1;for(let B=0,Y=h.length;B<Y;B++){const I=h[B],V=I.color,Z=I.intensity,Q=I.distance,nt=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)f+=V.r*Z*T,d+=V.g*Z*T,g+=V.b*Z*T;else if(I.isLightProbe){for(let pt=0;pt<9;pt++)s.probe[pt].addScaledVector(I.sh.coefficients[pt],Z);S++}else if(I.isDirectionalLight){const pt=e.get(I);if(pt.color.copy(I.color).multiplyScalar(I.intensity*T),I.castShadow){const lt=I.shadow,dt=i.get(I);dt.shadowBias=lt.bias,dt.shadowNormalBias=lt.normalBias,dt.shadowRadius=lt.radius,dt.shadowMapSize=lt.mapSize,s.directionalShadow[v]=dt,s.directionalShadowMap[v]=nt,s.directionalShadowMatrix[v]=I.shadow.matrix,y++}s.directional[v]=pt,v++}else if(I.isSpotLight){const pt=e.get(I);pt.position.setFromMatrixPosition(I.matrixWorld),pt.color.copy(V).multiplyScalar(Z*T),pt.distance=Q,pt.coneCos=Math.cos(I.angle),pt.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),pt.decay=I.decay,s.spot[m]=pt;const lt=I.shadow;if(I.map&&(s.spotLightMap[w]=I.map,w++,lt.updateMatrices(I),I.castShadow&&N++),s.spotLightMatrix[m]=lt.matrix,I.castShadow){const dt=i.get(I);dt.shadowBias=lt.bias,dt.shadowNormalBias=lt.normalBias,dt.shadowRadius=lt.radius,dt.shadowMapSize=lt.mapSize,s.spotShadow[m]=dt,s.spotShadowMap[m]=nt,A++}m++}else if(I.isRectAreaLight){const pt=e.get(I);pt.color.copy(V).multiplyScalar(Z),pt.halfWidth.set(I.width*.5,0,0),pt.halfHeight.set(0,I.height*.5,0),s.rectArea[_]=pt,_++}else if(I.isPointLight){const pt=e.get(I);if(pt.color.copy(I.color).multiplyScalar(I.intensity*T),pt.distance=I.distance,pt.decay=I.decay,I.castShadow){const lt=I.shadow,dt=i.get(I);dt.shadowBias=lt.bias,dt.shadowNormalBias=lt.normalBias,dt.shadowRadius=lt.radius,dt.shadowMapSize=lt.mapSize,dt.shadowCameraNear=lt.camera.near,dt.shadowCameraFar=lt.camera.far,s.pointShadow[p]=dt,s.pointShadowMap[p]=nt,s.pointShadowMatrix[p]=I.shadow.matrix,C++}s.point[p]=pt,p++}else if(I.isHemisphereLight){const pt=e.get(I);pt.skyColor.copy(I.color).multiplyScalar(Z*T),pt.groundColor.copy(I.groundColor).multiplyScalar(Z*T),s.hemi[M]=pt,M++}}_>0&&(t.isWebGL2?n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Lt.LTC_FLOAT_1,s.rectAreaLTC2=Lt.LTC_FLOAT_2):(s.rectAreaLTC1=Lt.LTC_HALF_1,s.rectAreaLTC2=Lt.LTC_HALF_2):n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Lt.LTC_FLOAT_1,s.rectAreaLTC2=Lt.LTC_FLOAT_2):n.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=Lt.LTC_HALF_1,s.rectAreaLTC2=Lt.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=f,s.ambient[1]=d,s.ambient[2]=g;const k=s.hash;(k.directionalLength!==v||k.pointLength!==p||k.spotLength!==m||k.rectAreaLength!==_||k.hemiLength!==M||k.numDirectionalShadows!==y||k.numPointShadows!==C||k.numSpotShadows!==A||k.numSpotMaps!==w||k.numLightProbes!==S)&&(s.directional.length=v,s.spot.length=m,s.rectArea.length=_,s.point.length=p,s.hemi.length=M,s.directionalShadow.length=y,s.directionalShadowMap.length=y,s.pointShadow.length=C,s.pointShadowMap.length=C,s.spotShadow.length=A,s.spotShadowMap.length=A,s.directionalShadowMatrix.length=y,s.pointShadowMatrix.length=C,s.spotLightMatrix.length=A+w-N,s.spotLightMap.length=w,s.numSpotLightShadowsWithMaps=N,s.numLightProbes=S,k.directionalLength=v,k.pointLength=p,k.spotLength=m,k.rectAreaLength=_,k.hemiLength=M,k.numDirectionalShadows=y,k.numPointShadows=C,k.numSpotShadows=A,k.numSpotMaps=w,k.numLightProbes=S,s.version=U1++)}function c(h,u){let f=0,d=0,g=0,v=0,p=0;const m=u.matrixWorldInverse;for(let _=0,M=h.length;_<M;_++){const y=h[_];if(y.isDirectionalLight){const C=s.directional[f];C.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),C.direction.sub(r),C.direction.transformDirection(m),f++}else if(y.isSpotLight){const C=s.spot[g];C.position.setFromMatrixPosition(y.matrixWorld),C.position.applyMatrix4(m),C.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),C.direction.sub(r),C.direction.transformDirection(m),g++}else if(y.isRectAreaLight){const C=s.rectArea[v];C.position.setFromMatrixPosition(y.matrixWorld),C.position.applyMatrix4(m),a.identity(),o.copy(y.matrixWorld),o.premultiply(m),a.extractRotation(o),C.halfWidth.set(y.width*.5,0,0),C.halfHeight.set(0,y.height*.5,0),C.halfWidth.applyMatrix4(a),C.halfHeight.applyMatrix4(a),v++}else if(y.isPointLight){const C=s.point[d];C.position.setFromMatrixPosition(y.matrixWorld),C.position.applyMatrix4(m),d++}else if(y.isHemisphereLight){const C=s.hemi[p];C.direction.setFromMatrixPosition(y.matrixWorld),C.direction.transformDirection(m),p++}}}return{setup:l,setupView:c,state:s}}function zh(n,t){const e=new z1(n,t),i=[],s=[];function r(){i.length=0,s.length=0}function o(u){i.push(u)}function a(u){s.push(u)}function l(u){e.setup(i,u)}function c(u){e.setupView(i,u)}return{init:r,state:{lightsArray:i,shadowsArray:s,lights:e},setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function O1(n,t){let e=new WeakMap;function i(r,o=0){const a=e.get(r);let l;return a===void 0?(l=new zh(n,t),e.set(r,[l])):o>=a.length?(l=new zh(n,t),a.push(l)):l=a[o],l}function s(){e=new WeakMap}return{get:i,dispose:s}}class ju extends cr{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=zd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class F1 extends cr{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const k1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,B1=`uniform sampler2D shadow_pass;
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
}`;function H1(n,t,e){let i=new Xl;const s=new Nt,r=new Nt,o=new qe,a=new ju({depthPacking:Lu}),l=new F1,c={},h=e.maxTextureSize,u={[_i]:gn,[gn]:_i,[ze]:ze},f=new Ln({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Nt},radius:{value:4}},vertexShader:k1,fragmentShader:B1}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const g=new Ae;g.setAttribute("position",new ve(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Pt(g,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=xu;let m=this.type;this.render=function(A,w,N){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||A.length===0)return;const S=n.getRenderTarget(),T=n.getActiveCubeFace(),k=n.getActiveMipmapLevel(),B=n.state;B.setBlending(Ni),B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);const Y=m!==pi&&this.type===pi,I=m===pi&&this.type!==pi;for(let V=0,Z=A.length;V<Z;V++){const Q=A[V],nt=Q.shadow;if(nt===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(nt.autoUpdate===!1&&nt.needsUpdate===!1)continue;s.copy(nt.mapSize);const pt=nt.getFrameExtents();if(s.multiply(pt),r.copy(nt.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/pt.x),s.x=r.x*pt.x,nt.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/pt.y),s.y=r.y*pt.y,nt.mapSize.y=r.y)),nt.map===null||Y===!0||I===!0){const dt=this.type!==pi?{minFilter:pn,magFilter:pn}:{};nt.map!==null&&nt.map.dispose(),nt.map=new yi(s.x,s.y,dt),nt.map.texture.name=Q.name+".shadowMap",nt.camera.updateProjectionMatrix()}n.setRenderTarget(nt.map),n.clear();const lt=nt.getViewportCount();for(let dt=0;dt<lt;dt++){const ut=nt.getViewport(dt);o.set(r.x*ut.x,r.y*ut.y,r.x*ut.z,r.y*ut.w),B.viewport(o),nt.updateMatrices(Q,dt),i=nt.getFrustum(),y(w,N,nt.camera,Q,this.type)}nt.isPointLightShadow!==!0&&this.type===pi&&_(nt,N),nt.needsUpdate=!1}m=this.type,p.needsUpdate=!1,n.setRenderTarget(S,T,k)};function _(A,w){const N=t.update(v);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,d.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new yi(s.x,s.y)),f.uniforms.shadow_pass.value=A.map.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(w,null,N,f,v,null),d.uniforms.shadow_pass.value=A.mapPass.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(w,null,N,d,v,null)}function M(A,w,N,S){let T=null;const k=N.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(k!==void 0)T=k;else if(T=N.isPointLight===!0?l:a,n.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){const B=T.uuid,Y=w.uuid;let I=c[B];I===void 0&&(I={},c[B]=I);let V=I[Y];V===void 0&&(V=T.clone(),I[Y]=V,w.addEventListener("dispose",C)),T=V}if(T.visible=w.visible,T.wireframe=w.wireframe,S===pi?T.side=w.shadowSide!==null?w.shadowSide:w.side:T.side=w.shadowSide!==null?w.shadowSide:u[w.side],T.alphaMap=w.alphaMap,T.alphaTest=w.alphaTest,T.map=w.map,T.clipShadows=w.clipShadows,T.clippingPlanes=w.clippingPlanes,T.clipIntersection=w.clipIntersection,T.displacementMap=w.displacementMap,T.displacementScale=w.displacementScale,T.displacementBias=w.displacementBias,T.wireframeLinewidth=w.wireframeLinewidth,T.linewidth=w.linewidth,N.isPointLight===!0&&T.isMeshDistanceMaterial===!0){const B=n.properties.get(T);B.light=N}return T}function y(A,w,N,S,T){if(A.visible===!1)return;if(A.layers.test(w.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&T===pi)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,A.matrixWorld);const Y=t.update(A),I=A.material;if(Array.isArray(I)){const V=Y.groups;for(let Z=0,Q=V.length;Z<Q;Z++){const nt=V[Z],pt=I[nt.materialIndex];if(pt&&pt.visible){const lt=M(A,pt,S,T);A.onBeforeShadow(n,A,w,N,Y,lt,nt),n.renderBufferDirect(N,null,Y,lt,A,nt),A.onAfterShadow(n,A,w,N,Y,lt,nt)}}}else if(I.visible){const V=M(A,I,S,T);A.onBeforeShadow(n,A,w,N,Y,V,null),n.renderBufferDirect(N,null,Y,V,A,null),A.onAfterShadow(n,A,w,N,Y,V,null)}}const B=A.children;for(let Y=0,I=B.length;Y<I;Y++)y(B[Y],w,N,S,T)}function C(A){A.target.removeEventListener("dispose",C);for(const N in c){const S=c[N],T=A.target.uuid;T in S&&(S[T].dispose(),delete S[T])}}}function G1(n,t,e){const i=e.isWebGL2;function s(){let q=!1;const Dt=new qe;let It=null;const Tt=new qe(0,0,0,0);return{setMask:function(Rt){It!==Rt&&!q&&(n.colorMask(Rt,Rt,Rt,Rt),It=Rt)},setLocked:function(Rt){q=Rt},setClear:function(Rt,jt,ae,Oe,Ge){Ge===!0&&(Rt*=Oe,jt*=Oe,ae*=Oe),Dt.set(Rt,jt,ae,Oe),Tt.equals(Dt)===!1&&(n.clearColor(Rt,jt,ae,Oe),Tt.copy(Dt))},reset:function(){q=!1,It=null,Tt.set(-1,0,0,0)}}}function r(){let q=!1,Dt=null,It=null,Tt=null;return{setTest:function(Rt){Rt?xt(n.DEPTH_TEST):Mt(n.DEPTH_TEST)},setMask:function(Rt){Dt!==Rt&&!q&&(n.depthMask(Rt),Dt=Rt)},setFunc:function(Rt){if(It!==Rt){switch(Rt){case dd:n.depthFunc(n.NEVER);break;case pd:n.depthFunc(n.ALWAYS);break;case md:n.depthFunc(n.LESS);break;case qo:n.depthFunc(n.LEQUAL);break;case gd:n.depthFunc(n.EQUAL);break;case xd:n.depthFunc(n.GEQUAL);break;case vd:n.depthFunc(n.GREATER);break;case _d:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}It=Rt}},setLocked:function(Rt){q=Rt},setClear:function(Rt){Tt!==Rt&&(n.clearDepth(Rt),Tt=Rt)},reset:function(){q=!1,Dt=null,It=null,Tt=null}}}function o(){let q=!1,Dt=null,It=null,Tt=null,Rt=null,jt=null,ae=null,Oe=null,Ge=null;return{setTest:function(ue){q||(ue?xt(n.STENCIL_TEST):Mt(n.STENCIL_TEST))},setMask:function(ue){Dt!==ue&&!q&&(n.stencilMask(ue),Dt=ue)},setFunc:function(ue,Fe,un){(It!==ue||Tt!==Fe||Rt!==un)&&(n.stencilFunc(ue,Fe,un),It=ue,Tt=Fe,Rt=un)},setOp:function(ue,Fe,un){(jt!==ue||ae!==Fe||Oe!==un)&&(n.stencilOp(ue,Fe,un),jt=ue,ae=Fe,Oe=un)},setLocked:function(ue){q=ue},setClear:function(ue){Ge!==ue&&(n.clearStencil(ue),Ge=ue)},reset:function(){q=!1,Dt=null,It=null,Tt=null,Rt=null,jt=null,ae=null,Oe=null,Ge=null}}}const a=new s,l=new r,c=new o,h=new WeakMap,u=new WeakMap;let f={},d={},g=new WeakMap,v=[],p=null,m=!1,_=null,M=null,y=null,C=null,A=null,w=null,N=null,S=new Wt(0,0,0),T=0,k=!1,B=null,Y=null,I=null,V=null,Z=null;const Q=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let nt=!1,pt=0;const lt=n.getParameter(n.VERSION);lt.indexOf("WebGL")!==-1?(pt=parseFloat(/^WebGL (\d)/.exec(lt)[1]),nt=pt>=1):lt.indexOf("OpenGL ES")!==-1&&(pt=parseFloat(/^OpenGL ES (\d)/.exec(lt)[1]),nt=pt>=2);let dt=null,ut={};const tt=n.getParameter(n.SCISSOR_BOX),rt=n.getParameter(n.VIEWPORT),vt=new qe().fromArray(tt),$=new qe().fromArray(rt);function st(q,Dt,It,Tt){const Rt=new Uint8Array(4),jt=n.createTexture();n.bindTexture(q,jt),n.texParameteri(q,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(q,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ae=0;ae<It;ae++)i&&(q===n.TEXTURE_3D||q===n.TEXTURE_2D_ARRAY)?n.texImage3D(Dt,0,n.RGBA,1,1,Tt,0,n.RGBA,n.UNSIGNED_BYTE,Rt):n.texImage2D(Dt+ae,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Rt);return jt}const mt={};mt[n.TEXTURE_2D]=st(n.TEXTURE_2D,n.TEXTURE_2D,1),mt[n.TEXTURE_CUBE_MAP]=st(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&(mt[n.TEXTURE_2D_ARRAY]=st(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),mt[n.TEXTURE_3D]=st(n.TEXTURE_3D,n.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),l.setClear(1),c.setClear(0),xt(n.DEPTH_TEST),l.setFunc(qo),P(!1),E(_c),xt(n.CULL_FACE),U(Ni);function xt(q){f[q]!==!0&&(n.enable(q),f[q]=!0)}function Mt(q){f[q]!==!1&&(n.disable(q),f[q]=!1)}function bt(q,Dt){return d[q]!==Dt?(n.bindFramebuffer(q,Dt),d[q]=Dt,i&&(q===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=Dt),q===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=Dt)),!0):!1}function x(q,Dt){let It=v,Tt=!1;if(q)if(It=g.get(Dt),It===void 0&&(It=[],g.set(Dt,It)),q.isWebGLMultipleRenderTargets){const Rt=q.texture;if(It.length!==Rt.length||It[0]!==n.COLOR_ATTACHMENT0){for(let jt=0,ae=Rt.length;jt<ae;jt++)It[jt]=n.COLOR_ATTACHMENT0+jt;It.length=Rt.length,Tt=!0}}else It[0]!==n.COLOR_ATTACHMENT0&&(It[0]=n.COLOR_ATTACHMENT0,Tt=!0);else It[0]!==n.BACK&&(It[0]=n.BACK,Tt=!0);Tt&&(e.isWebGL2?n.drawBuffers(It):t.get("WEBGL_draw_buffers").drawBuffersWEBGL(It))}function L(q){return p!==q?(n.useProgram(q),p=q,!0):!1}const R={[ns]:n.FUNC_ADD,[Jf]:n.FUNC_SUBTRACT,[Qf]:n.FUNC_REVERSE_SUBTRACT};if(i)R[Sc]=n.MIN,R[bc]=n.MAX;else{const q=t.get("EXT_blend_minmax");q!==null&&(R[Sc]=q.MIN_EXT,R[bc]=q.MAX_EXT)}const D={[td]:n.ZERO,[ed]:n.ONE,[nd]:n.SRC_COLOR,[vl]:n.SRC_ALPHA,[ld]:n.SRC_ALPHA_SATURATE,[od]:n.DST_COLOR,[sd]:n.DST_ALPHA,[id]:n.ONE_MINUS_SRC_COLOR,[_l]:n.ONE_MINUS_SRC_ALPHA,[ad]:n.ONE_MINUS_DST_COLOR,[rd]:n.ONE_MINUS_DST_ALPHA,[cd]:n.CONSTANT_COLOR,[hd]:n.ONE_MINUS_CONSTANT_COLOR,[ud]:n.CONSTANT_ALPHA,[fd]:n.ONE_MINUS_CONSTANT_ALPHA};function U(q,Dt,It,Tt,Rt,jt,ae,Oe,Ge,ue){if(q===Ni){m===!0&&(Mt(n.BLEND),m=!1);return}if(m===!1&&(xt(n.BLEND),m=!0),q!==$f){if(q!==_||ue!==k){if((M!==ns||A!==ns)&&(n.blendEquation(n.FUNC_ADD),M=ns,A=ns),ue)switch(q){case Ys:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case xl:n.blendFunc(n.ONE,n.ONE);break;case Mc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case yc:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",q);break}else switch(q){case Ys:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case xl:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Mc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case yc:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",q);break}y=null,C=null,w=null,N=null,S.set(0,0,0),T=0,_=q,k=ue}return}Rt=Rt||Dt,jt=jt||It,ae=ae||Tt,(Dt!==M||Rt!==A)&&(n.blendEquationSeparate(R[Dt],R[Rt]),M=Dt,A=Rt),(It!==y||Tt!==C||jt!==w||ae!==N)&&(n.blendFuncSeparate(D[It],D[Tt],D[jt],D[ae]),y=It,C=Tt,w=jt,N=ae),(Oe.equals(S)===!1||Ge!==T)&&(n.blendColor(Oe.r,Oe.g,Oe.b,Ge),S.copy(Oe),T=Ge),_=q,k=!1}function F(q,Dt){q.side===ze?Mt(n.CULL_FACE):xt(n.CULL_FACE);let It=q.side===gn;Dt&&(It=!It),P(It),q.blending===Ys&&q.transparent===!1?U(Ni):U(q.blending,q.blendEquation,q.blendSrc,q.blendDst,q.blendEquationAlpha,q.blendSrcAlpha,q.blendDstAlpha,q.blendColor,q.blendAlpha,q.premultipliedAlpha),l.setFunc(q.depthFunc),l.setTest(q.depthTest),l.setMask(q.depthWrite),a.setMask(q.colorWrite);const Tt=q.stencilWrite;c.setTest(Tt),Tt&&(c.setMask(q.stencilWriteMask),c.setFunc(q.stencilFunc,q.stencilRef,q.stencilFuncMask),c.setOp(q.stencilFail,q.stencilZFail,q.stencilZPass)),G(q.polygonOffset,q.polygonOffsetFactor,q.polygonOffsetUnits),q.alphaToCoverage===!0?xt(n.SAMPLE_ALPHA_TO_COVERAGE):Mt(n.SAMPLE_ALPHA_TO_COVERAGE)}function P(q){B!==q&&(q?n.frontFace(n.CW):n.frontFace(n.CCW),B=q)}function E(q){q!==Kf?(xt(n.CULL_FACE),q!==Y&&(q===_c?n.cullFace(n.BACK):q===jf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Mt(n.CULL_FACE),Y=q}function b(q){q!==I&&(nt&&n.lineWidth(q),I=q)}function G(q,Dt,It){q?(xt(n.POLYGON_OFFSET_FILL),(V!==Dt||Z!==It)&&(n.polygonOffset(Dt,It),V=Dt,Z=It)):Mt(n.POLYGON_OFFSET_FILL)}function X(q){q?xt(n.SCISSOR_TEST):Mt(n.SCISSOR_TEST)}function z(q){q===void 0&&(q=n.TEXTURE0+Q-1),dt!==q&&(n.activeTexture(q),dt=q)}function K(q,Dt,It){It===void 0&&(dt===null?It=n.TEXTURE0+Q-1:It=dt);let Tt=ut[It];Tt===void 0&&(Tt={type:void 0,texture:void 0},ut[It]=Tt),(Tt.type!==q||Tt.texture!==Dt)&&(dt!==It&&(n.activeTexture(It),dt=It),n.bindTexture(q,Dt||mt[q]),Tt.type=q,Tt.texture=Dt)}function j(){const q=ut[dt];q!==void 0&&q.type!==void 0&&(n.bindTexture(q.type,null),q.type=void 0,q.texture=void 0)}function it(){try{n.compressedTexImage2D.apply(n,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function ot(){try{n.compressedTexImage3D.apply(n,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function _t(){try{n.texSubImage2D.apply(n,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Ct(){try{n.texSubImage3D.apply(n,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function at(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function zt(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function At(){try{n.texStorage2D.apply(n,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Ut(){try{n.texStorage3D.apply(n,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Et(){try{n.texImage2D.apply(n,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function gt(){try{n.texImage3D.apply(n,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function yt(q){vt.equals(q)===!1&&(n.scissor(q.x,q.y,q.z,q.w),vt.copy(q))}function Ft(q){$.equals(q)===!1&&(n.viewport(q.x,q.y,q.z,q.w),$.copy(q))}function Qt(q,Dt){let It=u.get(Dt);It===void 0&&(It=new WeakMap,u.set(Dt,It));let Tt=It.get(q);Tt===void 0&&(Tt=n.getUniformBlockIndex(Dt,q.name),It.set(q,Tt))}function Gt(q,Dt){const Tt=u.get(Dt).get(q);h.get(Dt)!==Tt&&(n.uniformBlockBinding(Dt,Tt,q.__bindingPointIndex),h.set(Dt,Tt))}function wt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),i===!0&&(n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null)),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),f={},dt=null,ut={},d={},g=new WeakMap,v=[],p=null,m=!1,_=null,M=null,y=null,C=null,A=null,w=null,N=null,S=new Wt(0,0,0),T=0,k=!1,B=null,Y=null,I=null,V=null,Z=null,vt.set(0,0,n.canvas.width,n.canvas.height),$.set(0,0,n.canvas.width,n.canvas.height),a.reset(),l.reset(),c.reset()}return{buffers:{color:a,depth:l,stencil:c},enable:xt,disable:Mt,bindFramebuffer:bt,drawBuffers:x,useProgram:L,setBlending:U,setMaterial:F,setFlipSided:P,setCullFace:E,setLineWidth:b,setPolygonOffset:G,setScissorTest:X,activeTexture:z,bindTexture:K,unbindTexture:j,compressedTexImage2D:it,compressedTexImage3D:ot,texImage2D:Et,texImage3D:gt,updateUBOMapping:Qt,uniformBlockBinding:Gt,texStorage2D:At,texStorage3D:Ut,texSubImage2D:_t,texSubImage3D:Ct,compressedTexSubImage2D:at,compressedTexSubImage3D:zt,scissor:yt,viewport:Ft,reset:wt}}function V1(n,t,e,i,s,r,o){const a=s.isWebGL2,l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap;let u;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(E,b){return d?new OffscreenCanvas(E,b):kr("canvas")}function v(E,b,G,X){let z=1;if((E.width>X||E.height>X)&&(z=X/Math.max(E.width,E.height)),z<1||b===!0)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap){const K=b?wl:Math.floor,j=K(z*E.width),it=K(z*E.height);u===void 0&&(u=g(j,it));const ot=G?g(j,it):u;return ot.width=j,ot.height=it,ot.getContext("2d").drawImage(E,0,0,j,it),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+E.width+"x"+E.height+") to ("+j+"x"+it+")."),ot}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+E.width+"x"+E.height+")."),E;return E}function p(E){return Qc(E.width)&&Qc(E.height)}function m(E){return a?!1:E.wrapS!==On||E.wrapT!==On||E.minFilter!==pn&&E.minFilter!==zn}function _(E,b){return E.generateMipmaps&&b&&E.minFilter!==pn&&E.minFilter!==zn}function M(E){n.generateMipmap(E)}function y(E,b,G,X,z=!1){if(a===!1)return b;if(E!==null){if(n[E]!==void 0)return n[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let K=b;if(b===n.RED&&(G===n.FLOAT&&(K=n.R32F),G===n.HALF_FLOAT&&(K=n.R16F),G===n.UNSIGNED_BYTE&&(K=n.R8)),b===n.RED_INTEGER&&(G===n.UNSIGNED_BYTE&&(K=n.R8UI),G===n.UNSIGNED_SHORT&&(K=n.R16UI),G===n.UNSIGNED_INT&&(K=n.R32UI),G===n.BYTE&&(K=n.R8I),G===n.SHORT&&(K=n.R16I),G===n.INT&&(K=n.R32I)),b===n.RG&&(G===n.FLOAT&&(K=n.RG32F),G===n.HALF_FLOAT&&(K=n.RG16F),G===n.UNSIGNED_BYTE&&(K=n.RG8)),b===n.RGBA){const j=z?Yo:me.getTransfer(X);G===n.FLOAT&&(K=n.RGBA32F),G===n.HALF_FLOAT&&(K=n.RGBA16F),G===n.UNSIGNED_BYTE&&(K=j===ye?n.SRGB8_ALPHA8:n.RGBA8),G===n.UNSIGNED_SHORT_4_4_4_4&&(K=n.RGBA4),G===n.UNSIGNED_SHORT_5_5_5_1&&(K=n.RGB5_A1)}return(K===n.R16F||K===n.R32F||K===n.RG16F||K===n.RG32F||K===n.RGBA16F||K===n.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function C(E,b,G){return _(E,G)===!0||E.isFramebufferTexture&&E.minFilter!==pn&&E.minFilter!==zn?Math.log2(Math.max(b.width,b.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?b.mipmaps.length:1}function A(E){return E===pn||E===wc||E===Ta?n.NEAREST:n.LINEAR}function w(E){const b=E.target;b.removeEventListener("dispose",w),S(b),b.isVideoTexture&&h.delete(b)}function N(E){const b=E.target;b.removeEventListener("dispose",N),k(b)}function S(E){const b=i.get(E);if(b.__webglInit===void 0)return;const G=E.source,X=f.get(G);if(X){const z=X[b.__cacheKey];z.usedTimes--,z.usedTimes===0&&T(E),Object.keys(X).length===0&&f.delete(G)}i.remove(E)}function T(E){const b=i.get(E);n.deleteTexture(b.__webglTexture);const G=E.source,X=f.get(G);delete X[b.__cacheKey],o.memory.textures--}function k(E){const b=E.texture,G=i.get(E),X=i.get(b);if(X.__webglTexture!==void 0&&(n.deleteTexture(X.__webglTexture),o.memory.textures--),E.depthTexture&&E.depthTexture.dispose(),E.isWebGLCubeRenderTarget)for(let z=0;z<6;z++){if(Array.isArray(G.__webglFramebuffer[z]))for(let K=0;K<G.__webglFramebuffer[z].length;K++)n.deleteFramebuffer(G.__webglFramebuffer[z][K]);else n.deleteFramebuffer(G.__webglFramebuffer[z]);G.__webglDepthbuffer&&n.deleteRenderbuffer(G.__webglDepthbuffer[z])}else{if(Array.isArray(G.__webglFramebuffer))for(let z=0;z<G.__webglFramebuffer.length;z++)n.deleteFramebuffer(G.__webglFramebuffer[z]);else n.deleteFramebuffer(G.__webglFramebuffer);if(G.__webglDepthbuffer&&n.deleteRenderbuffer(G.__webglDepthbuffer),G.__webglMultisampledFramebuffer&&n.deleteFramebuffer(G.__webglMultisampledFramebuffer),G.__webglColorRenderbuffer)for(let z=0;z<G.__webglColorRenderbuffer.length;z++)G.__webglColorRenderbuffer[z]&&n.deleteRenderbuffer(G.__webglColorRenderbuffer[z]);G.__webglDepthRenderbuffer&&n.deleteRenderbuffer(G.__webglDepthRenderbuffer)}if(E.isWebGLMultipleRenderTargets)for(let z=0,K=b.length;z<K;z++){const j=i.get(b[z]);j.__webglTexture&&(n.deleteTexture(j.__webglTexture),o.memory.textures--),i.remove(b[z])}i.remove(b),i.remove(E)}let B=0;function Y(){B=0}function I(){const E=B;return E>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+s.maxTextures),B+=1,E}function V(E){const b=[];return b.push(E.wrapS),b.push(E.wrapT),b.push(E.wrapR||0),b.push(E.magFilter),b.push(E.minFilter),b.push(E.anisotropy),b.push(E.internalFormat),b.push(E.format),b.push(E.type),b.push(E.generateMipmaps),b.push(E.premultiplyAlpha),b.push(E.flipY),b.push(E.unpackAlignment),b.push(E.colorSpace),b.join()}function Z(E,b){const G=i.get(E);if(E.isVideoTexture&&F(E),E.isRenderTargetTexture===!1&&E.version>0&&G.__version!==E.version){const X=E.image;if(X===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(X.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{vt(G,E,b);return}}e.bindTexture(n.TEXTURE_2D,G.__webglTexture,n.TEXTURE0+b)}function Q(E,b){const G=i.get(E);if(E.version>0&&G.__version!==E.version){vt(G,E,b);return}e.bindTexture(n.TEXTURE_2D_ARRAY,G.__webglTexture,n.TEXTURE0+b)}function nt(E,b){const G=i.get(E);if(E.version>0&&G.__version!==E.version){vt(G,E,b);return}e.bindTexture(n.TEXTURE_3D,G.__webglTexture,n.TEXTURE0+b)}function pt(E,b){const G=i.get(E);if(E.version>0&&G.__version!==E.version){$(G,E,b);return}e.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+b)}const lt={[Or]:n.REPEAT,[On]:n.CLAMP_TO_EDGE,[Sl]:n.MIRRORED_REPEAT},dt={[pn]:n.NEAREST,[wc]:n.NEAREST_MIPMAP_NEAREST,[Ta]:n.NEAREST_MIPMAP_LINEAR,[zn]:n.LINEAR,[Ad]:n.LINEAR_MIPMAP_NEAREST,[Qs]:n.LINEAR_MIPMAP_LINEAR},ut={[Fd]:n.NEVER,[Wd]:n.ALWAYS,[kd]:n.LESS,[Du]:n.LEQUAL,[Bd]:n.EQUAL,[Vd]:n.GEQUAL,[Hd]:n.GREATER,[Gd]:n.NOTEQUAL};function tt(E,b,G){if(G?(n.texParameteri(E,n.TEXTURE_WRAP_S,lt[b.wrapS]),n.texParameteri(E,n.TEXTURE_WRAP_T,lt[b.wrapT]),(E===n.TEXTURE_3D||E===n.TEXTURE_2D_ARRAY)&&n.texParameteri(E,n.TEXTURE_WRAP_R,lt[b.wrapR]),n.texParameteri(E,n.TEXTURE_MAG_FILTER,dt[b.magFilter]),n.texParameteri(E,n.TEXTURE_MIN_FILTER,dt[b.minFilter])):(n.texParameteri(E,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(E,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),(E===n.TEXTURE_3D||E===n.TEXTURE_2D_ARRAY)&&n.texParameteri(E,n.TEXTURE_WRAP_R,n.CLAMP_TO_EDGE),(b.wrapS!==On||b.wrapT!==On)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),n.texParameteri(E,n.TEXTURE_MAG_FILTER,A(b.magFilter)),n.texParameteri(E,n.TEXTURE_MIN_FILTER,A(b.minFilter)),b.minFilter!==pn&&b.minFilter!==zn&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),b.compareFunction&&(n.texParameteri(E,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(E,n.TEXTURE_COMPARE_FUNC,ut[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){const X=t.get("EXT_texture_filter_anisotropic");if(b.magFilter===pn||b.minFilter!==Ta&&b.minFilter!==Qs||b.type===Ui&&t.has("OES_texture_float_linear")===!1||a===!1&&b.type===Fr&&t.has("OES_texture_half_float_linear")===!1)return;(b.anisotropy>1||i.get(b).__currentAnisotropy)&&(n.texParameterf(E,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy)}}function rt(E,b){let G=!1;E.__webglInit===void 0&&(E.__webglInit=!0,b.addEventListener("dispose",w));const X=b.source;let z=f.get(X);z===void 0&&(z={},f.set(X,z));const K=V(b);if(K!==E.__cacheKey){z[K]===void 0&&(z[K]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,G=!0),z[K].usedTimes++;const j=z[E.__cacheKey];j!==void 0&&(z[E.__cacheKey].usedTimes--,j.usedTimes===0&&T(b)),E.__cacheKey=K,E.__webglTexture=z[K].texture}return G}function vt(E,b,G){let X=n.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(X=n.TEXTURE_2D_ARRAY),b.isData3DTexture&&(X=n.TEXTURE_3D);const z=rt(E,b),K=b.source;e.bindTexture(X,E.__webglTexture,n.TEXTURE0+G);const j=i.get(K);if(K.version!==j.__version||z===!0){e.activeTexture(n.TEXTURE0+G);const it=me.getPrimaries(me.workingColorSpace),ot=b.colorSpace===yn?null:me.getPrimaries(b.colorSpace),_t=b.colorSpace===yn||it===ot?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,_t);const Ct=m(b)&&p(b.image)===!1;let at=v(b.image,Ct,!1,s.maxTextureSize);at=P(b,at);const zt=p(at)||a,At=r.convert(b.format,b.colorSpace);let Ut=r.convert(b.type),Et=y(b.internalFormat,At,Ut,b.colorSpace,b.isVideoTexture);tt(X,b,zt);let gt;const yt=b.mipmaps,Ft=a&&b.isVideoTexture!==!0&&Et!==Ru,Qt=j.__version===void 0||z===!0,Gt=C(b,at,zt);if(b.isDepthTexture)Et=n.DEPTH_COMPONENT,a?b.type===Ui?Et=n.DEPTH_COMPONENT32F:b.type===Ii?Et=n.DEPTH_COMPONENT24:b.type===hs?Et=n.DEPTH24_STENCIL8:Et=n.DEPTH_COMPONENT16:b.type===Ui&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),b.format===us&&Et===n.DEPTH_COMPONENT&&b.type!==Hl&&b.type!==Ii&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),b.type=Ii,Ut=r.convert(b.type)),b.format===tr&&Et===n.DEPTH_COMPONENT&&(Et=n.DEPTH_STENCIL,b.type!==hs&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),b.type=hs,Ut=r.convert(b.type))),Qt&&(Ft?e.texStorage2D(n.TEXTURE_2D,1,Et,at.width,at.height):e.texImage2D(n.TEXTURE_2D,0,Et,at.width,at.height,0,At,Ut,null));else if(b.isDataTexture)if(yt.length>0&&zt){Ft&&Qt&&e.texStorage2D(n.TEXTURE_2D,Gt,Et,yt[0].width,yt[0].height);for(let wt=0,q=yt.length;wt<q;wt++)gt=yt[wt],Ft?e.texSubImage2D(n.TEXTURE_2D,wt,0,0,gt.width,gt.height,At,Ut,gt.data):e.texImage2D(n.TEXTURE_2D,wt,Et,gt.width,gt.height,0,At,Ut,gt.data);b.generateMipmaps=!1}else Ft?(Qt&&e.texStorage2D(n.TEXTURE_2D,Gt,Et,at.width,at.height),e.texSubImage2D(n.TEXTURE_2D,0,0,0,at.width,at.height,At,Ut,at.data)):e.texImage2D(n.TEXTURE_2D,0,Et,at.width,at.height,0,At,Ut,at.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Ft&&Qt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Gt,Et,yt[0].width,yt[0].height,at.depth);for(let wt=0,q=yt.length;wt<q;wt++)gt=yt[wt],b.format!==qn?At!==null?Ft?e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,wt,0,0,0,gt.width,gt.height,at.depth,At,gt.data,0,0):e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,wt,Et,gt.width,gt.height,at.depth,0,gt.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ft?e.texSubImage3D(n.TEXTURE_2D_ARRAY,wt,0,0,0,gt.width,gt.height,at.depth,At,Ut,gt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,wt,Et,gt.width,gt.height,at.depth,0,At,Ut,gt.data)}else{Ft&&Qt&&e.texStorage2D(n.TEXTURE_2D,Gt,Et,yt[0].width,yt[0].height);for(let wt=0,q=yt.length;wt<q;wt++)gt=yt[wt],b.format!==qn?At!==null?Ft?e.compressedTexSubImage2D(n.TEXTURE_2D,wt,0,0,gt.width,gt.height,At,gt.data):e.compressedTexImage2D(n.TEXTURE_2D,wt,Et,gt.width,gt.height,0,gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ft?e.texSubImage2D(n.TEXTURE_2D,wt,0,0,gt.width,gt.height,At,Ut,gt.data):e.texImage2D(n.TEXTURE_2D,wt,Et,gt.width,gt.height,0,At,Ut,gt.data)}else if(b.isDataArrayTexture)Ft?(Qt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Gt,Et,at.width,at.height,at.depth),e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,at.width,at.height,at.depth,At,Ut,at.data)):e.texImage3D(n.TEXTURE_2D_ARRAY,0,Et,at.width,at.height,at.depth,0,At,Ut,at.data);else if(b.isData3DTexture)Ft?(Qt&&e.texStorage3D(n.TEXTURE_3D,Gt,Et,at.width,at.height,at.depth),e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,at.width,at.height,at.depth,At,Ut,at.data)):e.texImage3D(n.TEXTURE_3D,0,Et,at.width,at.height,at.depth,0,At,Ut,at.data);else if(b.isFramebufferTexture){if(Qt)if(Ft)e.texStorage2D(n.TEXTURE_2D,Gt,Et,at.width,at.height);else{let wt=at.width,q=at.height;for(let Dt=0;Dt<Gt;Dt++)e.texImage2D(n.TEXTURE_2D,Dt,Et,wt,q,0,At,Ut,null),wt>>=1,q>>=1}}else if(yt.length>0&&zt){Ft&&Qt&&e.texStorage2D(n.TEXTURE_2D,Gt,Et,yt[0].width,yt[0].height);for(let wt=0,q=yt.length;wt<q;wt++)gt=yt[wt],Ft?e.texSubImage2D(n.TEXTURE_2D,wt,0,0,At,Ut,gt):e.texImage2D(n.TEXTURE_2D,wt,Et,At,Ut,gt);b.generateMipmaps=!1}else Ft?(Qt&&e.texStorage2D(n.TEXTURE_2D,Gt,Et,at.width,at.height),e.texSubImage2D(n.TEXTURE_2D,0,0,0,At,Ut,at)):e.texImage2D(n.TEXTURE_2D,0,Et,At,Ut,at);_(b,zt)&&M(X),j.__version=K.version,b.onUpdate&&b.onUpdate(b)}E.__version=b.version}function $(E,b,G){if(b.image.length!==6)return;const X=rt(E,b),z=b.source;e.bindTexture(n.TEXTURE_CUBE_MAP,E.__webglTexture,n.TEXTURE0+G);const K=i.get(z);if(z.version!==K.__version||X===!0){e.activeTexture(n.TEXTURE0+G);const j=me.getPrimaries(me.workingColorSpace),it=b.colorSpace===yn?null:me.getPrimaries(b.colorSpace),ot=b.colorSpace===yn||j===it?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ot);const _t=b.isCompressedTexture||b.image[0].isCompressedTexture,Ct=b.image[0]&&b.image[0].isDataTexture,at=[];for(let wt=0;wt<6;wt++)!_t&&!Ct?at[wt]=v(b.image[wt],!1,!0,s.maxCubemapSize):at[wt]=Ct?b.image[wt].image:b.image[wt],at[wt]=P(b,at[wt]);const zt=at[0],At=p(zt)||a,Ut=r.convert(b.format,b.colorSpace),Et=r.convert(b.type),gt=y(b.internalFormat,Ut,Et,b.colorSpace),yt=a&&b.isVideoTexture!==!0,Ft=K.__version===void 0||X===!0;let Qt=C(b,zt,At);tt(n.TEXTURE_CUBE_MAP,b,At);let Gt;if(_t){yt&&Ft&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Qt,gt,zt.width,zt.height);for(let wt=0;wt<6;wt++){Gt=at[wt].mipmaps;for(let q=0;q<Gt.length;q++){const Dt=Gt[q];b.format!==qn?Ut!==null?yt?e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,q,0,0,Dt.width,Dt.height,Ut,Dt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,q,gt,Dt.width,Dt.height,0,Dt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):yt?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,q,0,0,Dt.width,Dt.height,Ut,Et,Dt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,q,gt,Dt.width,Dt.height,0,Ut,Et,Dt.data)}}}else{Gt=b.mipmaps,yt&&Ft&&(Gt.length>0&&Qt++,e.texStorage2D(n.TEXTURE_CUBE_MAP,Qt,gt,at[0].width,at[0].height));for(let wt=0;wt<6;wt++)if(Ct){yt?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,at[wt].width,at[wt].height,Ut,Et,at[wt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,gt,at[wt].width,at[wt].height,0,Ut,Et,at[wt].data);for(let q=0;q<Gt.length;q++){const It=Gt[q].image[wt].image;yt?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,q+1,0,0,It.width,It.height,Ut,Et,It.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,q+1,gt,It.width,It.height,0,Ut,Et,It.data)}}else{yt?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,Ut,Et,at[wt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,gt,Ut,Et,at[wt]);for(let q=0;q<Gt.length;q++){const Dt=Gt[q];yt?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,q+1,0,0,Ut,Et,Dt.image[wt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,q+1,gt,Ut,Et,Dt.image[wt])}}}_(b,At)&&M(n.TEXTURE_CUBE_MAP),K.__version=z.version,b.onUpdate&&b.onUpdate(b)}E.__version=b.version}function st(E,b,G,X,z,K){const j=r.convert(G.format,G.colorSpace),it=r.convert(G.type),ot=y(G.internalFormat,j,it,G.colorSpace);if(!i.get(b).__hasExternalTextures){const Ct=Math.max(1,b.width>>K),at=Math.max(1,b.height>>K);z===n.TEXTURE_3D||z===n.TEXTURE_2D_ARRAY?e.texImage3D(z,K,ot,Ct,at,b.depth,0,j,it,null):e.texImage2D(z,K,ot,Ct,at,0,j,it,null)}e.bindFramebuffer(n.FRAMEBUFFER,E),U(b)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,X,z,i.get(G).__webglTexture,0,D(b)):(z===n.TEXTURE_2D||z>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&z<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,X,z,i.get(G).__webglTexture,K),e.bindFramebuffer(n.FRAMEBUFFER,null)}function mt(E,b,G){if(n.bindRenderbuffer(n.RENDERBUFFER,E),b.depthBuffer&&!b.stencilBuffer){let X=a===!0?n.DEPTH_COMPONENT24:n.DEPTH_COMPONENT16;if(G||U(b)){const z=b.depthTexture;z&&z.isDepthTexture&&(z.type===Ui?X=n.DEPTH_COMPONENT32F:z.type===Ii&&(X=n.DEPTH_COMPONENT24));const K=D(b);U(b)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,K,X,b.width,b.height):n.renderbufferStorageMultisample(n.RENDERBUFFER,K,X,b.width,b.height)}else n.renderbufferStorage(n.RENDERBUFFER,X,b.width,b.height);n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.RENDERBUFFER,E)}else if(b.depthBuffer&&b.stencilBuffer){const X=D(b);G&&U(b)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,X,n.DEPTH24_STENCIL8,b.width,b.height):U(b)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,X,n.DEPTH24_STENCIL8,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,n.DEPTH_STENCIL,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.RENDERBUFFER,E)}else{const X=b.isWebGLMultipleRenderTargets===!0?b.texture:[b.texture];for(let z=0;z<X.length;z++){const K=X[z],j=r.convert(K.format,K.colorSpace),it=r.convert(K.type),ot=y(K.internalFormat,j,it,K.colorSpace),_t=D(b);G&&U(b)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,_t,ot,b.width,b.height):U(b)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,_t,ot,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,ot,b.width,b.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function xt(E,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,E),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(b.depthTexture).__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),Z(b.depthTexture,0);const X=i.get(b.depthTexture).__webglTexture,z=D(b);if(b.depthTexture.format===us)U(b)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,X,0,z):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,X,0);else if(b.depthTexture.format===tr)U(b)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,X,0,z):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,X,0);else throw new Error("Unknown depthTexture format")}function Mt(E){const b=i.get(E),G=E.isWebGLCubeRenderTarget===!0;if(E.depthTexture&&!b.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");xt(b.__webglFramebuffer,E)}else if(G){b.__webglDepthbuffer=[];for(let X=0;X<6;X++)e.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[X]),b.__webglDepthbuffer[X]=n.createRenderbuffer(),mt(b.__webglDepthbuffer[X],E,!1)}else e.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer=n.createRenderbuffer(),mt(b.__webglDepthbuffer,E,!1);e.bindFramebuffer(n.FRAMEBUFFER,null)}function bt(E,b,G){const X=i.get(E);b!==void 0&&st(X.__webglFramebuffer,E,E.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),G!==void 0&&Mt(E)}function x(E){const b=E.texture,G=i.get(E),X=i.get(b);E.addEventListener("dispose",N),E.isWebGLMultipleRenderTargets!==!0&&(X.__webglTexture===void 0&&(X.__webglTexture=n.createTexture()),X.__version=b.version,o.memory.textures++);const z=E.isWebGLCubeRenderTarget===!0,K=E.isWebGLMultipleRenderTargets===!0,j=p(E)||a;if(z){G.__webglFramebuffer=[];for(let it=0;it<6;it++)if(a&&b.mipmaps&&b.mipmaps.length>0){G.__webglFramebuffer[it]=[];for(let ot=0;ot<b.mipmaps.length;ot++)G.__webglFramebuffer[it][ot]=n.createFramebuffer()}else G.__webglFramebuffer[it]=n.createFramebuffer()}else{if(a&&b.mipmaps&&b.mipmaps.length>0){G.__webglFramebuffer=[];for(let it=0;it<b.mipmaps.length;it++)G.__webglFramebuffer[it]=n.createFramebuffer()}else G.__webglFramebuffer=n.createFramebuffer();if(K)if(s.drawBuffers){const it=E.texture;for(let ot=0,_t=it.length;ot<_t;ot++){const Ct=i.get(it[ot]);Ct.__webglTexture===void 0&&(Ct.__webglTexture=n.createTexture(),o.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&E.samples>0&&U(E)===!1){const it=K?b:[b];G.__webglMultisampledFramebuffer=n.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let ot=0;ot<it.length;ot++){const _t=it[ot];G.__webglColorRenderbuffer[ot]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,G.__webglColorRenderbuffer[ot]);const Ct=r.convert(_t.format,_t.colorSpace),at=r.convert(_t.type),zt=y(_t.internalFormat,Ct,at,_t.colorSpace,E.isXRRenderTarget===!0),At=D(E);n.renderbufferStorageMultisample(n.RENDERBUFFER,At,zt,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ot,n.RENDERBUFFER,G.__webglColorRenderbuffer[ot])}n.bindRenderbuffer(n.RENDERBUFFER,null),E.depthBuffer&&(G.__webglDepthRenderbuffer=n.createRenderbuffer(),mt(G.__webglDepthRenderbuffer,E,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(z){e.bindTexture(n.TEXTURE_CUBE_MAP,X.__webglTexture),tt(n.TEXTURE_CUBE_MAP,b,j);for(let it=0;it<6;it++)if(a&&b.mipmaps&&b.mipmaps.length>0)for(let ot=0;ot<b.mipmaps.length;ot++)st(G.__webglFramebuffer[it][ot],E,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+it,ot);else st(G.__webglFramebuffer[it],E,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+it,0);_(b,j)&&M(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(K){const it=E.texture;for(let ot=0,_t=it.length;ot<_t;ot++){const Ct=it[ot],at=i.get(Ct);e.bindTexture(n.TEXTURE_2D,at.__webglTexture),tt(n.TEXTURE_2D,Ct,j),st(G.__webglFramebuffer,E,Ct,n.COLOR_ATTACHMENT0+ot,n.TEXTURE_2D,0),_(Ct,j)&&M(n.TEXTURE_2D)}e.unbindTexture()}else{let it=n.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(a?it=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(it,X.__webglTexture),tt(it,b,j),a&&b.mipmaps&&b.mipmaps.length>0)for(let ot=0;ot<b.mipmaps.length;ot++)st(G.__webglFramebuffer[ot],E,b,n.COLOR_ATTACHMENT0,it,ot);else st(G.__webglFramebuffer,E,b,n.COLOR_ATTACHMENT0,it,0);_(b,j)&&M(it),e.unbindTexture()}E.depthBuffer&&Mt(E)}function L(E){const b=p(E)||a,G=E.isWebGLMultipleRenderTargets===!0?E.texture:[E.texture];for(let X=0,z=G.length;X<z;X++){const K=G[X];if(_(K,b)){const j=E.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,it=i.get(K).__webglTexture;e.bindTexture(j,it),M(j),e.unbindTexture()}}}function R(E){if(a&&E.samples>0&&U(E)===!1){const b=E.isWebGLMultipleRenderTargets?E.texture:[E.texture],G=E.width,X=E.height;let z=n.COLOR_BUFFER_BIT;const K=[],j=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,it=i.get(E),ot=E.isWebGLMultipleRenderTargets===!0;if(ot)for(let _t=0;_t<b.length;_t++)e.bindFramebuffer(n.FRAMEBUFFER,it.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_t,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,it.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+_t,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,it.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,it.__webglFramebuffer);for(let _t=0;_t<b.length;_t++){K.push(n.COLOR_ATTACHMENT0+_t),E.depthBuffer&&K.push(j);const Ct=it.__ignoreDepthValues!==void 0?it.__ignoreDepthValues:!1;if(Ct===!1&&(E.depthBuffer&&(z|=n.DEPTH_BUFFER_BIT),E.stencilBuffer&&(z|=n.STENCIL_BUFFER_BIT)),ot&&n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,it.__webglColorRenderbuffer[_t]),Ct===!0&&(n.invalidateFramebuffer(n.READ_FRAMEBUFFER,[j]),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[j])),ot){const at=i.get(b[_t]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,at,0)}n.blitFramebuffer(0,0,G,X,0,0,G,X,z,n.NEAREST),c&&n.invalidateFramebuffer(n.READ_FRAMEBUFFER,K)}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ot)for(let _t=0;_t<b.length;_t++){e.bindFramebuffer(n.FRAMEBUFFER,it.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_t,n.RENDERBUFFER,it.__webglColorRenderbuffer[_t]);const Ct=i.get(b[_t]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,it.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+_t,n.TEXTURE_2D,Ct,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,it.__webglMultisampledFramebuffer)}}function D(E){return Math.min(s.maxSamples,E.samples)}function U(E){const b=i.get(E);return a&&E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function F(E){const b=o.render.frame;h.get(E)!==b&&(h.set(E,b),E.update())}function P(E,b){const G=E.colorSpace,X=E.format,z=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||E.format===bl||G!==Mi&&G!==yn&&(me.getTransfer(G)===ye?a===!1?t.has("EXT_sRGB")===!0&&X===qn?(E.format=bl,E.minFilter=zn,E.generateMipmaps=!1):b=Uu.sRGBToLinear(b):(X!==qn||z!==Oi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),b}this.allocateTextureUnit=I,this.resetTextureUnits=Y,this.setTexture2D=Z,this.setTexture2DArray=Q,this.setTexture3D=nt,this.setTextureCube=pt,this.rebindTextures=bt,this.setupRenderTarget=x,this.updateRenderTargetMipmap=L,this.updateMultisampleRenderTarget=R,this.setupDepthRenderbuffer=Mt,this.setupFrameBufferTexture=st,this.useMultisampledRTT=U}function W1(n,t,e){const i=e.isWebGL2;function s(r,o=yn){let a;const l=me.getTransfer(o);if(r===Oi)return n.UNSIGNED_BYTE;if(r===bu)return n.UNSIGNED_SHORT_4_4_4_4;if(r===wu)return n.UNSIGNED_SHORT_5_5_5_1;if(r===Rd)return n.BYTE;if(r===Cd)return n.SHORT;if(r===Hl)return n.UNSIGNED_SHORT;if(r===Su)return n.INT;if(r===Ii)return n.UNSIGNED_INT;if(r===Ui)return n.FLOAT;if(r===Fr)return i?n.HALF_FLOAT:(a=t.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(r===Ld)return n.ALPHA;if(r===qn)return n.RGBA;if(r===Pd)return n.LUMINANCE;if(r===Dd)return n.LUMINANCE_ALPHA;if(r===us)return n.DEPTH_COMPONENT;if(r===tr)return n.DEPTH_STENCIL;if(r===bl)return a=t.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(r===Id)return n.RED;if(r===Eu)return n.RED_INTEGER;if(r===Ud)return n.RG;if(r===Tu)return n.RG_INTEGER;if(r===Au)return n.RGBA_INTEGER;if(r===Aa||r===Ra||r===Ca||r===La)if(l===ye)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===Aa)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Ra)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Ca)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===La)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===Aa)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Ra)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Ca)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===La)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Ec||r===Tc||r===Ac||r===Rc)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===Ec)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Tc)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Ac)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Rc)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Ru)return a=t.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===Cc||r===Lc)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(r===Cc)return l===ye?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===Lc)return l===ye?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Pc||r===Dc||r===Ic||r===Uc||r===Nc||r===zc||r===Oc||r===Fc||r===kc||r===Bc||r===Hc||r===Gc||r===Vc||r===Wc)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(r===Pc)return l===ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Dc)return l===ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Ic)return l===ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Uc)return l===ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Nc)return l===ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===zc)return l===ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Oc)return l===ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Fc)return l===ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===kc)return l===ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Bc)return l===ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Hc)return l===ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Gc)return l===ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Vc)return l===ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Wc)return l===ye?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Pa||r===Xc||r===qc)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(r===Pa)return l===ye?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Xc)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===qc)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Nd||r===Yc||r===Zc||r===Kc)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(r===Pa)return a.COMPRESSED_RED_RGTC1_EXT;if(r===Yc)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Zc)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Kc)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===hs?i?n.UNSIGNED_INT_24_8:(a=t.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):n[r]!==void 0?n[r]:null}return{convert:s}}class X1 extends Mn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class he extends Be{constructor(){super(),this.isGroup=!0,this.type="Group"}}const q1={type:"move"};class nl{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new he,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new he,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new he,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const v of t.hand.values()){const p=e.getJointPose(v,i),m=this._getHandJoint(c,v);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(q1)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new he;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}class Y1 extends rr{constructor(t,e){super();const i=this;let s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,g=null;const v=e.getContextAttributes();let p=null,m=null;const _=[],M=[],y=new Nt;let C=null;const A=new Mn;A.layers.enable(1),A.viewport=new qe;const w=new Mn;w.layers.enable(2),w.viewport=new qe;const N=[A,w],S=new X1;S.layers.enable(1),S.layers.enable(2);let T=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(tt){let rt=_[tt];return rt===void 0&&(rt=new nl,_[tt]=rt),rt.getTargetRaySpace()},this.getControllerGrip=function(tt){let rt=_[tt];return rt===void 0&&(rt=new nl,_[tt]=rt),rt.getGripSpace()},this.getHand=function(tt){let rt=_[tt];return rt===void 0&&(rt=new nl,_[tt]=rt),rt.getHandSpace()};function B(tt){const rt=M.indexOf(tt.inputSource);if(rt===-1)return;const vt=_[rt];vt!==void 0&&(vt.update(tt.inputSource,tt.frame,c||o),vt.dispatchEvent({type:tt.type,data:tt.inputSource}))}function Y(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",Y),s.removeEventListener("inputsourceschange",I);for(let tt=0;tt<_.length;tt++){const rt=M[tt];rt!==null&&(M[tt]=null,_[tt].disconnect(rt))}T=null,k=null,t.setRenderTarget(p),d=null,f=null,u=null,s=null,m=null,ut.stop(),i.isPresenting=!1,t.setPixelRatio(C),t.setSize(y.width,y.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(tt){r=tt,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(tt){a=tt,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(tt){c=tt},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(tt){if(s=tt,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",Y),s.addEventListener("inputsourceschange",I),v.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(y),s.renderState.layers===void 0||t.capabilities.isWebGL2===!1){const rt={antialias:s.renderState.layers===void 0?v.antialias:!0,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,rt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),m=new yi(d.framebufferWidth,d.framebufferHeight,{format:qn,type:Oi,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil})}else{let rt=null,vt=null,$=null;v.depth&&($=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,rt=v.stencil?tr:us,vt=v.stencil?hs:Ii);const st={colorFormat:e.RGBA8,depthFormat:$,scaleFactor:r};u=new XRWebGLBinding(s,e),f=u.createProjectionLayer(st),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),m=new yi(f.textureWidth,f.textureHeight,{format:qn,type:Oi,depthTexture:new Wu(f.textureWidth,f.textureHeight,vt,void 0,void 0,void 0,void 0,void 0,void 0,rt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0});const mt=t.properties.get(m);mt.__ignoreDepthValues=f.ignoreDepthValues}m.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),ut.setContext(s),ut.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function I(tt){for(let rt=0;rt<tt.removed.length;rt++){const vt=tt.removed[rt],$=M.indexOf(vt);$>=0&&(M[$]=null,_[$].disconnect(vt))}for(let rt=0;rt<tt.added.length;rt++){const vt=tt.added[rt];let $=M.indexOf(vt);if($===-1){for(let mt=0;mt<_.length;mt++)if(mt>=M.length){M.push(vt),$=mt;break}else if(M[mt]===null){M[mt]=vt,$=mt;break}if($===-1)break}const st=_[$];st&&st.connect(vt)}}const V=new W,Z=new W;function Q(tt,rt,vt){V.setFromMatrixPosition(rt.matrixWorld),Z.setFromMatrixPosition(vt.matrixWorld);const $=V.distanceTo(Z),st=rt.projectionMatrix.elements,mt=vt.projectionMatrix.elements,xt=st[14]/(st[10]-1),Mt=st[14]/(st[10]+1),bt=(st[9]+1)/st[5],x=(st[9]-1)/st[5],L=(st[8]-1)/st[0],R=(mt[8]+1)/mt[0],D=xt*L,U=xt*R,F=$/(-L+R),P=F*-L;rt.matrixWorld.decompose(tt.position,tt.quaternion,tt.scale),tt.translateX(P),tt.translateZ(F),tt.matrixWorld.compose(tt.position,tt.quaternion,tt.scale),tt.matrixWorldInverse.copy(tt.matrixWorld).invert();const E=xt+F,b=Mt+F,G=D-P,X=U+($-P),z=bt*Mt/b*E,K=x*Mt/b*E;tt.projectionMatrix.makePerspective(G,X,z,K,E,b),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert()}function nt(tt,rt){rt===null?tt.matrixWorld.copy(tt.matrix):tt.matrixWorld.multiplyMatrices(rt.matrixWorld,tt.matrix),tt.matrixWorldInverse.copy(tt.matrixWorld).invert()}this.updateCamera=function(tt){if(s===null)return;S.near=w.near=A.near=tt.near,S.far=w.far=A.far=tt.far,(T!==S.near||k!==S.far)&&(s.updateRenderState({depthNear:S.near,depthFar:S.far}),T=S.near,k=S.far);const rt=tt.parent,vt=S.cameras;nt(S,rt);for(let $=0;$<vt.length;$++)nt(vt[$],rt);vt.length===2?Q(S,A,w):S.projectionMatrix.copy(A.projectionMatrix),pt(tt,S,rt)};function pt(tt,rt,vt){vt===null?tt.matrix.copy(rt.matrixWorld):(tt.matrix.copy(vt.matrixWorld),tt.matrix.invert(),tt.matrix.multiply(rt.matrixWorld)),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.updateMatrixWorld(!0),tt.projectionMatrix.copy(rt.projectionMatrix),tt.projectionMatrixInverse.copy(rt.projectionMatrixInverse),tt.isPerspectiveCamera&&(tt.fov=$o*2*Math.atan(1/tt.projectionMatrix.elements[5]),tt.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(tt){l=tt,f!==null&&(f.fixedFoveation=tt),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=tt)};let lt=null;function dt(tt,rt){if(h=rt.getViewerPose(c||o),g=rt,h!==null){const vt=h.views;d!==null&&(t.setRenderTargetFramebuffer(m,d.framebuffer),t.setRenderTarget(m));let $=!1;vt.length!==S.cameras.length&&(S.cameras.length=0,$=!0);for(let st=0;st<vt.length;st++){const mt=vt[st];let xt=null;if(d!==null)xt=d.getViewport(mt);else{const bt=u.getViewSubImage(f,mt);xt=bt.viewport,st===0&&(t.setRenderTargetTextures(m,bt.colorTexture,f.ignoreDepthValues?void 0:bt.depthStencilTexture),t.setRenderTarget(m))}let Mt=N[st];Mt===void 0&&(Mt=new Mn,Mt.layers.enable(st),Mt.viewport=new qe,N[st]=Mt),Mt.matrix.fromArray(mt.transform.matrix),Mt.matrix.decompose(Mt.position,Mt.quaternion,Mt.scale),Mt.projectionMatrix.fromArray(mt.projectionMatrix),Mt.projectionMatrixInverse.copy(Mt.projectionMatrix).invert(),Mt.viewport.set(xt.x,xt.y,xt.width,xt.height),st===0&&(S.matrix.copy(Mt.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),$===!0&&S.cameras.push(Mt)}}for(let vt=0;vt<_.length;vt++){const $=M[vt],st=_[vt];$!==null&&st!==void 0&&st.update($,rt,c||o)}lt&&lt(tt,rt),rt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:rt}),g=null}const ut=new Vu;ut.setAnimationLoop(dt),this.setAnimationLoop=function(tt){lt=tt},this.dispose=function(){}}}function Z1(n,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function i(p,m){m.color.getRGB(p.fogColor.value,Bu(n)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,_,M,y){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(p,m):m.isMeshToonMaterial?(r(p,m),u(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m)):m.isMeshStandardMaterial?(r(p,m),f(p,m),m.isMeshPhysicalMaterial&&d(p,m,y)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),v(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?l(p,m,_,M):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===gn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===gn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);const _=t.get(m).envMap;if(_&&(p.envMap.value=_,p.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap){p.lightMap.value=m.lightMap;const M=n._useLegacyLights===!0?Math.PI:1;p.lightMapIntensity.value=m.lightMapIntensity*M,e(m.lightMap,p.lightMapTransform)}m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,_,M){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*_,p.scale.value=M*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function f(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),t.get(m).envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function d(p,m,_){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===gn&&p.clearcoatNormalScale.value.negate())),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=_.texture,p.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function v(p,m){const _=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(_.matrixWorld),p.nearDistance.value=_.shadow.camera.near,p.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function K1(n,t,e,i){let s={},r={},o=[];const a=e.isWebGL2?n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(_,M){const y=M.program;i.uniformBlockBinding(_,y)}function c(_,M){let y=s[_.id];y===void 0&&(g(_),y=h(_),s[_.id]=y,_.addEventListener("dispose",p));const C=M.program;i.updateUBOMapping(_,C);const A=t.render.frame;r[_.id]!==A&&(f(_),r[_.id]=A)}function h(_){const M=u();_.__bindingPointIndex=M;const y=n.createBuffer(),C=_.__size,A=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,C,A),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,M,y),y}function u(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(_){const M=s[_.id],y=_.uniforms,C=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let A=0,w=y.length;A<w;A++){const N=Array.isArray(y[A])?y[A]:[y[A]];for(let S=0,T=N.length;S<T;S++){const k=N[S];if(d(k,A,S,C)===!0){const B=k.__offset,Y=Array.isArray(k.value)?k.value:[k.value];let I=0;for(let V=0;V<Y.length;V++){const Z=Y[V],Q=v(Z);typeof Z=="number"||typeof Z=="boolean"?(k.__data[0]=Z,n.bufferSubData(n.UNIFORM_BUFFER,B+I,k.__data)):Z.isMatrix3?(k.__data[0]=Z.elements[0],k.__data[1]=Z.elements[1],k.__data[2]=Z.elements[2],k.__data[3]=0,k.__data[4]=Z.elements[3],k.__data[5]=Z.elements[4],k.__data[6]=Z.elements[5],k.__data[7]=0,k.__data[8]=Z.elements[6],k.__data[9]=Z.elements[7],k.__data[10]=Z.elements[8],k.__data[11]=0):(Z.toArray(k.__data,I),I+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,B,k.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(_,M,y,C){const A=_.value,w=M+"_"+y;if(C[w]===void 0)return typeof A=="number"||typeof A=="boolean"?C[w]=A:C[w]=A.clone(),!0;{const N=C[w];if(typeof A=="number"||typeof A=="boolean"){if(N!==A)return C[w]=A,!0}else if(N.equals(A)===!1)return N.copy(A),!0}return!1}function g(_){const M=_.uniforms;let y=0;const C=16;for(let w=0,N=M.length;w<N;w++){const S=Array.isArray(M[w])?M[w]:[M[w]];for(let T=0,k=S.length;T<k;T++){const B=S[T],Y=Array.isArray(B.value)?B.value:[B.value];for(let I=0,V=Y.length;I<V;I++){const Z=Y[I],Q=v(Z),nt=y%C;nt!==0&&C-nt<Q.boundary&&(y+=C-nt),B.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=y,y+=Q.storage}}}const A=y%C;return A>0&&(y+=C-A),_.__size=y,_.__cache={},this}function v(_){const M={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(M.boundary=4,M.storage=4):_.isVector2?(M.boundary=8,M.storage=8):_.isVector3||_.isColor?(M.boundary=16,M.storage=12):_.isVector4?(M.boundary=16,M.storage=16):_.isMatrix3?(M.boundary=48,M.storage=48):_.isMatrix4?(M.boundary=64,M.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),M}function p(_){const M=_.target;M.removeEventListener("dispose",p);const y=o.indexOf(M.__bindingPointIndex);o.splice(y,1),n.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function m(){for(const _ in s)n.deleteBuffer(s[_]);o=[],s={},r={}}return{bind:l,update:c,dispose:m}}class $u{constructor(t={}){const{canvas:e=qd(),context:i=null,depth:s=!0,stencil:r=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=t;this.isWebGLRenderer=!0;let f;i!==null?f=i.getContextAttributes().alpha:f=o;const d=new Uint32Array(4),g=new Int32Array(4);let v=null,p=null;const m=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ne,this._useLegacyLights=!1,this.toneMapping=zi,this.toneMappingExposure=1;const M=this;let y=!1,C=0,A=0,w=null,N=-1,S=null;const T=new qe,k=new qe;let B=null;const Y=new Wt(0);let I=0,V=e.width,Z=e.height,Q=1,nt=null,pt=null;const lt=new qe(0,0,V,Z),dt=new qe(0,0,V,Z);let ut=!1;const tt=new Xl;let rt=!1,vt=!1,$=null;const st=new fe,mt=new Nt,xt=new W,Mt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function bt(){return w===null?Q:1}let x=i;function L(O,et){for(let ht=0;ht<O.length;ht++){const ft=O[ht],ct=e.getContext(ft,et);if(ct!==null)return ct}return null}try{const O={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Bl}`),e.addEventListener("webglcontextlost",wt,!1),e.addEventListener("webglcontextrestored",q,!1),e.addEventListener("webglcontextcreationerror",Dt,!1),x===null){const et=["webgl2","webgl","experimental-webgl"];if(M.isWebGL1Renderer===!0&&et.shift(),x=L(et,O),x===null)throw L(et)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&x instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),x.getShaderPrecisionFormat===void 0&&(x.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(O){throw console.error("THREE.WebGLRenderer: "+O.message),O}let R,D,U,F,P,E,b,G,X,z,K,j,it,ot,_t,Ct,at,zt,At,Ut,Et,gt,yt,Ft;function Qt(){R=new og(x),D=new tg(x,R,t),R.init(D),gt=new W1(x,R,D),U=new G1(x,R,D),F=new cg(x),P=new C1,E=new V1(x,R,U,P,D,gt,F),b=new ng(M),G=new rg(M),X=new xp(x,D),yt=new Jm(x,R,X,D),z=new ag(x,X,F,yt),K=new dg(x,z,X,F),At=new fg(x,D,E),Ct=new eg(P),j=new R1(M,b,G,R,D,yt,Ct),it=new Z1(M,P),ot=new P1,_t=new O1(R,D),zt=new $m(M,b,G,U,K,f,l),at=new H1(M,K,D),Ft=new K1(x,F,D,U),Ut=new Qm(x,R,F,D),Et=new lg(x,R,F,D),F.programs=j.programs,M.capabilities=D,M.extensions=R,M.properties=P,M.renderLists=ot,M.shadowMap=at,M.state=U,M.info=F}Qt();const Gt=new Y1(M,x);this.xr=Gt,this.getContext=function(){return x},this.getContextAttributes=function(){return x.getContextAttributes()},this.forceContextLoss=function(){const O=R.get("WEBGL_lose_context");O&&O.loseContext()},this.forceContextRestore=function(){const O=R.get("WEBGL_lose_context");O&&O.restoreContext()},this.getPixelRatio=function(){return Q},this.setPixelRatio=function(O){O!==void 0&&(Q=O,this.setSize(V,Z,!1))},this.getSize=function(O){return O.set(V,Z)},this.setSize=function(O,et,ht=!0){if(Gt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=O,Z=et,e.width=Math.floor(O*Q),e.height=Math.floor(et*Q),ht===!0&&(e.style.width=O+"px",e.style.height=et+"px"),this.setViewport(0,0,O,et)},this.getDrawingBufferSize=function(O){return O.set(V*Q,Z*Q).floor()},this.setDrawingBufferSize=function(O,et,ht){V=O,Z=et,Q=ht,e.width=Math.floor(O*ht),e.height=Math.floor(et*ht),this.setViewport(0,0,O,et)},this.getCurrentViewport=function(O){return O.copy(T)},this.getViewport=function(O){return O.copy(lt)},this.setViewport=function(O,et,ht,ft){O.isVector4?lt.set(O.x,O.y,O.z,O.w):lt.set(O,et,ht,ft),U.viewport(T.copy(lt).multiplyScalar(Q).floor())},this.getScissor=function(O){return O.copy(dt)},this.setScissor=function(O,et,ht,ft){O.isVector4?dt.set(O.x,O.y,O.z,O.w):dt.set(O,et,ht,ft),U.scissor(k.copy(dt).multiplyScalar(Q).floor())},this.getScissorTest=function(){return ut},this.setScissorTest=function(O){U.setScissorTest(ut=O)},this.setOpaqueSort=function(O){nt=O},this.setTransparentSort=function(O){pt=O},this.getClearColor=function(O){return O.copy(zt.getClearColor())},this.setClearColor=function(){zt.setClearColor.apply(zt,arguments)},this.getClearAlpha=function(){return zt.getClearAlpha()},this.setClearAlpha=function(){zt.setClearAlpha.apply(zt,arguments)},this.clear=function(O=!0,et=!0,ht=!0){let ft=0;if(O){let ct=!1;if(w!==null){const Ot=w.texture.format;ct=Ot===Au||Ot===Tu||Ot===Eu}if(ct){const Ot=w.texture.type,kt=Ot===Oi||Ot===Ii||Ot===Hl||Ot===hs||Ot===bu||Ot===wu,Xt=zt.getClearColor(),$t=zt.getClearAlpha(),ie=Xt.r,te=Xt.g,ee=Xt.b;kt?(d[0]=ie,d[1]=te,d[2]=ee,d[3]=$t,x.clearBufferuiv(x.COLOR,0,d)):(g[0]=ie,g[1]=te,g[2]=ee,g[3]=$t,x.clearBufferiv(x.COLOR,0,g))}else ft|=x.COLOR_BUFFER_BIT}et&&(ft|=x.DEPTH_BUFFER_BIT),ht&&(ft|=x.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),x.clear(ft)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",wt,!1),e.removeEventListener("webglcontextrestored",q,!1),e.removeEventListener("webglcontextcreationerror",Dt,!1),ot.dispose(),_t.dispose(),P.dispose(),b.dispose(),G.dispose(),K.dispose(),yt.dispose(),Ft.dispose(),j.dispose(),Gt.dispose(),Gt.removeEventListener("sessionstart",Ge),Gt.removeEventListener("sessionend",ue),$&&($.dispose(),$=null),Fe.stop()};function wt(O){O.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),y=!0}function q(){console.log("THREE.WebGLRenderer: Context Restored."),y=!1;const O=F.autoReset,et=at.enabled,ht=at.autoUpdate,ft=at.needsUpdate,ct=at.type;Qt(),F.autoReset=O,at.enabled=et,at.autoUpdate=ht,at.needsUpdate=ft,at.type=ct}function Dt(O){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",O.statusMessage)}function It(O){const et=O.target;et.removeEventListener("dispose",It),Tt(et)}function Tt(O){Rt(O),P.remove(O)}function Rt(O){const et=P.get(O).programs;et!==void 0&&(et.forEach(function(ht){j.releaseProgram(ht)}),O.isShaderMaterial&&j.releaseShaderCache(O))}this.renderBufferDirect=function(O,et,ht,ft,ct,Ot){et===null&&(et=Mt);const kt=ct.isMesh&&ct.matrixWorld.determinant()<0,Xt=Xf(O,et,ht,ft,ct);U.setMaterial(ft,kt);let $t=ht.index,ie=1;if(ft.wireframe===!0){if($t=z.getWireframeAttribute(ht),$t===void 0)return;ie=2}const te=ht.drawRange,ee=ht.attributes.position;let Pe=te.start*ie,bn=(te.start+te.count)*ie;Ot!==null&&(Pe=Math.max(Pe,Ot.start*ie),bn=Math.min(bn,(Ot.start+Ot.count)*ie)),$t!==null?(Pe=Math.max(Pe,0),bn=Math.min(bn,$t.count)):ee!=null&&(Pe=Math.max(Pe,0),bn=Math.min(bn,ee.count));const Ke=bn-Pe;if(Ke<0||Ke===1/0)return;yt.setup(ct,ft,Xt,ht,$t);let ai,we=Ut;if($t!==null&&(ai=X.get($t),we=Et,we.setIndex(ai)),ct.isMesh)ft.wireframe===!0?(U.setLineWidth(ft.wireframeLinewidth*bt()),we.setMode(x.LINES)):we.setMode(x.TRIANGLES);else if(ct.isLine){let re=ft.linewidth;re===void 0&&(re=1),U.setLineWidth(re*bt()),ct.isLineSegments?we.setMode(x.LINES):ct.isLineLoop?we.setMode(x.LINE_LOOP):we.setMode(x.LINE_STRIP)}else ct.isPoints?we.setMode(x.POINTS):ct.isSprite&&we.setMode(x.TRIANGLES);if(ct.isBatchedMesh)we.renderMultiDraw(ct._multiDrawStarts,ct._multiDrawCounts,ct._multiDrawCount);else if(ct.isInstancedMesh)we.renderInstances(Pe,Ke,ct.count);else if(ht.isInstancedBufferGeometry){const re=ht._maxInstanceCount!==void 0?ht._maxInstanceCount:1/0,Sa=Math.min(ht.instanceCount,re);we.renderInstances(Pe,Ke,Sa)}else we.render(Pe,Ke)};function jt(O,et,ht){O.transparent===!0&&O.side===ze&&O.forceSinglePass===!1?(O.side=gn,O.needsUpdate=!0,Jr(O,et,ht),O.side=_i,O.needsUpdate=!0,Jr(O,et,ht),O.side=ze):Jr(O,et,ht)}this.compile=function(O,et,ht=null){ht===null&&(ht=O),p=_t.get(ht),p.init(),_.push(p),ht.traverseVisible(function(ct){ct.isLight&&ct.layers.test(et.layers)&&(p.pushLight(ct),ct.castShadow&&p.pushShadow(ct))}),O!==ht&&O.traverseVisible(function(ct){ct.isLight&&ct.layers.test(et.layers)&&(p.pushLight(ct),ct.castShadow&&p.pushShadow(ct))}),p.setupLights(M._useLegacyLights);const ft=new Set;return O.traverse(function(ct){const Ot=ct.material;if(Ot)if(Array.isArray(Ot))for(let kt=0;kt<Ot.length;kt++){const Xt=Ot[kt];jt(Xt,ht,ct),ft.add(Xt)}else jt(Ot,ht,ct),ft.add(Ot)}),_.pop(),p=null,ft},this.compileAsync=function(O,et,ht=null){const ft=this.compile(O,et,ht);return new Promise(ct=>{function Ot(){if(ft.forEach(function(kt){P.get(kt).currentProgram.isReady()&&ft.delete(kt)}),ft.size===0){ct(O);return}setTimeout(Ot,10)}R.get("KHR_parallel_shader_compile")!==null?Ot():setTimeout(Ot,10)})};let ae=null;function Oe(O){ae&&ae(O)}function Ge(){Fe.stop()}function ue(){Fe.start()}const Fe=new Vu;Fe.setAnimationLoop(Oe),typeof self<"u"&&Fe.setContext(self),this.setAnimationLoop=function(O){ae=O,Gt.setAnimationLoop(O),O===null?Fe.stop():Fe.start()},Gt.addEventListener("sessionstart",Ge),Gt.addEventListener("sessionend",ue),this.render=function(O,et){if(et!==void 0&&et.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(y===!0)return;O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),et.parent===null&&et.matrixWorldAutoUpdate===!0&&et.updateMatrixWorld(),Gt.enabled===!0&&Gt.isPresenting===!0&&(Gt.cameraAutoUpdate===!0&&Gt.updateCamera(et),et=Gt.getCamera()),O.isScene===!0&&O.onBeforeRender(M,O,et,w),p=_t.get(O,_.length),p.init(),_.push(p),st.multiplyMatrices(et.projectionMatrix,et.matrixWorldInverse),tt.setFromProjectionMatrix(st),vt=this.localClippingEnabled,rt=Ct.init(this.clippingPlanes,vt),v=ot.get(O,m.length),v.init(),m.push(v),un(O,et,0,M.sortObjects),v.finish(),M.sortObjects===!0&&v.sort(nt,pt),this.info.render.frame++,rt===!0&&Ct.beginShadows();const ht=p.state.shadowsArray;if(at.render(ht,O,et),rt===!0&&Ct.endShadows(),this.info.autoReset===!0&&this.info.reset(),zt.render(v,O),p.setupLights(M._useLegacyLights),et.isArrayCamera){const ft=et.cameras;for(let ct=0,Ot=ft.length;ct<Ot;ct++){const kt=ft[ct];Gi(v,O,kt,kt.viewport)}}else Gi(v,O,et);w!==null&&(E.updateMultisampleRenderTarget(w),E.updateRenderTargetMipmap(w)),O.isScene===!0&&O.onAfterRender(M,O,et),yt.resetDefaultState(),N=-1,S=null,_.pop(),_.length>0?p=_[_.length-1]:p=null,m.pop(),m.length>0?v=m[m.length-1]:v=null};function un(O,et,ht,ft){if(O.visible===!1)return;if(O.layers.test(et.layers)){if(O.isGroup)ht=O.renderOrder;else if(O.isLOD)O.autoUpdate===!0&&O.update(et);else if(O.isLight)p.pushLight(O),O.castShadow&&p.pushShadow(O);else if(O.isSprite){if(!O.frustumCulled||tt.intersectsSprite(O)){ft&&xt.setFromMatrixPosition(O.matrixWorld).applyMatrix4(st);const kt=K.update(O),Xt=O.material;Xt.visible&&v.push(O,kt,Xt,ht,xt.z,null)}}else if((O.isMesh||O.isLine||O.isPoints)&&(!O.frustumCulled||tt.intersectsObject(O))){const kt=K.update(O),Xt=O.material;if(ft&&(O.boundingSphere!==void 0?(O.boundingSphere===null&&O.computeBoundingSphere(),xt.copy(O.boundingSphere.center)):(kt.boundingSphere===null&&kt.computeBoundingSphere(),xt.copy(kt.boundingSphere.center)),xt.applyMatrix4(O.matrixWorld).applyMatrix4(st)),Array.isArray(Xt)){const $t=kt.groups;for(let ie=0,te=$t.length;ie<te;ie++){const ee=$t[ie],Pe=Xt[ee.materialIndex];Pe&&Pe.visible&&v.push(O,kt,Pe,ht,xt.z,ee)}}else Xt.visible&&v.push(O,kt,Xt,ht,xt.z,null)}}const Ot=O.children;for(let kt=0,Xt=Ot.length;kt<Xt;kt++)un(Ot[kt],et,ht,ft)}function Gi(O,et,ht,ft){const ct=O.opaque,Ot=O.transmissive,kt=O.transparent;p.setupLightsView(ht),rt===!0&&Ct.setGlobalState(M.clippingPlanes,ht),Ot.length>0&&$r(ct,Ot,et,ht),ft&&U.viewport(T.copy(ft)),ct.length>0&&Vi(ct,et,ht),Ot.length>0&&Vi(Ot,et,ht),kt.length>0&&Vi(kt,et,ht),U.buffers.depth.setTest(!0),U.buffers.depth.setMask(!0),U.buffers.color.setMask(!0),U.setPolygonOffset(!1)}function $r(O,et,ht,ft){if((ht.isScene===!0?ht.overrideMaterial:null)!==null)return;const Ot=D.isWebGL2;$===null&&($=new yi(1,1,{generateMipmaps:!0,type:R.has("EXT_color_buffer_half_float")?Fr:Oi,minFilter:Qs,samples:Ot?4:0})),M.getDrawingBufferSize(mt),Ot?$.setSize(mt.x,mt.y):$.setSize(wl(mt.x),wl(mt.y));const kt=M.getRenderTarget();M.setRenderTarget($),M.getClearColor(Y),I=M.getClearAlpha(),I<1&&M.setClearColor(16777215,.5),M.clear();const Xt=M.toneMapping;M.toneMapping=zi,Vi(O,ht,ft),E.updateMultisampleRenderTarget($),E.updateRenderTargetMipmap($);let $t=!1;for(let ie=0,te=et.length;ie<te;ie++){const ee=et[ie],Pe=ee.object,bn=ee.geometry,Ke=ee.material,ai=ee.group;if(Ke.side===ze&&Pe.layers.test(ft.layers)){const we=Ke.side;Ke.side=gn,Ke.needsUpdate=!0,pc(Pe,ht,ft,bn,Ke,ai),Ke.side=we,Ke.needsUpdate=!0,$t=!0}}$t===!0&&(E.updateMultisampleRenderTarget($),E.updateRenderTargetMipmap($)),M.setRenderTarget(kt),M.setClearColor(Y,I),M.toneMapping=Xt}function Vi(O,et,ht){const ft=et.isScene===!0?et.overrideMaterial:null;for(let ct=0,Ot=O.length;ct<Ot;ct++){const kt=O[ct],Xt=kt.object,$t=kt.geometry,ie=ft===null?kt.material:ft,te=kt.group;Xt.layers.test(ht.layers)&&pc(Xt,et,ht,$t,ie,te)}}function pc(O,et,ht,ft,ct,Ot){O.onBeforeRender(M,et,ht,ft,ct,Ot),O.modelViewMatrix.multiplyMatrices(ht.matrixWorldInverse,O.matrixWorld),O.normalMatrix.getNormalMatrix(O.modelViewMatrix),ct.onBeforeRender(M,et,ht,ft,O,Ot),ct.transparent===!0&&ct.side===ze&&ct.forceSinglePass===!1?(ct.side=gn,ct.needsUpdate=!0,M.renderBufferDirect(ht,et,ft,ct,O,Ot),ct.side=_i,ct.needsUpdate=!0,M.renderBufferDirect(ht,et,ft,ct,O,Ot),ct.side=ze):M.renderBufferDirect(ht,et,ft,ct,O,Ot),O.onAfterRender(M,et,ht,ft,ct,Ot)}function Jr(O,et,ht){et.isScene!==!0&&(et=Mt);const ft=P.get(O),ct=p.state.lights,Ot=p.state.shadowsArray,kt=ct.state.version,Xt=j.getParameters(O,ct.state,Ot,et,ht),$t=j.getProgramCacheKey(Xt);let ie=ft.programs;ft.environment=O.isMeshStandardMaterial?et.environment:null,ft.fog=et.fog,ft.envMap=(O.isMeshStandardMaterial?G:b).get(O.envMap||ft.environment),ie===void 0&&(O.addEventListener("dispose",It),ie=new Map,ft.programs=ie);let te=ie.get($t);if(te!==void 0){if(ft.currentProgram===te&&ft.lightsStateVersion===kt)return gc(O,Xt),te}else Xt.uniforms=j.getUniforms(O),O.onBuild(ht,Xt,M),O.onBeforeCompile(Xt,M),te=j.acquireProgram(Xt,$t),ie.set($t,te),ft.uniforms=Xt.uniforms;const ee=ft.uniforms;return(!O.isShaderMaterial&&!O.isRawShaderMaterial||O.clipping===!0)&&(ee.clippingPlanes=Ct.uniform),gc(O,Xt),ft.needsLights=Yf(O),ft.lightsStateVersion=kt,ft.needsLights&&(ee.ambientLightColor.value=ct.state.ambient,ee.lightProbe.value=ct.state.probe,ee.directionalLights.value=ct.state.directional,ee.directionalLightShadows.value=ct.state.directionalShadow,ee.spotLights.value=ct.state.spot,ee.spotLightShadows.value=ct.state.spotShadow,ee.rectAreaLights.value=ct.state.rectArea,ee.ltc_1.value=ct.state.rectAreaLTC1,ee.ltc_2.value=ct.state.rectAreaLTC2,ee.pointLights.value=ct.state.point,ee.pointLightShadows.value=ct.state.pointShadow,ee.hemisphereLights.value=ct.state.hemi,ee.directionalShadowMap.value=ct.state.directionalShadowMap,ee.directionalShadowMatrix.value=ct.state.directionalShadowMatrix,ee.spotShadowMap.value=ct.state.spotShadowMap,ee.spotLightMatrix.value=ct.state.spotLightMatrix,ee.spotLightMap.value=ct.state.spotLightMap,ee.pointShadowMap.value=ct.state.pointShadowMap,ee.pointShadowMatrix.value=ct.state.pointShadowMatrix),ft.currentProgram=te,ft.uniformsList=null,te}function mc(O){if(O.uniformsList===null){const et=O.currentProgram.getUniforms();O.uniformsList=zo.seqWithValue(et.seq,O.uniforms)}return O.uniformsList}function gc(O,et){const ht=P.get(O);ht.outputColorSpace=et.outputColorSpace,ht.batching=et.batching,ht.instancing=et.instancing,ht.instancingColor=et.instancingColor,ht.skinning=et.skinning,ht.morphTargets=et.morphTargets,ht.morphNormals=et.morphNormals,ht.morphColors=et.morphColors,ht.morphTargetsCount=et.morphTargetsCount,ht.numClippingPlanes=et.numClippingPlanes,ht.numIntersection=et.numClipIntersection,ht.vertexAlphas=et.vertexAlphas,ht.vertexTangents=et.vertexTangents,ht.toneMapping=et.toneMapping}function Xf(O,et,ht,ft,ct){et.isScene!==!0&&(et=Mt),E.resetTextureUnits();const Ot=et.fog,kt=ft.isMeshStandardMaterial?et.environment:null,Xt=w===null?M.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:Mi,$t=(ft.isMeshStandardMaterial?G:b).get(ft.envMap||kt),ie=ft.vertexColors===!0&&!!ht.attributes.color&&ht.attributes.color.itemSize===4,te=!!ht.attributes.tangent&&(!!ft.normalMap||ft.anisotropy>0),ee=!!ht.morphAttributes.position,Pe=!!ht.morphAttributes.normal,bn=!!ht.morphAttributes.color;let Ke=zi;ft.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(Ke=M.toneMapping);const ai=ht.morphAttributes.position||ht.morphAttributes.normal||ht.morphAttributes.color,we=ai!==void 0?ai.length:0,re=P.get(ft),Sa=p.state.lights;if(rt===!0&&(vt===!0||O!==S)){const Pn=O===S&&ft.id===N;Ct.setState(ft,O,Pn)}let Re=!1;ft.version===re.__version?(re.needsLights&&re.lightsStateVersion!==Sa.state.version||re.outputColorSpace!==Xt||ct.isBatchedMesh&&re.batching===!1||!ct.isBatchedMesh&&re.batching===!0||ct.isInstancedMesh&&re.instancing===!1||!ct.isInstancedMesh&&re.instancing===!0||ct.isSkinnedMesh&&re.skinning===!1||!ct.isSkinnedMesh&&re.skinning===!0||ct.isInstancedMesh&&re.instancingColor===!0&&ct.instanceColor===null||ct.isInstancedMesh&&re.instancingColor===!1&&ct.instanceColor!==null||re.envMap!==$t||ft.fog===!0&&re.fog!==Ot||re.numClippingPlanes!==void 0&&(re.numClippingPlanes!==Ct.numPlanes||re.numIntersection!==Ct.numIntersection)||re.vertexAlphas!==ie||re.vertexTangents!==te||re.morphTargets!==ee||re.morphNormals!==Pe||re.morphColors!==bn||re.toneMapping!==Ke||D.isWebGL2===!0&&re.morphTargetsCount!==we)&&(Re=!0):(Re=!0,re.__version=ft.version);let Wi=re.currentProgram;Re===!0&&(Wi=Jr(ft,et,ct));let xc=!1,fr=!1,ba=!1;const rn=Wi.getUniforms(),Xi=re.uniforms;if(U.useProgram(Wi.program)&&(xc=!0,fr=!0,ba=!0),ft.id!==N&&(N=ft.id,fr=!0),xc||S!==O){rn.setValue(x,"projectionMatrix",O.projectionMatrix),rn.setValue(x,"viewMatrix",O.matrixWorldInverse);const Pn=rn.map.cameraPosition;Pn!==void 0&&Pn.setValue(x,xt.setFromMatrixPosition(O.matrixWorld)),D.logarithmicDepthBuffer&&rn.setValue(x,"logDepthBufFC",2/(Math.log(O.far+1)/Math.LN2)),(ft.isMeshPhongMaterial||ft.isMeshToonMaterial||ft.isMeshLambertMaterial||ft.isMeshBasicMaterial||ft.isMeshStandardMaterial||ft.isShaderMaterial)&&rn.setValue(x,"isOrthographic",O.isOrthographicCamera===!0),S!==O&&(S=O,fr=!0,ba=!0)}if(ct.isSkinnedMesh){rn.setOptional(x,ct,"bindMatrix"),rn.setOptional(x,ct,"bindMatrixInverse");const Pn=ct.skeleton;Pn&&(D.floatVertexTextures?(Pn.boneTexture===null&&Pn.computeBoneTexture(),rn.setValue(x,"boneTexture",Pn.boneTexture,E)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}ct.isBatchedMesh&&(rn.setOptional(x,ct,"batchingTexture"),rn.setValue(x,"batchingTexture",ct._matricesTexture,E));const wa=ht.morphAttributes;if((wa.position!==void 0||wa.normal!==void 0||wa.color!==void 0&&D.isWebGL2===!0)&&At.update(ct,ht,Wi),(fr||re.receiveShadow!==ct.receiveShadow)&&(re.receiveShadow=ct.receiveShadow,rn.setValue(x,"receiveShadow",ct.receiveShadow)),ft.isMeshGouraudMaterial&&ft.envMap!==null&&(Xi.envMap.value=$t,Xi.flipEnvMap.value=$t.isCubeTexture&&$t.isRenderTargetTexture===!1?-1:1),fr&&(rn.setValue(x,"toneMappingExposure",M.toneMappingExposure),re.needsLights&&qf(Xi,ba),Ot&&ft.fog===!0&&it.refreshFogUniforms(Xi,Ot),it.refreshMaterialUniforms(Xi,ft,Q,Z,$),zo.upload(x,mc(re),Xi,E)),ft.isShaderMaterial&&ft.uniformsNeedUpdate===!0&&(zo.upload(x,mc(re),Xi,E),ft.uniformsNeedUpdate=!1),ft.isSpriteMaterial&&rn.setValue(x,"center",ct.center),rn.setValue(x,"modelViewMatrix",ct.modelViewMatrix),rn.setValue(x,"normalMatrix",ct.normalMatrix),rn.setValue(x,"modelMatrix",ct.matrixWorld),ft.isShaderMaterial||ft.isRawShaderMaterial){const Pn=ft.uniformsGroups;for(let Ea=0,Zf=Pn.length;Ea<Zf;Ea++)if(D.isWebGL2){const vc=Pn[Ea];Ft.update(vc,Wi),Ft.bind(vc,Wi)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Wi}function qf(O,et){O.ambientLightColor.needsUpdate=et,O.lightProbe.needsUpdate=et,O.directionalLights.needsUpdate=et,O.directionalLightShadows.needsUpdate=et,O.pointLights.needsUpdate=et,O.pointLightShadows.needsUpdate=et,O.spotLights.needsUpdate=et,O.spotLightShadows.needsUpdate=et,O.rectAreaLights.needsUpdate=et,O.hemisphereLights.needsUpdate=et}function Yf(O){return O.isMeshLambertMaterial||O.isMeshToonMaterial||O.isMeshPhongMaterial||O.isMeshStandardMaterial||O.isShadowMaterial||O.isShaderMaterial&&O.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(O,et,ht){P.get(O.texture).__webglTexture=et,P.get(O.depthTexture).__webglTexture=ht;const ft=P.get(O);ft.__hasExternalTextures=!0,ft.__hasExternalTextures&&(ft.__autoAllocateDepthBuffer=ht===void 0,ft.__autoAllocateDepthBuffer||R.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ft.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(O,et){const ht=P.get(O);ht.__webglFramebuffer=et,ht.__useDefaultFramebuffer=et===void 0},this.setRenderTarget=function(O,et=0,ht=0){w=O,C=et,A=ht;let ft=!0,ct=null,Ot=!1,kt=!1;if(O){const $t=P.get(O);$t.__useDefaultFramebuffer!==void 0?(U.bindFramebuffer(x.FRAMEBUFFER,null),ft=!1):$t.__webglFramebuffer===void 0?E.setupRenderTarget(O):$t.__hasExternalTextures&&E.rebindTextures(O,P.get(O.texture).__webglTexture,P.get(O.depthTexture).__webglTexture);const ie=O.texture;(ie.isData3DTexture||ie.isDataArrayTexture||ie.isCompressedArrayTexture)&&(kt=!0);const te=P.get(O).__webglFramebuffer;O.isWebGLCubeRenderTarget?(Array.isArray(te[et])?ct=te[et][ht]:ct=te[et],Ot=!0):D.isWebGL2&&O.samples>0&&E.useMultisampledRTT(O)===!1?ct=P.get(O).__webglMultisampledFramebuffer:Array.isArray(te)?ct=te[ht]:ct=te,T.copy(O.viewport),k.copy(O.scissor),B=O.scissorTest}else T.copy(lt).multiplyScalar(Q).floor(),k.copy(dt).multiplyScalar(Q).floor(),B=ut;if(U.bindFramebuffer(x.FRAMEBUFFER,ct)&&D.drawBuffers&&ft&&U.drawBuffers(O,ct),U.viewport(T),U.scissor(k),U.setScissorTest(B),Ot){const $t=P.get(O.texture);x.framebufferTexture2D(x.FRAMEBUFFER,x.COLOR_ATTACHMENT0,x.TEXTURE_CUBE_MAP_POSITIVE_X+et,$t.__webglTexture,ht)}else if(kt){const $t=P.get(O.texture),ie=et||0;x.framebufferTextureLayer(x.FRAMEBUFFER,x.COLOR_ATTACHMENT0,$t.__webglTexture,ht||0,ie)}N=-1},this.readRenderTargetPixels=function(O,et,ht,ft,ct,Ot,kt){if(!(O&&O.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Xt=P.get(O).__webglFramebuffer;if(O.isWebGLCubeRenderTarget&&kt!==void 0&&(Xt=Xt[kt]),Xt){U.bindFramebuffer(x.FRAMEBUFFER,Xt);try{const $t=O.texture,ie=$t.format,te=$t.type;if(ie!==qn&&gt.convert(ie)!==x.getParameter(x.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}const ee=te===Fr&&(R.has("EXT_color_buffer_half_float")||D.isWebGL2&&R.has("EXT_color_buffer_float"));if(te!==Oi&&gt.convert(te)!==x.getParameter(x.IMPLEMENTATION_COLOR_READ_TYPE)&&!(te===Ui&&(D.isWebGL2||R.has("OES_texture_float")||R.has("WEBGL_color_buffer_float")))&&!ee){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}et>=0&&et<=O.width-ft&&ht>=0&&ht<=O.height-ct&&x.readPixels(et,ht,ft,ct,gt.convert(ie),gt.convert(te),Ot)}finally{const $t=w!==null?P.get(w).__webglFramebuffer:null;U.bindFramebuffer(x.FRAMEBUFFER,$t)}}},this.copyFramebufferToTexture=function(O,et,ht=0){const ft=Math.pow(2,-ht),ct=Math.floor(et.image.width*ft),Ot=Math.floor(et.image.height*ft);E.setTexture2D(et,0),x.copyTexSubImage2D(x.TEXTURE_2D,ht,0,0,O.x,O.y,ct,Ot),U.unbindTexture()},this.copyTextureToTexture=function(O,et,ht,ft=0){const ct=et.image.width,Ot=et.image.height,kt=gt.convert(ht.format),Xt=gt.convert(ht.type);E.setTexture2D(ht,0),x.pixelStorei(x.UNPACK_FLIP_Y_WEBGL,ht.flipY),x.pixelStorei(x.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ht.premultiplyAlpha),x.pixelStorei(x.UNPACK_ALIGNMENT,ht.unpackAlignment),et.isDataTexture?x.texSubImage2D(x.TEXTURE_2D,ft,O.x,O.y,ct,Ot,kt,Xt,et.image.data):et.isCompressedTexture?x.compressedTexSubImage2D(x.TEXTURE_2D,ft,O.x,O.y,et.mipmaps[0].width,et.mipmaps[0].height,kt,et.mipmaps[0].data):x.texSubImage2D(x.TEXTURE_2D,ft,O.x,O.y,kt,Xt,et.image),ft===0&&ht.generateMipmaps&&x.generateMipmap(x.TEXTURE_2D),U.unbindTexture()},this.copyTextureToTexture3D=function(O,et,ht,ft,ct=0){if(M.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}const Ot=O.max.x-O.min.x+1,kt=O.max.y-O.min.y+1,Xt=O.max.z-O.min.z+1,$t=gt.convert(ft.format),ie=gt.convert(ft.type);let te;if(ft.isData3DTexture)E.setTexture3D(ft,0),te=x.TEXTURE_3D;else if(ft.isDataArrayTexture||ft.isCompressedArrayTexture)E.setTexture2DArray(ft,0),te=x.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}x.pixelStorei(x.UNPACK_FLIP_Y_WEBGL,ft.flipY),x.pixelStorei(x.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ft.premultiplyAlpha),x.pixelStorei(x.UNPACK_ALIGNMENT,ft.unpackAlignment);const ee=x.getParameter(x.UNPACK_ROW_LENGTH),Pe=x.getParameter(x.UNPACK_IMAGE_HEIGHT),bn=x.getParameter(x.UNPACK_SKIP_PIXELS),Ke=x.getParameter(x.UNPACK_SKIP_ROWS),ai=x.getParameter(x.UNPACK_SKIP_IMAGES),we=ht.isCompressedTexture?ht.mipmaps[ct]:ht.image;x.pixelStorei(x.UNPACK_ROW_LENGTH,we.width),x.pixelStorei(x.UNPACK_IMAGE_HEIGHT,we.height),x.pixelStorei(x.UNPACK_SKIP_PIXELS,O.min.x),x.pixelStorei(x.UNPACK_SKIP_ROWS,O.min.y),x.pixelStorei(x.UNPACK_SKIP_IMAGES,O.min.z),ht.isDataTexture||ht.isData3DTexture?x.texSubImage3D(te,ct,et.x,et.y,et.z,Ot,kt,Xt,$t,ie,we.data):ht.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),x.compressedTexSubImage3D(te,ct,et.x,et.y,et.z,Ot,kt,Xt,$t,we.data)):x.texSubImage3D(te,ct,et.x,et.y,et.z,Ot,kt,Xt,$t,ie,we),x.pixelStorei(x.UNPACK_ROW_LENGTH,ee),x.pixelStorei(x.UNPACK_IMAGE_HEIGHT,Pe),x.pixelStorei(x.UNPACK_SKIP_PIXELS,bn),x.pixelStorei(x.UNPACK_SKIP_ROWS,Ke),x.pixelStorei(x.UNPACK_SKIP_IMAGES,ai),ct===0&&ft.generateMipmaps&&x.generateMipmap(te),U.unbindTexture()},this.initTexture=function(O){O.isCubeTexture?E.setTextureCube(O,0):O.isData3DTexture?E.setTexture3D(O,0):O.isDataArrayTexture||O.isCompressedArrayTexture?E.setTexture2DArray(O,0):E.setTexture2D(O,0),U.unbindTexture()},this.resetState=function(){C=0,A=0,w=null,U.reset(),yt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return gi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=t===Gl?"display-p3":"srgb",e.unpackColorSpace=me.workingColorSpace===ha?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===Ne?fs:Cu}set outputEncoding(t){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=t===fs?Ne:Mi}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}}class j1 extends $u{}j1.prototype.isWebGL1Renderer=!0;class Yl{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Wt(t),this.density=e}clone(){return new Yl(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class da extends Be{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e}}class nr extends ve{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Fs=new fe,Oh=new fe,So=[],Fh=new Ms,$1=new fe,vr=new Pt,_r=new ar;class ni extends Pt{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new nr(new Float32Array(i*16),16),this.instanceColor=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,$1)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ms),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Fs),Fh.copy(t.boundingBox).applyMatrix4(Fs),this.boundingBox.union(Fh)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ar),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Fs),_r.copy(t.boundingSphere).applyMatrix4(Fs),this.boundingSphere.union(_r)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}raycast(t,e){const i=this.matrixWorld,s=this.count;if(vr.geometry=this.geometry,vr.material=this.material,vr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),_r.copy(this.boundingSphere),_r.applyMatrix4(i),t.ray.intersectsSphere(_r)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Fs),Oh.multiplyMatrices(i,Fs),vr.matrixWorld=Oh,vr.raycast(t,So);for(let o=0,a=So.length;o<a;o++){const l=So[o];l.instanceId=r,l.object=this,e.push(l)}So.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new nr(new Float32Array(this.instanceMatrix.count*3),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}}class Ju extends cr{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Wt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const kh=new W,Bh=new W,Hh=new fe,il=new Vl,bo=new ar;let J1=class extends Be{constructor(t=new Ae,e=new Ju){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)kh.fromBufferAttribute(e,s-1),Bh.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=kh.distanceTo(Bh);t.setAttribute("lineDistance",new se(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),bo.copy(i.boundingSphere),bo.applyMatrix4(s),bo.radius+=r,t.ray.intersectsSphere(bo)===!1)return;Hh.copy(s).invert(),il.copy(t.ray).applyMatrix4(Hh);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=new W,h=new W,u=new W,f=new W,d=this.isLineSegments?2:1,g=i.index,p=i.attributes.position;if(g!==null){const m=Math.max(0,o.start),_=Math.min(g.count,o.start+o.count);for(let M=m,y=_-1;M<y;M+=d){const C=g.getX(M),A=g.getX(M+1);if(c.fromBufferAttribute(p,C),h.fromBufferAttribute(p,A),il.distanceSqToSegment(c,h,f,u)>l)continue;f.applyMatrix4(this.matrixWorld);const N=t.ray.origin.distanceTo(f);N<t.near||N>t.far||e.push({distance:N,point:u.clone().applyMatrix4(this.matrixWorld),index:M,face:null,faceIndex:null,object:this})}}else{const m=Math.max(0,o.start),_=Math.min(p.count,o.start+o.count);for(let M=m,y=_-1;M<y;M+=d){if(c.fromBufferAttribute(p,M),h.fromBufferAttribute(p,M+1),il.distanceSqToSegment(c,h,f,u)>l)continue;f.applyMatrix4(this.matrixWorld);const A=t.ray.origin.distanceTo(f);A<t.near||A>t.far||e.push({distance:A,point:u.clone().applyMatrix4(this.matrixWorld),index:M,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};const Gh=new W,Vh=new W;class Qu extends J1{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)Gh.fromBufferAttribute(e,s),Vh.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Gh.distanceTo(Vh);t.setAttribute("lineDistance",new se(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Zl extends xn{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class oi{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const i=this.getLengths();let s=0;const r=i.length;let o;e?o=e:o=t*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);const h=i[s],f=i[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new Nt:new W);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){const i=new W,s=[],r=[],o=[],a=new W,l=new fe;for(let d=0;d<=t;d++){const g=d/t;s[d]=this.getTangentAt(g,new W)}r[0]=new W,o[0]=new W;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),f<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(Je(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Je(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Kl extends oi{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e){const i=e||new Nt,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Q1 extends Kl{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function jl(){let n=0,t=0,e=0,i=0;function s(r,o,a,l){n=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){const o=r*r,a=o*r;return n+t*r+e*o+i*a}}}const wo=new W,sl=new jl,rl=new jl,ol=new jl;class tf extends oi{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new W){const i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(wo.subVectors(s[0],s[1]).add(s[0]),c=wo);const u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(wo.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=wo),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(u),d),v=Math.pow(u.distanceToSquared(f),d),p=Math.pow(f.distanceToSquared(h),d);v<1e-4&&(v=1),g<1e-4&&(g=v),p<1e-4&&(p=v),sl.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,g,v,p),rl.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,g,v,p),ol.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,g,v,p)}else this.curveType==="catmullrom"&&(sl.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),rl.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),ol.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return i.set(sl.calc(l),rl.calc(l),ol.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new W().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Wh(n,t,e,i,s){const r=(i-t)*.5,o=(s-e)*.5,a=n*n,l=n*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*n+e}function tx(n,t){const e=1-n;return e*e*t}function ex(n,t){return 2*(1-n)*n*t}function nx(n,t){return n*n*t}function Dr(n,t,e,i){return tx(n,t)+ex(n,e)+nx(n,i)}function ix(n,t){const e=1-n;return e*e*e*t}function sx(n,t){const e=1-n;return 3*e*e*n*t}function rx(n,t){return 3*(1-n)*n*n*t}function ox(n,t){return n*n*n*t}function Ir(n,t,e,i,s){return ix(n,t)+sx(n,e)+rx(n,i)+ox(n,s)}class ef extends oi{constructor(t=new Nt,e=new Nt,i=new Nt,s=new Nt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new Nt){const i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Ir(t,s.x,r.x,o.x,a.x),Ir(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class ax extends oi{constructor(t=new W,e=new W,i=new W,s=new W){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new W){const i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Ir(t,s.x,r.x,o.x,a.x),Ir(t,s.y,r.y,o.y,a.y),Ir(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class nf extends oi{constructor(t=new Nt,e=new Nt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Nt){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Nt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class lx extends oi{constructor(t=new W,e=new W){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new W){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new W){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class sf extends oi{constructor(t=new Nt,e=new Nt,i=new Nt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new Nt){const i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Dr(t,s.x,r.x,o.x),Dr(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class cx extends oi{constructor(t=new W,e=new W,i=new W){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new W){const i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Dr(t,s.x,r.x,o.x),Dr(t,s.y,r.y,o.y),Dr(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class rf extends oi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Nt){const i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set(Wh(a,l.x,c.x,h.x,u.x),Wh(a,l.y,c.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new Nt().fromArray(s))}return this}}var Xh=Object.freeze({__proto__:null,ArcCurve:Q1,CatmullRomCurve3:tf,CubicBezierCurve:ef,CubicBezierCurve3:ax,EllipseCurve:Kl,LineCurve:nf,LineCurve3:lx,QuadraticBezierCurve:sf,QuadraticBezierCurve3:cx,SplineCurve:rf});class hx extends oi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Xh[i](e,t))}return this}getPoint(t,e){const i=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=i){const o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let i;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){const h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(new Xh[s.type]().fromJSON(s))}return this}}class Al extends hx{constructor(t){super(),this.type="Path",this.currentPoint=new Nt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const i=new nf(this.currentPoint.clone(),new Nt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){const r=new sf(this.currentPoint.clone(),new Nt(t,e),new Nt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){const a=new ef(this.currentPoint.clone(),new Nt(t,e),new Nt(i,s),new Nt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),i=new rf(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,r,o,a,l),this}absellipse(t,e,i,s,r,o,a,l){const c=new Kl(t,e,i,s,r,o,a,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Yr extends Ae{constructor(t=[new Nt(0,-.5),new Nt(.5,0),new Nt(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=Je(s,0,Math.PI*2);const r=[],o=[],a=[],l=[],c=[],h=1/e,u=new W,f=new Nt,d=new W,g=new W,v=new W;let p=0,m=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:p=t[_+1].x-t[_].x,m=t[_+1].y-t[_].y,d.x=m*1,d.y=-p,d.z=m*0,v.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:l.push(v.x,v.y,v.z);break;default:p=t[_+1].x-t[_].x,m=t[_+1].y-t[_].y,d.x=m*1,d.y=-p,d.z=m*0,g.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),l.push(d.x,d.y,d.z),v.copy(g)}for(let _=0;_<=e;_++){const M=i+_*h*s,y=Math.sin(M),C=Math.cos(M);for(let A=0;A<=t.length-1;A++){u.x=t[A].x*y,u.y=t[A].y,u.z=t[A].x*C,o.push(u.x,u.y,u.z),f.x=_/e,f.y=A/(t.length-1),a.push(f.x,f.y);const w=l[3*A+0]*y,N=l[3*A+1],S=l[3*A+0]*C;c.push(w,N,S)}}for(let _=0;_<e;_++)for(let M=0;M<t.length-1;M++){const y=M+_*t.length,C=y,A=y+t.length,w=y+t.length+1,N=y+1;r.push(C,A,N),r.push(w,N,A)}this.setIndex(r),this.setAttribute("position",new se(o,3)),this.setAttribute("uv",new se(a,2)),this.setAttribute("normal",new se(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Yr(t.points,t.segments,t.phiStart,t.phiLength)}}class Un extends Yr{constructor(t=1,e=1,i=4,s=8){const r=new Al;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(i),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:i,radialSegments:s}}static fromJSON(t){return new Un(t.radius,t.length,t.capSegments,t.radialSegments)}}class pa extends Ae{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);const r=[],o=[],a=[],l=[],c=new W,h=new Nt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){const d=i+u/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new se(o,3)),this.setAttribute("normal",new se(a,3)),this.setAttribute("uv",new se(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new pa(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Tn extends Ae{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],f=[],d=[];let g=0;const v=[],p=i/2;let m=0;_(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new se(u,3)),this.setAttribute("normal",new se(f,3)),this.setAttribute("uv",new se(d,2));function _(){const y=new W,C=new W;let A=0;const w=(e-t)/i;for(let N=0;N<=r;N++){const S=[],T=N/r,k=T*(e-t)+t;for(let B=0;B<=s;B++){const Y=B/s,I=Y*l+a,V=Math.sin(I),Z=Math.cos(I);C.x=k*V,C.y=-T*i+p,C.z=k*Z,u.push(C.x,C.y,C.z),y.set(V,w,Z).normalize(),f.push(y.x,y.y,y.z),d.push(Y,1-T),S.push(g++)}v.push(S)}for(let N=0;N<s;N++)for(let S=0;S<r;S++){const T=v[S][N],k=v[S+1][N],B=v[S+1][N+1],Y=v[S][N+1];h.push(T,k,Y),h.push(k,B,Y),A+=6}c.addGroup(m,A,0),m+=A}function M(y){const C=g,A=new Nt,w=new W;let N=0;const S=y===!0?t:e,T=y===!0?1:-1;for(let B=1;B<=s;B++)u.push(0,p*T,0),f.push(0,T,0),d.push(.5,.5),g++;const k=g;for(let B=0;B<=s;B++){const I=B/s*l+a,V=Math.cos(I),Z=Math.sin(I);w.x=S*Z,w.y=p*T,w.z=S*V,u.push(w.x,w.y,w.z),f.push(0,T,0),A.x=V*.5+.5,A.y=Z*.5*T+.5,d.push(A.x,A.y),g++}for(let B=0;B<s;B++){const Y=C+B,I=k+B;y===!0?h.push(I,I+1,Y):h.push(I+1,I,Y),N+=3}c.addGroup(m,N,y===!0?1:2),m+=N}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Tn(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class of extends Al{constructor(t){super(t),this.uuid=or(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const s=t.holes[e];this.holes.push(new Al().fromJSON(s))}return this}}const ux={triangulate:function(n,t,e=2){const i=t&&t.length,s=i?t[0]*e:n.length;let r=af(n,0,s,e,!0);const o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,u,f,d;if(i&&(r=gx(n,t,r,e)),n.length>80*e){a=c=n[0],l=h=n[1];for(let g=e;g<s;g+=e)u=n[g],f=n[g+1],u<a&&(a=u),f<l&&(l=f),u>c&&(c=u),f>h&&(h=f);d=Math.max(c-a,h-l),d=d!==0?32767/d:0}return Br(r,o,e,a,l,d,0),o}};function af(n,t,e,i,s){let r,o;if(s===Ax(n,t,e,i)>0)for(r=t;r<e;r+=i)o=qh(r,n[r],n[r+1],o);else for(r=e-i;r>=t;r-=i)o=qh(r,n[r],n[r+1],o);return o&&ma(o,o.next)&&(Gr(o),o=o.next),o}function gs(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(ma(e,e.next)||Te(e.prev,e,e.next)===0)){if(Gr(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Br(n,t,e,i,s,r,o){if(!n)return;!o&&r&&yx(n,i,s,r);let a=n,l,c;for(;n.prev!==n.next;){if(l=n.prev,c=n.next,r?dx(n,i,s,r):fx(n)){t.push(l.i/e|0),t.push(n.i/e|0),t.push(c.i/e|0),Gr(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=px(gs(n),t,e),Br(n,t,e,i,s,r,2)):o===2&&mx(n,t,e,i,s,r):Br(gs(n),t,e,i,s,r,1);break}}}function fx(n){const t=n.prev,e=n,i=n.next;if(Te(t,e,i)>=0)return!1;const s=t.x,r=e.x,o=i.x,a=t.y,l=e.y,c=i.y,h=s<r?s<o?s:o:r<o?r:o,u=a<l?a<c?a:c:l<c?l:c,f=s>r?s>o?s:o:r>o?r:o,d=a>l?a>c?a:c:l>c?l:c;let g=i.next;for(;g!==t;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=d&&Vs(s,a,r,l,o,c,g.x,g.y)&&Te(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function dx(n,t,e,i){const s=n.prev,r=n,o=n.next;if(Te(s,r,o)>=0)return!1;const a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,f=o.y,d=a<l?a<c?a:c:l<c?l:c,g=h<u?h<f?h:f:u<f?u:f,v=a>l?a>c?a:c:l>c?l:c,p=h>u?h>f?h:f:u>f?u:f,m=Rl(d,g,t,e,i),_=Rl(v,p,t,e,i);let M=n.prevZ,y=n.nextZ;for(;M&&M.z>=m&&y&&y.z<=_;){if(M.x>=d&&M.x<=v&&M.y>=g&&M.y<=p&&M!==s&&M!==o&&Vs(a,h,l,u,c,f,M.x,M.y)&&Te(M.prev,M,M.next)>=0||(M=M.prevZ,y.x>=d&&y.x<=v&&y.y>=g&&y.y<=p&&y!==s&&y!==o&&Vs(a,h,l,u,c,f,y.x,y.y)&&Te(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;M&&M.z>=m;){if(M.x>=d&&M.x<=v&&M.y>=g&&M.y<=p&&M!==s&&M!==o&&Vs(a,h,l,u,c,f,M.x,M.y)&&Te(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;y&&y.z<=_;){if(y.x>=d&&y.x<=v&&y.y>=g&&y.y<=p&&y!==s&&y!==o&&Vs(a,h,l,u,c,f,y.x,y.y)&&Te(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function px(n,t,e){let i=n;do{const s=i.prev,r=i.next.next;!ma(s,r)&&lf(s,i,i.next,r)&&Hr(s,r)&&Hr(r,s)&&(t.push(s.i/e|0),t.push(i.i/e|0),t.push(r.i/e|0),Gr(i),Gr(i.next),i=n=r),i=i.next}while(i!==n);return gs(i)}function mx(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&wx(o,a)){let l=cf(o,a);o=gs(o,o.next),l=gs(l,l.next),Br(o,t,e,i,s,r,0),Br(l,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function gx(n,t,e,i){const s=[];let r,o,a,l,c;for(r=0,o=t.length;r<o;r++)a=t[r]*i,l=r<o-1?t[r+1]*i:n.length,c=af(n,a,l,i,!1),c===c.next&&(c.steiner=!0),s.push(bx(c));for(s.sort(xx),r=0;r<s.length;r++)e=vx(s[r],e);return e}function xx(n,t){return n.x-t.x}function vx(n,t){const e=_x(n,t);if(!e)return t;const i=cf(e,n);return gs(i,i.next),gs(e,e.next)}function _x(n,t){let e=t,i=-1/0,s;const r=n.x,o=n.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){const f=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=r&&f>i&&(i=f,s=e.x<e.next.x?e:e.next,f===r))return s}e=e.next}while(e!==t);if(!s)return null;const a=s,l=s.x,c=s.y;let h=1/0,u;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&Vs(o<c?r:i,o,l,c,o<c?i:r,o,e.x,e.y)&&(u=Math.abs(o-e.y)/(r-e.x),Hr(e,n)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&Mx(s,e)))&&(s=e,h=u)),e=e.next;while(e!==a);return s}function Mx(n,t){return Te(n.prev,n,t.prev)<0&&Te(t.next,n,n.next)<0}function yx(n,t,e,i){let s=n;do s.z===0&&(s.z=Rl(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Sx(s)}function Sx(n){let t,e,i,s,r,o,a,l,c=1;do{for(e=n,n=null,r=null,o=0;e;){for(o++,i=e,a=0,t=0;t<c&&(a++,i=i.nextZ,!!i);t++);for(l=c;a>0||l>0&&i;)a!==0&&(l===0||!i||e.z<=i.z)?(s=e,e=e.nextZ,a--):(s=i,i=i.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;e=i}r.nextZ=null,c*=2}while(o>1);return n}function Rl(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function bx(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Vs(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function wx(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!Ex(n,t)&&(Hr(n,t)&&Hr(t,n)&&Tx(n,t)&&(Te(n.prev,n,t.prev)||Te(n,t.prev,t))||ma(n,t)&&Te(n.prev,n,n.next)>0&&Te(t.prev,t,t.next)>0)}function Te(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function ma(n,t){return n.x===t.x&&n.y===t.y}function lf(n,t,e,i){const s=To(Te(n,t,e)),r=To(Te(n,t,i)),o=To(Te(e,i,n)),a=To(Te(e,i,t));return!!(s!==r&&o!==a||s===0&&Eo(n,e,t)||r===0&&Eo(n,i,t)||o===0&&Eo(e,n,i)||a===0&&Eo(e,t,i))}function Eo(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function To(n){return n>0?1:n<0?-1:0}function Ex(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&lf(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Hr(n,t){return Te(n.prev,n,n.next)<0?Te(n,t,n.next)>=0&&Te(n,n.prev,t)>=0:Te(n,t,n.prev)<0||Te(n,n.next,t)<0}function Tx(n,t){let e=n,i=!1;const s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function cf(n,t){const e=new Cl(n.i,n.x,n.y),i=new Cl(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function qh(n,t,e,i){const s=new Cl(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Gr(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Cl(n,t,e){this.i=n,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Ax(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}class Ks{static area(t){const e=t.length;let i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return Ks.area(t)<0}static triangulateShape(t,e){const i=[],s=[],r=[];Yh(t),Zh(i,t);let o=t.length;e.forEach(Yh);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Zh(i,e[l]);const a=ux.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}}function Yh(n){const t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Zh(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}class $l extends Ae{constructor(t=new of([new Nt(0,.5),new Nt(-.5,-.5),new Nt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const i=[],s=[],r=[],o=[];let a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(i),this.setAttribute("position",new se(s,3)),this.setAttribute("normal",new se(r,3)),this.setAttribute("uv",new se(o,2));function c(h){const u=s.length/3,f=h.extractPoints(e);let d=f.shape;const g=f.holes;Ks.isClockWise(d)===!1&&(d=d.reverse());for(let p=0,m=g.length;p<m;p++){const _=g[p];Ks.isClockWise(_)===!0&&(g[p]=_.reverse())}const v=Ks.triangulateShape(d,g);for(let p=0,m=g.length;p<m;p++){const _=g[p];d=d.concat(_)}for(let p=0,m=d.length;p<m;p++){const _=d[p];s.push(_.x,_.y,0),r.push(0,0,1),o.push(_.x,_.y)}for(let p=0,m=v.length;p<m;p++){const _=v[p],M=_[0]+u,y=_[1]+u,C=_[2]+u;i.push(M,y,C),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return Rx(e,t)}static fromJSON(t,e){const i=[];for(let s=0,r=t.shapes.length;s<r;s++){const o=e[t.shapes[s]];i.push(o)}return new $l(i,t.curveSegments)}}function Rx(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){const s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}class Fi extends Ae{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let c=0;const h=[],u=new W,f=new W,d=[],g=[],v=[],p=[];for(let m=0;m<=i;m++){const _=[],M=m/i;let y=0;m===0&&o===0?y=.5/e:m===i&&l===Math.PI&&(y=-.5/e);for(let C=0;C<=e;C++){const A=C/e;u.x=-t*Math.cos(s+A*r)*Math.sin(o+M*a),u.y=t*Math.cos(o+M*a),u.z=t*Math.sin(s+A*r)*Math.sin(o+M*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),p.push(A+y,1-M),_.push(c++)}h.push(_)}for(let m=0;m<i;m++)for(let _=0;_<e;_++){const M=h[m][_+1],y=h[m][_],C=h[m+1][_],A=h[m+1][_+1];(m!==0||o>0)&&d.push(M,y,A),(m!==i-1||l<Math.PI)&&d.push(y,C,A)}this.setIndex(d),this.setAttribute("position",new se(g,3)),this.setAttribute("normal",new se(v,3)),this.setAttribute("uv",new se(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Fi(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Ur extends Ae{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);const o=[],a=[],l=[],c=[],h=new W,u=new W,f=new W;for(let d=0;d<=i;d++)for(let g=0;g<=s;g++){const v=g/s*r,p=d/i*Math.PI*2;u.x=(t+e*Math.cos(p))*Math.cos(v),u.y=(t+e*Math.cos(p))*Math.sin(v),u.z=e*Math.sin(p),a.push(u.x,u.y,u.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(g/s),c.push(d/i)}for(let d=1;d<=i;d++)for(let g=1;g<=s;g++){const v=(s+1)*d+g-1,p=(s+1)*(d-1)+g-1,m=(s+1)*(d-1)+g,_=(s+1)*d+g;o.push(v,p,_),o.push(p,m,_)}this.setIndex(o),this.setAttribute("position",new se(a,3)),this.setAttribute("normal",new se(l,3)),this.setAttribute("uv",new se(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ur(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class ds extends cr{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Wt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Wt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Pu,this.normalScale=new Nt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class hf extends ds{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Nt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Je(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Wt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Wt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Wt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}const Kh={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(this.files[n]=t)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};class Cx{constructor(t,e,i){const s=this;let r=!1,o=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){const u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){const d=c[u],g=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null}}}const Lx=new Cx;class Jl{constructor(t){this.manager=t!==void 0?t:Lx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}Jl.DEFAULT_MATERIAL_NAME="__DEFAULT";class Px extends Jl{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,o=Kh.get(t);if(o!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o;const a=kr("img");function l(){h(),Kh.add(t,this),e&&e(this),r.manager.itemEnd(t)}function c(u){h(),s&&s(u),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(t),a.src=t,a}}class Dx extends Jl{constructor(t){super(t)}load(t,e,i,s){const r=new xn,o=new Px(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},i,s),r}}class Ql extends Be{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Wt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),e}}class Ix extends Ql{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Be.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Wt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const al=new fe,jh=new W,$h=new W;class uf{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Nt(512,512),this.map=null,this.mapPass=null,this.matrix=new fe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Xl,this._frameExtents=new Nt(1,1),this._viewportCount=1,this._viewports=[new qe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;jh.setFromMatrixPosition(t.matrixWorld),e.position.copy(jh),$h.setFromMatrixPosition(t.target.matrixWorld),e.lookAt($h),e.updateMatrixWorld(),al.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(al),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(al)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Ux extends uf{constructor(){super(new Mn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){const e=this.camera,i=$o*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(i!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=i,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class Nx extends Ql{constructor(t,e,i=0,s=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Be.DEFAULT_UP),this.updateMatrix(),this.target=new Be,this.distance=i,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Ux}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class zx extends uf{constructor(){super(new ua(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Ox extends Ql{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Be.DEFAULT_UP),this.updateMatrix(),this.target=new Be,this.shadow=new zx}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Fx{constructor(t,e,i=0,s=1/0){this.ray=new Vl(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Wl,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}intersectObject(t,e=!0,i=[]){return Ll(t,this,i,e),i.sort(Jh),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Ll(t[s],this,i,e);return i.sort(Jh),i}}function Jh(n,t){return n.distance-t.distance}function Ll(n,t,e,i){if(n.layers.test(t.layers)&&n.raycast(t,e),i===!0){const s=n.children;for(let r=0,o=s.length;r<o;r++)Ll(s[r],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Bl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Bl);const Kt=(n,t,e)=>n<t?t:n>e?e:n,Vt=(n,t,e)=>n+(t-n)*e,si=(n,t,e)=>(e=Kt((e-n)/(t-n),0,1),e*e*(3-2*e)),Vr=2.23694,kx=3.28084;function ur(n){return()=>{n|=0,n=n+1831565813|0;let t=Math.imul(n^n>>>15,1|n);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function Jt(n,t){const e=Math.max(Math.max(-470-n,n-470),Math.max(-370-t,t-520),0),i=si(0,260,e);if(!i)return 0;const s=si(-560,-660,t);return .74*i*(4.6*Math.sin(n*.0088+.4)*Math.cos(t*.0062)+2.5*Math.sin(n*.0171+t*.0094+1)*(1-s*.6)+1.5*Math.sin(t*.013+n*.004))*(1-.35*s)}const Bx={main:{lw:3.5,n:2,hw:7.4,walk:1,lim:30,c:"dy"},st:{lw:3.5,n:1,hw:3.9,walk:1,lim:25,c:"dy"},stp:{lw:3.5,n:1,hw:6.1,walk:1,lim:25,c:"dy",park:1},res:{lw:3.6,n:1,hw:4.2,walk:1,lim:25,c:"no"},cty:{lw:3.65,n:1,hw:4.7,lim:55,c:"ds",edge:1},dep:{lw:3.65,n:1,hw:4.7,lim:35,c:"dy",edge:1},riv:{lw:3.65,n:1,hw:4.5,lim:40,c:"dy",edge:1},ramp:{lw:4.4,n:1,hw:3.9,one:1,lim:45,c:"no",edge:1},hwy:{lw:3.66,n:3,hw:8.3,one:1,lim:65,c:"no",edge:1},drv:{lw:3.4,n:1,hw:3.6,walk:0,lim:15,c:"no"}},Mr={N1:[-280,-140],N2:[-140,-140,"all"],N3:[0,-140,"light"],N4:[140,-140,"all"],N5:[280,-140],M1:[-280,0,"side","NS"],M2:[-140,0,"light"],M3:[0,0,"light"],M4:[140,0,"light"],M5:[280,0,"side","NS"],E1:[-280,140],E2:[-140,140,"all"],E3:[0,140,"side","N"],E4:[140,140,"all"],E5:[280,140],R2:[-140,290,"side","E"],R4:[140,290,"side","W"],J:[0,-330,"side","W"],W:[1.83,-600,"join"],D:[340,140,"open"],X:[2260,-560,"side","N"],S1:[3100,-540,"sink"],HS:[-1500,-760,"sink"],HA:[880,-760,"join"],HB:[1900,-760,"join"],HE:[3500,-760,"sink"]},Le={};for(const n in Mr)Le[n]={id:n,x:Mr[n][0],z:Mr[n][1],ctl:Mr[n][2]||"none",sides:Mr[n][3]||"",legs:[]};const _e=[],He=(n,t,e,i,s=[],r={})=>{const o={id:_e.length,a:Le[n],b:Le[t],k:e,name:i,...Bx[e],...r,ctrl:[[Le[n].x,Le[n].z],...s,[Le[t].x,Le[t].z]]};return _e.push(o),o},ti=["1","2","3","4","5"],Qh=["School St","Center Ave","Depot Ave","Orchard Ave","Mill St"];for(let n=0;n<4;n++)He("N"+ti[n],"N"+ti[n+1],"st","North St"),He("M"+ti[n],"M"+ti[n+1],"main","Main St"),He("E"+ti[n],"E"+ti[n+1],"stp","Elm St");for(let n=0;n<5;n++)He("N"+ti[n],"M"+ti[n],(n==2,"st"),Qh[n]),He("M"+ti[n],"E"+ti[n],"st",Qh[n],[],n==0?{lim:20,school:1}:{});He("E2","R2","res","Center Ave");He("E4","R4","res","Orchard Ave");He("R2","R4","res","Oak Dr");He("R2","R4","res","Willow Loop",[[-140,350],[-128,398],[-92,438],[-40,452],[40,452],[92,438],[128,398],[140,350]]);He("N3","J","dep","Depot Ave");He("J","W","dep","Depot Ave",[[0,-420],[.6,-520]]);He("M1","J","riv","River Rd",[[-360,0],[-480,0],[-600,-14],[-680,-70],[-706,-160],[-676,-250],[-590,-312],[-480,-330],[-300,-330],[-120,-330]]);He("E5","D","drv","School lot");He("M5","X","cty","County Rd 12",[[360,0],[520,0],[680,14],[860,44],[1040,14],[1240,-62],[1480,-40],[1740,42],[1990,30],[2160,-56],[2245,-180],[2260,-320],[2260,-440]]);He("X","S1","cty","County Rd 12",[[2360,-560],[2600,-540],[2850,-540]]);He("W","HA","ramp","I-48 East ramp",[[1.83,-642],[18,-692],[70,-728],[160,-744],[290,-751],[400,-752.7],[600,-752.7],[790,-752.7]]);He("HB","X","ramp","Exit 9",[[1990,-752.6],[2080,-749],[2165,-728],[2226,-690],[2255,-640],[2258.2,-600]]);He("HS","HA","hwy","I-48 East",[[-300,-760]]);He("HA","HB","hwy","I-48 East",[[1400,-760]]);He("HB","HE","hwy","I-48 East",[[2700,-760]]);{const n=_e.find(e=>e.name=="I-48 East ramp"),t=_e.find(e=>e.name=="Exit 9");n.ctrl[n.ctrl.length-1]=[880,-756.34],t.ctrl[0]=[1900,-756.34],t.ctrl[t.ctrl.length-1]=[2258.2,-560]}function Hx(n,t){if(n.length<3){const[l,c]=n,h=Math.hypot(c[0]-l[0],c[1]-l[1]),u=Math.max(2,Math.round(h/t)),f=[];for(let d=0;d<=u;d++)f.push([Vt(l[0],c[0],d/u),Vt(l[1],c[1],d/u)]);return f}const e=[];for(let l=0;l<n.length-1;l++){const c=n[l],h=n[l+1],u=l?n[l-1]:[2*c[0]-h[0],2*c[1]-h[1]],f=l<n.length-2?n[l+2]:[2*h[0]-c[0],2*h[1]-c[1]],d=(M,y)=>Math.max(.001,Math.sqrt(Math.hypot(M[0]-y[0],M[1]-y[1]))),g=0,v=d(u,c),p=v+d(c,h),m=p+d(h,f),_=24;for(let M=0;M<(l==n.length-2?_+1:_);M++){const y=Vt(v,p,M/_),C=(k,B,Y,I)=>[((I-y)*k[0]+(y-Y)*B[0])/(I-Y),((I-y)*k[1]+(y-Y)*B[1])/(I-Y)],A=C(u,c,g,v),w=C(c,h,v,p),N=C(h,f,p,m),S=C(A,w,g,p),T=C(w,N,v,m);e.push(C(S,T,v,p))}}const i=[0];for(let l=1;l<e.length;l++)i.push(i[l-1]+Math.hypot(e[l][0]-e[l-1][0],e[l][1]-e[l-1][1]));const s=i[i.length-1],r=Math.max(2,Math.round(s/t)),o=[];let a=0;for(let l=0;l<=r;l++){const c=s*l/r;for(;a<e.length-2&&i[a+1]<c;)a++;const h=(c-i[a])/Math.max(1e-6,i[a+1]-i[a]);o.push([Vt(e[a][0],e[a+1][0],h),Vt(e[a][1],e[a+1][1],h)])}return o}class Zr{constructor(t){const e=t.length;this.n=e,this.x=new Float32Array(e),this.z=new Float32Array(e),this.s=new Float32Array(e),this.dx=new Float32Array(e),this.dz=new Float32Array(e);for(let i=0;i<e;i++)this.x[i]=t[i][0],this.z[i]=t[i][1],i&&(this.s[i]=this.s[i-1]+Math.hypot(t[i][0]-t[i-1][0],t[i][1]-t[i-1][1]));for(let i=0;i<e;i++){const s=Math.max(0,i-1),r=Math.min(e-1,i+1),o=t[r][0]-t[s][0],a=t[r][1]-t[s][1],l=Math.hypot(o,a)||1;this.dx[i]=o/l,this.dz[i]=a/l}this.len=this.s[e-1]}at(t,e={}){t=Kt(t,0,this.len);let i=Kt(Math.floor(t/this.len*(this.n-1)),0,this.n-2);for(;i>0&&this.s[i]>t;)i--;for(;i<this.n-2&&this.s[i+1]<t;)i++;const s=(t-this.s[i])/Math.max(1e-6,this.s[i+1]-this.s[i]);e.x=Vt(this.x[i],this.x[i+1],s),e.z=Vt(this.z[i],this.z[i+1],s);let r=Vt(this.dx[i],this.dx[i+1],s),o=Vt(this.dz[i],this.dz[i+1],s),a=Math.hypot(r,o)||1;return e.dx=r/a,e.dz=o/a,e}bend(t){const e=this.at(t-4),i=e.dx,s=e.dz,r=this.at(t+4);return(i*r.dz-s*r.dx)/8}}const Gx=_e;for(const n of Gx){n.line=new Zr(Hx(n.ctrl,(n.ctrl.length<3,4))),n.len=n.line.len,n.trimA=n.trimB=n.stopA=n.stopB=0;const t=n.line;n.a.legs.push({e:n,end:0,dx:t.dx[0],dz:t.dz[0]}),n.b.legs.push({e:n,end:1,dx:-t.dx[t.n-1],dz:-t.dz[t.n-1]})}const ff=5.6;for(const n in Le){const t=Le[n];if(!["join","open","sink"].includes(t.ctl)){t.box=1;for(const e of t.legs){let i=0;for(const a of t.legs)a!==e&&Math.abs(e.dx*a.dx+e.dz*a.dz)<.8&&(i=Math.max(i,a.e.hw));i||(i=e.e.hw);const s=i+ff,r=i+4.7;e.end?(e.e.trimB=s,e.e.stopB=r):(e.e.trimA=s,e.e.stopA=r),e.trim=s,e.stop=r;const o=e.dz<-.7?"N":e.dz>.7?"S":e.dx>0?"E":"W";e.side=o,e.stops=t.ctl=="all"||t.ctl=="light"||t.ctl=="side"&&t.sides.includes(o)}}}for(const n of Object.values(Le))n.r=Math.max(0,...n.legs.map(t=>t.trim||0));const Bn=[];for(const n of _e)for(const t of n.one?[1]:[1,-1])Bn.push({id:Bn.length,e:n,d:t,from:t>0?n.a:n.b,to:t>0?n.b:n.a,n:n.n,lim:n.lim/Vr,lanes:[],next:[]});const Vx=(n,t)=>n.one?(t-(n.n-1)/2)*n.lw:(t+.5)*n.lw;for(const n of Bn){const t=n.e,e=t.line,i=n.d>0?t.trimA||0:t.trimB||0,s=n.d>0?t.stopB||0:t.stopA||0;n.s0=i,n.s1=s;for(let a=0;a<t.n;a++){const l=Vx(t,a),c=[],h=i,u=t.len-s,f=Math.max(2,Math.round((u-h)/3));for(let d=0;d<=f;d++){const g=Vt(h,u,d/f),v=e.at(n.d>0?g:t.len-g);c.push([v.x-v.dz*l*n.d,v.z+v.dx*l*n.d])}n.lanes.push(new Zr(c))}n.out={dx:0,dz:0};const r=e.at(n.d>0?i:t.len-i);n.in={dx:r.dx*n.d,dz:r.dz*n.d};const o=e.at(n.d>0?t.len-s:s);n.out={dx:o.dx*n.d,dz:o.dz*n.d}}for(const n of Bn)for(const t of Bn)if(t.from===n.to&&t.e!==n.e){const e=n.out.dx*t.in.dz-n.out.dz*t.in.dx,s=n.out.dx*t.in.dx+n.out.dz*t.in.dz>.75?0:e>0?1:-1,r=[];for(let o=0;o<n.n;o++){let a;if(n.to.ctl=="join"?t.e.k=="ramp"?a=o==n.n-1?0:-1:a=n.e.k=="ramp"?t.n-1:Math.min(o,t.n-1):a=s>0?o==n.n-1?t.n-1:-1:s<0?o==0?0:-1:Math.min(o,t.n-1),a<0)continue;const l=n.lanes[o],c=t.lanes[a],h=l.at(l.len),u=h.x,f=h.z,d=c.at(0),g=Math.hypot(d.x-u,d.z-f);if(g<.6){r.push({i:o,j:a,p:null});continue}const v=g*(s?.55:.35),p=[],m=Math.max(4,Math.round(g/1.2));for(let _=0;_<=m;_++){const M=_/m,y=1-M,C=u+n.out.dx*v,A=f+n.out.dz*v,w=d.x-t.in.dx*v,N=d.z-t.in.dz*v;p.push([y*y*y*u+3*y*y*M*C+3*y*M*M*w+M*M*M*d.x,y*y*y*f+3*y*y*M*A+3*y*M*M*N+M*M*M*d.z])}r.push({i:o,j:a,p:new Zr(p)})}r.length&&n.next.push({to:t,t:s,L:r})}function tu(n,t,e=()=>1){const i=new Map([[n,0]]),s=new Map,r=[n];for(;r.length;){r.sort((c,h)=>i.get(c)-i.get(h));const l=r.shift();if(l===t&&s.size)break;for(const c of l.next){const h=i.get(l)+c.to.e.len/c.to.lim*e(c.to)+(c.t<0?9:c.t>0?4:1);(!i.has(c.to)||h<i.get(c.to))&&(i.set(c.to,h),s.set(c.to,l),r.push(c.to))}}const o=[t];let a=t;for(;a!==n;){if(a=s.get(a),!a)return null;o.unshift(a)}return o}const xi=24,Jo=new Map,tc=(n,t)=>(n+500)*4096+(t+500);for(const n of _e){const t=n.line;for(let e=0;e<t.n-1;e++){const i=Math.min(t.x[e],t.x[e+1])-14,s=Math.max(t.x[e],t.x[e+1])+14,r=Math.min(t.z[e],t.z[e+1])-14,o=Math.max(t.z[e],t.z[e+1])+14;for(let a=Math.floor(i/xi);a<=Math.floor(s/xi);a++)for(let l=Math.floor(r/xi);l<=Math.floor(o/xi);l++){const c=tc(a,l);(Jo.get(c)||Jo.set(c,[]).get(c)).push([n,e])}}}function ec(n,t,e=14){const i=Jo.get(tc(Math.floor(n/xi),Math.floor(t/xi)));if(!i)return[];const s=new Map;for(const[r,o]of i){const a=r.line,l=a.x[o],c=a.z[o],h=a.x[o+1]-l,u=a.z[o+1]-c,f=h*h+u*u,d=Kt(((n-l)*h+(t-c)*u)/f,0,1),g=l+h*d,v=c+u*d,p=n-g,m=t-v,_=p*p+m*m,M=s.get(r);if(_<e*e&&(!M||_<M.d2)){const y=Math.sqrt(f),C=(-p*u+m*h)/y;s.set(r,{e:r,d2:_,s:a.s[o]+d*y,ov:Math.sqrt(Math.max(0,_-C*C)),lat:C,dx:h/y,dz:u/y})}}return[...s.values()].sort((r,o)=>Math.abs(r.lat)+r.ov*2-r.e.hw-(Math.abs(o.lat)+o.ov*2-o.e.hw))}function ri(n,t,e=40){let i=e;const s=Math.ceil(e/xi);for(let r=-s;r<=s;r++)for(let o=-s;o<=s;o++){const a=Jo.get(tc(Math.floor(n/xi)+r,Math.floor(t/xi)+o));if(a)for(const[l,c]of a){const h=l.line,u=h.x[c],f=h.z[c],d=h.x[c+1]-u,g=h.z[c+1]-f,v=Kt(((n-u)*d+(t-f)*g)/(d*d+g*g),0,1);i=Math.min(i,Math.hypot(n-u-d*v,t-f-g*v)-l.hw)}}return i}const nc=[{id:"yard",x0:340,x1:446,z0:82,z1:198,name:"Practice lot"},{id:"mart",x0:16,x1:132,z0:-262,z1:-166,name:"Market lot"},{id:"martin",x0:69,x1:77,z0:-166,z1:-143.5,name:"Market lot"},{id:"gas",x0:300,x1:340,z0:9,z1:44,name:"Gas station"},{id:"gasin",x0:308,x1:332,z0:4,z1:10,name:"Gas station"}],ir=(n,t,e=0)=>nc.find(i=>n>i.x0-e&&n<i.x1+e&&t>i.z0-e&&t<i.z1+e),We={z:-420,xs:[0,2260]},Wx={},df=Wx&&"./"||"./",Xe={time:{value:0},wet:{value:0},night:{value:0},sunD:{value:new W(.5,.7,.3)},eye:{value:new W}},Xx=new Dx,ge={};let ic=0,Qo=0;const qx={get p(){return Qo?ic/Qo:0}};function Tr(n,t=!0,e=!0,i=8){return Qo++,new Promise((s,r)=>Xx.load(df+n+".webp",o=>{t&&(o.colorSpace=Ne),e&&(o.wrapS=o.wrapT=Or),o.anisotropy=i,ic++,s(o)},void 0,()=>r(new Error("picture "+n))))}function Ar(n){return Qo++,fetch(df+n).then(t=>{if(!t.ok)throw new Error(n);return t.arrayBuffer()}).then(t=>(ic++,t))}async function Yx(n){const t=["asph","lawn","pave","side","roof","brick","grav","plas","conc","soil"];await Promise.all([...t.map(async e=>{ge[e]=await Tr("t/"+e+"_c",!0,!0,n)}),...t.map(async e=>{ge[e+"N"]=await Tr("t/"+e+"_n",!1,!0,Math.min(4,n))}),(async()=>{ge.wear=await Tr("t/wear",!1,!0,4)})(),...["oak","oakb","pine","pineb","bush","mead"].map(async e=>{ge[e]=await Tr("t/"+e,!0,e.endsWith("b")||e=="mead",4)})])}function Fn(n,t,e,i={}){const s=document.createElement("canvas");s.width=n,s.height=t,e(s.getContext("2d"),n,t);const r=new Zl(s);return r.colorSpace=Ne,r.anisotropy=i.an||4,i.rep&&(r.wrapS=r.wrapT=Or),r}const xe=n=>new ds(n),Zx="vec3 wn(sampler2D t,vec2 u,float k){vec3 n=texture2D(t,u).xyz*2.-1.;return vec3(n.x*k,n.z,-n.y*k);}";function ll(n,t,e,i=""){const s=xe(n);return s.onBeforeCompile=r=>{Object.assign(r.uniforms,Xe,{tA:{value:ge.asph},nA:{value:ge.asphN},tL:{value:ge.lawn},nL:{value:ge.lawnN},tP:{value:ge.pave},nP:{value:ge.paveN},tG:{value:ge.grav},nG:{value:ge.gravN},tS:{value:ge.soil},tW:{value:ge.wear}}),r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW,vNw;${i.v||""}`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW=position;vNw=normal;${i.vm||""}`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW,vNw;uniform sampler2D tA,nA,tL,nL,tP,nP,tG,nG,tS,tW;uniform float wet,time;vec3 gN;float gR;${Zx}${i.f||""}`).replace("#include <map_fragment>",`gN=vec3(0.,1.,0.);gR=.92;float vd=length(vViewPosition),nr=1.-smoothstep(18.,70.,vd);{${t}}`).replace("#include <roughnessmap_fragment>","float roughnessFactor=gR;").replace("#include <normal_fragment_maps>","normal=normalize((viewMatrix*vec4(normalize(normalize(vNw)+vec3(gN.x,0.,gN.z)*nr),0.)).xyz);")},s.customProgramCacheKey=()=>"g"+t.length+e,s}const Kx="vec3 lawn(vec2 p,vec4 a,vec4 b,float vd){vec3 c=texture2D(tL,p/2.5).rgb;vec3 f=texture2D(tL,p.yx/9.7).rgb;c=mix(c,f,.35+.4*smoothstep(15.,60.,vd));float d=b.r*1.2+a.r*.5;c=mix(c*vec3(1.12,1.0,.95),c*vec3(1.62,1.28,1.05),smoothstep(.75,1.15,d));return c*(.82+.36*b.b);}";function jx(){const n={};return n.road=ll({},`
    float L=vR.x,S=vR.y,hw=vR.z,lw=max(vM.x,.1),n=vM.y,cs=vM.z,es=vM.w;vec4 a=texture2D(tW,vW.xz/16.),b=texture2D(tW,vW.zx/61.+.31);
    vec3 c=texture2D(tA,vW.xz/2.4).rgb;c=mix(c,texture2D(tA,vW.zx/8.3+.2).rgb,.22+.35*smoothstep(10.,45.,vd));float l=dot(c,vec3(.33));c=mix(vec3(.082),mix(vec3(l),c,.5),.62)*(.98+.5*(b.r-.5))*vec3(1.04,1.0,.95)*1.62;
    gN=wn(nA,vW.xz/2.4,.75);gR=.90;
    float one=step(7.5,es);float t=one>.5?L+n*lw*.5:abs(L);float li=floor(t/lw),lt=(fract(t/lw)-.5)*lw,on=vM.x>.1?1.:0.;
    float wp=on*exp(-pow((abs(lt)-.86)/.30,2.))*step(li,n-.5)*step(0.,t),oil=on*exp(-pow(lt/.36,2.))*step(li,n-.5)*step(0.,t);
    c*=1.-.13*wp*(.6+a.r)-.17*oil*(.35+a.b);gR-=.10*wp+.08*oil;
    // sealed cracks and older patches
    float ck=a.g*smoothstep(.45,.62,b.b)*nr;c=mix(c,c*.42,ck);c*=mix(1.,.86,smoothstep(.60,.63,b.r)*.7);
    float ed=smoothstep(hw-1.0,hw,abs(L))*on;c=mix(c,c*vec3(1.10,1.05,.95),ed*.7*a.b);
    // paint
    float fw=max(fwidth(L),.002),fs=max(fwidth(S),.002);vec3 yl=vec3(.90,.52,.035),wh=vec3(.80,.80,.77);float y=0.,w=0.;
    #define LN(p,h) (clamp((h-abs(L-(p)))/fw+.5,0.,1.)*min(1.,h*2./fw+.25))
    float da=S-12.2*floor(S/12.2);float ds=clamp((da)/fs+.5,0.,1.)*clamp((3.05-da)/fs+.5,0.,1.);float dt=S-3.6*floor(S/3.6);float dd=clamp((1.0-dt)/fs+.5,0.,1.);
    if(on>.5){
      if(one<.5){if(cs>.5&&cs<1.5)y=max(LN(.13,.055),LN(-.13,.055));else if(cs>1.5&&cs<2.5)y=LN(0.,.06)*ds;
        for(int i=1;i<2;i++)if(n>1.5)w=max(w,max(LN(lw*float(i),.055),LN(-lw*float(i),.055))*ds);
        if(es>.5)w=max(w,max(LN(lw*n,.055),LN(-lw*n,.055)));if(cs>2.5)w=max(w,max(LN(lw*n+.02,.05),LN(-lw*n-.02,.05)));}
      else{float h=n*lw*.5;float f=es-8.;float el=mod(f,3.),er=floor(f/3.);for(int i=1;i<3;i++)if(float(i)<n-.5)w=max(w,LN(-h+lw*float(i),.06)*ds);if(el>.5)y=max(y,LN(-h,.06)*(el>1.5?dd:1.));if(er>.5)w=max(w,LN(h,.06)*(er>1.5?dd:1.));}}
    float wo=smoothstep(.30,.52,a.b+.32*(a.r-.3))*(1.-.35*wp)*(1.-ck);y*=mix(.93,wo,.55);w*=mix(.93,wo,.55);
    c=mix(c,yl*(.72+.6*l*2.),y);c=mix(c,wh*(.72+.6*l*2.),w);gR=mix(gR,.62,max(y,w));gN*=1.-.4*max(y,w);
    float pd=wet*smoothstep(.40,.66,b.b*.6+a.r*.35+.10*wp);c*=1.-.46*wet-.12*pd;gR=mix(gR,.30,wet);gR=mix(gR,.035,pd);gN*=1.-.92*pd-.3*wet;diffuseColor.rgb=c;`,1,{v:"attribute vec4 rd,rm;varying vec4 vR,vM;",vm:"vR=rd;vM=rm;",f:"varying vec4 vR,vM;"}),n.ramp=n.road.clone(),n.ramp.onBeforeCompile=n.road.onBeforeCompile,n.ramp.customProgramCacheKey=n.road.customProgramCacheKey,n.ramp.polygonOffset=!0,n.ramp.polygonOffsetFactor=1.5,n.ramp.polygonOffsetUnits=8,n.lawn=ll({},`vec4 a=texture2D(tW,vW.xz/19.),b=texture2D(tW,vW.zx/83.+.31);vec3 c=lawn(vW.xz,a,b,vd);gN=wn(nL,vW.xz/2.5,.8);gR=.96;
     float g=vC.r;vec3 gr=texture2D(tG,vW.xz/1.6).rgb*vec3(.80,.78,.74);float hg=smoothstep(.30,.70,g+(a.r-.5)*.5+(dot(gr,vec3(.33))-.4)*.4);c=mix(c,gr*.95,hg);if(hg>.5)gN=wn(nG,vW.xz/1.6,.6);
     // ploughed and planted fields
     if(vC.g>.01){float r=vW.x*vC.b+vW.z*(1.-vC.b);float k=.5+.5*sin(r*6.2832/.95);vec3 so=texture2D(tS,vW.xz/3.7).rgb*vec3(.85,.72,.60);float fr=smoothstep(110.,30.,vd);vec3 cr=mix(so*.8,vC.g>.6?vec3(.52,.40,.13)*(.8+.5*a.b):lawn(vW.zx*1.3,a,b,vd)*vec3(.9,1.1,.8),mix(.62,smoothstep(.25,.75,k),fr));c=mix(c,cr,smoothstep(.0,.25,vC.g));}
     c*=1.-.28*wet;gR-=.25*wet;diffuseColor.rgb=c;`,2,{v:"attribute vec3 gc;varying vec3 vC;",vm:"vC=gc;",f:"varying vec3 vC;"+Kx}),n.pave=ll({},"vec4 a=texture2D(tW,vW.xz/13.),b=texture2D(tW,vW.zx/47.+.31);vec3 c=texture2D(tP,vW.xz/3.).rgb*(.90+.35*(b.r-.4))*1.04;c*=1.-.35*a.g*nr;gN=wn(nP,vW.xz/3.,.8);gR=.88;c*=1.-.36*wet;gR=mix(gR,.32,wet);diffuseColor.rgb=c;",3),n.curb=xe({color:11775910,roughness:.86,map:ge.conc}),n.paint=(()=>{const t=xe({transparent:!0,roughness:.6,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4,vertexColors:!0,depthWrite:!1});return t.onBeforeCompile=e=>{Object.assign(e.uniforms,Xe,{tW:{value:ge.wear}}),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW=position;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW;uniform sampler2D tW;uniform float wet;`).replace("#include <map_fragment>","vec4 a=texture2D(tW,vW.xz/11.);diffuseColor.a=.93*mix(.9,smoothstep(.26,.50,a.b+.32*(a.r-.3)),.6);").replace("#include <roughnessmap_fragment>","float roughnessFactor=mix(.62,.2,wet);")},t})(),n}class pf{constructor(t,e=260){this.m=t,this.size=e,this.b=new Map}get(t,e,i,s){const r=Math.floor(e/this.size),o=Math.floor(i/this.size),a=t+"|"+r+"|"+o;let l=this.b.get(a);if(!l){if(l={k:t,p:[],n:[],u:[],c:[],i:[],x:{},at:s},s)for(const c in s)l.x[c]=[];this.b.set(a,l)}return l}quad(t,e,i,s,r,o={}){const a=this.get(t,e[0],e[2]),l=a.p.length/3,c=i[0]-e[0],h=i[1]-e[1],u=i[2]-e[2],f=r[0]-e[0],d=r[1]-e[1],g=r[2]-e[2];let v=h*g-u*d,p=u*f-c*g,m=c*d-h*f;const _=Math.hypot(v,p,m)||1,M=Math.hypot(c,h,u),y=Math.hypot(f,d,g),C=o.s||1,A=o.uv||[0,0,M/C,y/C],w=o.c||[1,1,1];a.p.push(...e,...i,...s,...r);for(let N=0;N<4;N++)a.n.push(v/_,p/_,m/_),a.c.push(w[0],w[1],w[2]);a.u.push(A[0],A[1],A[2],A[1],A[2],A[3],A[0],A[3]),a.i.push(l,l+1,l+2,l,l+2,l+3)}tri(t,e,i,s,r={}){const o=this.get(t,e[0],e[2]),a=o.p.length/3,l=i[0]-e[0],c=i[1]-e[1],h=i[2]-e[2],u=s[0]-e[0],f=s[1]-e[1],d=s[2]-e[2];let g=c*d-h*f,v=h*u-l*d,p=l*f-c*u;const m=Math.hypot(g,v,p)||1,_=Math.hypot(l,c,h)||1,M=r.s||1,y=r.c||[1,1,1],C=(u*l+f*c+d*h)/_,A=Math.sqrt(Math.max(0,u*u+f*f+d*d-C*C));o.p.push(...e,...i,...s);for(let w=0;w<3;w++)o.n.push(g/m,v/m,p/m),o.c.push(y[0],y[1],y[2]);o.u.push(0,0,_/M,0,C/M,A/M),o.i.push(a,a+1,a+2)}box(t,e,i,s,r,o,a,l={}){const c=l.r||0,h=Math.cos(c),u=Math.sin(c),f=(g,v,p)=>[e+g*r/2*h+p*a/2*u,i+v*o,s-g*r/2*u+p*a/2*h],d=l.f||"xXzZY";d.includes("Z")&&this.quad(t,f(-1,0,1),f(1,0,1),f(1,1,1),f(-1,1,1),l),d.includes("z")&&this.quad(t,f(1,0,-1),f(-1,0,-1),f(-1,1,-1),f(1,1,-1),l),d.includes("X")&&this.quad(t,f(1,0,1),f(1,0,-1),f(1,1,-1),f(1,1,1),l),d.includes("x")&&this.quad(t,f(-1,0,-1),f(-1,0,1),f(-1,1,1),f(-1,1,-1),l),d.includes("Y")&&this.quad(t,f(-1,1,1),f(1,1,1),f(1,1,-1),f(-1,1,-1),l),d.includes("y")&&this.quad(t,f(-1,0,-1),f(1,0,-1),f(1,0,1),f(-1,0,1),l)}geo(t,e,i,s,r,o,a,l){const c=this.get(t,i,r),h=c.p.length/3,u=e.attributes.position,f=e.attributes.normal,d=e.attributes.uv,g=Math.cos(o),v=Math.sin(o);for(let p=0;p<u.count;p++){const m=u.getX(p)*a,_=u.getY(p)*a,M=u.getZ(p)*a;c.p.push(i+m*g+M*v,s+_,r-m*v+M*g);const y=f.getX(p),C=f.getZ(p);c.n.push(y*g+C*v,f.getY(p),-y*v+C*g),c.u.push(d?d.getX(p):0,d?d.getY(p):0),c.c.push(...l)}if(e.index)for(let p=0;p<e.index.count;p++)c.i.push(e.index.getX(p)+h);else for(let p=0;p<u.count;p++)c.i.push(h+p)}make(t,e={}){for(const i of this.b.values()){if(!i.i.length)continue;const s=new Ae,r=(l,c)=>new ve(new Float32Array(l),c);s.setAttribute("position",r(i.p,3)),i.n.length&&s.setAttribute("normal",r(i.n,3)),i.u.length&&s.setAttribute("uv",r(i.u,2)),i.c.length&&s.setAttribute("color",r(i.c,3));for(const l in i.x)s.setAttribute(l,r(i.x[l],i.at[l]));s.setIndex(i.p.length/3>65535?new ve(new Uint32Array(i.i),1):new ve(new Uint16Array(i.i),1));const o=new Pt(s,this.m[i.k]),a=(e.shadow||{})[i.k];o.castShadow=a===void 0?!!e.cast:a,o.receiveShadow=!0,o.matrixAutoUpdate=!1,o.name=i.k,t.add(o)}this.b.clear()}}const cl={rd:4,rm:4},$x={gc:3},ta=[[0,.004,"c"],[.02,.15,"c"],[.2,.155,"c"],[.2,.15,"g"],[1.45,.17,"g"],[1.45,.17,"p"],[3,.185,"p"],[3,.17,"g"],[6,.1,"g"],[16,-.34,"g"]],ea=ta.map((n,t)=>t<5?[n[0],n[1],n[2]=="g"?"p":n[2]]:t<7?n:[n[0],n[1],"p"]);ea.length=8;ea.push([3,.17,"p"],[4.6,.16,"p"],[4.6,.16,"g"],[16,-.34,"g"]);const hl=n=>n.k=="main"||n.k=="stp",Rr=[[0,0,"v"],[1.4,-.035,"v"],[2.6,-.08,"v"],[2.6,-.08,"g"],[7,-.16,"g"],[14,-.36,"g"]],Jx=n=>.27*(1-si(13.5,25,n));function Qx(n,t,e){const i=new he,s=new pf(n,300),r=(_,M,y=0)=>[_,Jt(_,M)+y,M],o=(_,M,y="road")=>{const C=[-1,-.5,0,.5,1];for(let A=0;A<_.length-1;A++){const w=_[A],N=_[A+1],S=s.get(y,w.x,w.z,cl),T=S.p.length/3;for(const k of[w,N])for(const B of C){const Y=B*k.hw,I=k.x+k.nx*Y,V=k.z+k.nz*Y;S.p.push(I,Jt(I,V)+(k.y||0),V),S.n.push(0,1,0),S.x.rd.push(Y,k.s,k.hw,0),S.x.rm.push(...M((w.s+N.s)/2))}for(let k=0;k<4;k++)S.i.push(T+k,T+5+k+1,T+5+k,T+k,T+k+1,T+5+k+1)}},a=(_,M,y=99,C=1)=>{for(let A=0;A<M.length-1;A++){const w=M[A],N=M[A+1];if(w[2]!=N[2]||w[0]>=y)continue;const S={c:"curb",g:"lawn",v:"lawn",p:"pave"}[w[2]],T=Math.min(N[0],y),k=Vt(w[1],N[1],(T-w[0])/Math.max(1e-6,N[0]-w[0]));for(let B=0;B<_.length-1;B++){const Y=_[B],I=_[B+1],V=S=="lawn"?$x:0;if(M===Rr&&C){const dt=(w[0]+T)/2,ut=(Y.x+I.x)/2+Y.ox*dt,tt=(Y.z+I.z)/2+Y.oz*dt;if(ri(ut,tt,3)<-.1||T>2&&ri(Y.x+Y.ox*T,Y.z+Y.oz*T,3)<-.1)continue}const Z=s.get(S,Y.x,Y.z,V),Q=Z.p.length/3,nt=k-w[1],pt=T-w[0]||.001,lt=Math.hypot(nt,pt);for(const[dt,ut,tt]of[[Y,w[0],w[1]],[Y,T,k],[I,w[0],w[1]],[I,T,k]]){const rt=dt.x+dt.ox*ut,vt=dt.z+dt.oz*ut;if(Z.p.push(rt,Jt(rt,vt)+tt,vt),Z.n.push(-dt.ox*nt/lt,pt/lt,-dt.oz*nt/lt),V){const $=w[2]=="v"?ut<.1?1:ut<2?.9:.35:ut<3&&M===Rr?.35:0;Z.x.gc.push($,0,0)}else S=="curb"&&(Z.u.push(dt.s/2,tt*2+ut),Z.c.push(1,1,1))}Z.i.push(Q,Q+1,Q+2,Q+1,Q+3,Q+2)}}},l=_=>_.slice().reverse(),c=[],h=(_,M,y,C,A)=>{const w=_e.find(N=>N.name==A&&Math.min(N.a.x,N.b.x)<=_&&Math.max(N.a.x,N.b.x)>=M);w&&c.push({e:w,side:C,s0:_-w.a.x,s1:M-w.a.x})};h(68,78,0,-1,"North St"),h(307,333,0,1,"County Rd 12");for(const _ of _e){const M=_.line,y=_.trimA,C=_.len-_.trimB,A=Math.max(2,Math.round((C-y)/(_.ctrl.length>2||_.len>400?6:12))),w=[],N=_.k=="ramp";for(let B=0;B<=A;B++){const Y=Vt(y,C,B/A),I=M.at(Y);w.push({x:I.x,z:I.z,nx:-I.dz,nz:I.dx,s:Y,hw:_.hw,y:N?-.012:0})}const S=_.name=="I-48 East ramp",T=B=>M.at(B).x,k=B=>{if(_.k=="hwy"){const Y=T(B),I=Y<560?1:Y<850?2:Y<1900?1:Y<1985?2:1;return[_.lw,3,0,9+3*I]}if(N){const Y=T(B),I=S?Y>545?0:1:Y<1990?0:1;return[_.lw,1,0,8+I+3*1]}return[_.lw,_.n,_.c=="dy"?1:_.c=="ds"?2:0,_.edge?1:0]};if(_.name=="County Rd 12"){const B=k;o(w,Y=>{const I=B(Y),V=M.at(Y);return(Math.abs(M.bend(Y))>.0016||Y<120||Y>_.len-160||Math.abs(V.z-We.z)<110)&&(I[2]=1),I})}else o(w,k,N?"ramp":"road");for(const B of[1,-1]){_.k=="hwy"&&B>0;const Y=_.walk?hl(_)?ea:ta:Rr;let I=w.map(nt=>({x:nt.x+nt.nx*_.hw*B,z:nt.z+nt.nz*_.hw*B,ox:nt.nx*B,oz:nt.nz*B,s:nt.s}));B<0&&(I=l(I));const V=c.filter(nt=>nt.e===_&&nt.side===B);let Z=[I];if(V.length){const nt=[];for(const dt of V)nt.push(dt);Z=[];const pt=dt=>{const ut=M.at(dt);return{x:ut.x-ut.dz*_.hw*B,z:ut.z+ut.dx*_.hw*B,ox:-ut.dz*B,oz:ut.dx*B,s:dt}};let lt=y;for(const dt of nt.sort((ut,tt)=>ut.s0-tt.s0))Z.push([lt,dt.s0]),lt=dt.s1;Z.push([lt,C]),Z=Z.map(([dt,ut])=>{const tt=Math.max(1,Math.round((ut-dt)/8)),rt=[];for(let vt=0;vt<=tt;vt++)rt.push(pt(Vt(dt,ut,vt/tt)));return B<0?rt.reverse():rt})}const Q=_.k=="ramp"||_.k=="hwy"?14:99;for(const nt of Z)a(nt,Y,Q)}}for(const _ in Le){const M=Le[_];if(!M.box)continue;const y=M.legs.map(S=>{const T=S.e.hw,k=S.trim;return{l:S,an:Math.atan2(S.dz,S.dx),R:[M.x+S.dx*k-S.dz*T,M.z+S.dz*k+S.dx*T],L:[M.x+S.dx*k+S.dz*T,M.z+S.dz*k-S.dx*T]}}).sort((S,T)=>S.an-T.an),C=[];for(let S=0;S<y.length;S++){const T=y[S],k=y[(S+1)%y.length];let B=k.an-T.an;B<=0&&(B+=Math.PI*2),C.push(T.L,T.R);const Y=T.R,I=k.L;let V;if(Math.abs(B-Math.PI)<.2)V=[Y,I];else{const ut=T.l,tt=k.l,rt=ut.dx*tt.dz-ut.dz*tt.dx,vt=((I[0]-Y[0])*tt.dz-(I[1]-Y[1])*tt.dx)/rt,$=[Y[0]+ut.dx*vt,Y[1]+ut.dz*vt],st=.5523,mt=[Vt(Y[0],$[0],st),Vt(Y[1],$[1],st)],xt=[Vt(I[0],$[0],st),Vt(I[1],$[1],st)];V=[];for(let Mt=0;Mt<=8;Mt++){const bt=Mt/8,x=1-bt;V.push([x*x*x*Y[0]+3*x*x*bt*mt[0]+3*x*bt*bt*xt[0]+bt*bt*bt*I[0],x*x*x*Y[1]+3*x*x*bt*mt[1]+3*x*bt*bt*xt[1]+bt*bt*bt*I[1]])}}for(let ut=1;ut<V.length-1;ut++)C.push(V[ut]);const Z=new Zr(V),Q=B<Math.PI-.2,nt=V.map((ut,tt)=>{let rt=-Z.dz[tt],vt=Z.dx[tt];return(ut[0]-M.x)*rt+(ut[1]-M.z)*vt<0&&(rt=-rt,vt=-vt),{x:ut[0],z:ut[1],ox:rt,oz:vt,s:Z.s[tt]}}),pt=T.l.e.walk&&k.l.e.walk,lt=pt?hl(T.l.e)||hl(k.l.e)?ea:ta:Rr,dt=(nt[1].x-nt[0].x)*nt[0].oz-(nt[1].z-nt[0].z)*nt[0].ox;a(dt>0?nt:l(nt),lt,Q?ff-.05:99)}const A=s.get("road",M.x,M.z,cl),w=A.p.length/3,N=(S,T)=>{A.p.push(S,Jt(S,T),T),A.n.push(0,1,0),A.x.rd.push(0,0,99,0),A.x.rm.push(0,0,0,0)};N(M.x,M.z);for(const S of C)N(S[0],S[1]);for(let S=0;S<C.length;S++)A.i.push(w,w+1+(S+1)%C.length,w+1+S)}for(const _ of nc){for(let w=_.x0;w<_.x1-.01;w+=12)for(let N=_.z0;N<_.z1-.01;N+=12){const S=Math.min(_.x1,w+12),T=Math.min(_.z1,N+12),k=s.get("road",w,N,cl),B=k.p.length/3,Y=_.id=="martin"||_.id=="gasin"?.012:.02;for(const[I,V]of[[w,N],[S,N],[w,T],[S,T]])k.p.push(I,Jt(I,V)+Y,V),k.n.push(0,1,0),k.x.rd.push(0,0,99,0),k.x.rm.push(0,0,0,0);k.i.push(B,B+2,B+1,B+1,B+2,B+3)}if(_.id=="martin"||_.id=="gasin")continue;const y=[[_.x0,_.z0],[_.x1,_.z0],[_.x1,_.z1],[_.x0,_.z1],[_.x0,_.z0]],C=_.id=="yard"?[3,136,144]:_.id=="mart"?[2,68,78]:[0,307,333],A=[[0,.02,"c"],[.02,.15,"c"],[.2,.155,"c"],[.2,.15,"g"],[4,.1,"g"],[_.id=="gas"?6:12,-.32,"g"]];for(let w=0;w<4;w++){const[N,S]=[y[w],y[w+1]],T=[0,1,0,-1][w],k=[-1,0,1,0][w],B=Math.hypot(S[0]-N[0],S[1]-N[1]);let Y=[[0,B]];if(C[0]==w){const I=w==0||w==2?S[0]>N[0]?[C[1]-N[0],C[2]-N[0]]:[N[0]-C[2],N[0]-C[1]]:[N[1]-C[2],N[1]-C[1]];Y=[[0,I[0]],[I[1],B]]}for(const[I,V]of Y){const Z=[],Q=Math.ceil((V-I)/10);for(let nt=0;nt<=Q;nt++){const pt=Vt(I,V,nt/Q)/B;Z.push({x:Vt(N[0],S[0],pt),z:Vt(N[1],S[1],pt),ox:T,oz:k,s:pt*B})}a(Z.reverse(),A)}}}const u=(_,M,y,C,A,w,N=[.8,.8,.77])=>{const S=-C,T=y,k=(B,Y)=>r(_+y*B*w/2+S*Y*A/2,M+C*B*w/2+T*Y*A/2,.022);s.quad("paint",k(-1,-1),k(-1,1),k(1,1),k(1,-1),{c:N})},f=(_,M=[.8,.8,.77])=>{const y=s.get("paint",_[0][0],_[0][1]),C=y.p.length/3;for(const w of _)y.p.push(w[0],Jt(w[0],w[1])+.022,w[1]),y.n.push(0,1,0),y.u.push(0,0),y.c.push(...M);const A=Ks.triangulateShape(_.map(w=>new Nt(w[0],w[1])),[]);for(const w of A){const N=_[w[0]],S=_[w[1]],T=_[w[2]];(S[0]-N[0])*(T[1]-N[1])-(S[1]-N[1])*(T[0]-N[0])<0?y.i.push(C+w[0],C+w[1],C+w[2]):y.i.push(C+w[0],C+w[2],C+w[1])}},d={s:[[-.09,0],[-.09,1.9],[-.32,1.9],[0,3],[.32,1.9],[.09,1.9],[.09,0]],r:[[-.09,0],[-.09,1.6],[.55,2.1],[.55,2.5],[1.15,1.95],[.55,1.35],[.55,1.75],[.09,1.35],[.09,0]]},g=(_,M,y,C,A)=>{for(const w of A=="rs"?["s","r"]:A=="ls"?["s","l"]:[A]){const N=w=="l"?-1:1;f(d[w=="l"?"r":w].map(([S,T])=>[_+y*(T-1.5)-C*S*N,M+C*(T-1.5)+y*S*N]))}};for(const _ in Le){const M=Le[_];if(M.box)for(const y of M.legs){const C=y.e,A=C.walk&&M.legs.filter(w=>w.e.walk).length>1;if(C.one||C.n,A&&(M.ctl=="light"||M.ctl=="all"||M.ctl=="side"&&y.stops)){const w=y.stop-4.7+2.3;for(let N=-C.hw+.45;N<C.hw-.2;N+=1.2)u(M.x+y.dx*w-y.dz*N,M.z+y.dz*w+y.dx*N,y.dx,y.dz,.55,2.9)}if(y.stops){const w=C.one?C.lw:C.lw*C.n,N=C.one?0:w/2,S=y.stop;u(M.x+y.dx*S+y.dz*N,M.z+y.dz*S-y.dx*N,y.dz,-y.dx,.5,w-.25)}if(C.k=="main"&&M.ctl=="light")for(const w of[14,44]){const N=y.stop+w;for(const[S,T]of[[0,"l"],[1,"rs"]]){const k=(S+.5)*C.lw;g(M.x+y.dx*N+y.dz*k,M.z+y.dz*N-y.dx*k,-y.dx,-y.dz,S==0&&w==14||T=="l"?"ls":T)}}}}for(let _=-3.4;_<3.8;_+=1.2)u(-280+_,124.2,0,1,.55,2.9);u(-281.75,121.2,1,0,.4,3.2),u(-278.25,127.3,1,0,.4,3.2);const v=[];for(const _ of _e)if(_.park){const M=_.a.z,y=_.a.x+_.trimA+7,C=_.b.x-_.trimB-7,A=Math.floor((C-y)/6.7),w=(C-y)/A;for(const N of[1,-1])for(let S=0;S<=A;S++){const T=y+S*w;u(T,M+N*(_.hw-1.2),0,1,.1,2.3),S<A&&v.push({x:T+w/2,z:M+N*(_.hw-1.18),a:N>0?Math.PI/2:-Math.PI/2,par:1,e:_,sd:N,l:w})}}const p=(_,M,y,C,A=2.75,w=!0)=>{const N=Math.floor((M-_)/A);for(let S=0;S<=N;S++)u(_+S*A,y,0,1,.1,5.2);if(w)for(let S=0;S<N;S++)v.push({x:_+(S+.5)*A,z:y,a:C>0?Math.PI:0,l:A})};p(24,60,-256.5,-1),p(86,126,-256.5,-1),p(24,60,-238,1),p(24,60,-232.8,-1),p(86,126,-238,1),p(86,126,-232.8,-1),p(24,60,-214,1),p(24,60,-208.8,-1),p(86,126,-214,1),p(86,126,-208.8,-1);for(const[_,M]of[[24,60],[86,126]])for(const y of[-235.4,-211.4])u((_+M)/2,y,1,0,.1,M-_-1);p(350,438,87.5,1,2.9),p(350,372,192.5,-1,2.9);const m={bays:v.filter(_=>_.x>345&&_.z>80)};{const w=Math.round(465.45454545454544),N=Math.round(1990/11),S=new Float32Array((w+1)*(N+1)),T=new Float32Array((w+1)*(N+1)*3),k=ur(5),B=[];for(let I=0;I<46;I++){const V=Vt(480,3300,k()),Z=Vt(-380,700,k()),Q=90+k()*150,nt=80+k()*120;B.push([V-Q/2,Z-nt/2,V+Q/2,Z+nt/2,k()<.5?.45:.9,k()<.5?1:0])}for(let I=0;I<14;I++){const V=Vt(-1400,-760,k()),Z=Vt(-600,700,k());B.push([V-80,Z-70,V+80,Z+70,k()<.5?.45:.9,k()<.5?1:0])}for(let I=0;I<=N;I++)for(let V=0;V<=w;V++){const Z=-1560+V*11,Q=-1130+I*11,nt=I*(w+1)+V,pt=ri(Z,Q,30);let lt=Jt(Z,Q)-Jx(pt);ir(Z,Q,14)&&(lt=Math.min(lt,Jt(Z,Q)-.27)),Q<-775&&Q>-800&&(lt-=.9*Math.sin((Q+775)/-25*3.14159));const dt=Math.max(0,Q<-820?-820-Q:0);lt+=dt*.045+si(0,200,dt)*4*Math.sin(Z*.006);const ut=si(560,860,Q);if(lt+=ut*7,S[nt]=lt,pt>16&&(Z>470||Z<-740)){for(const tt of B)if(Z>tt[0]&&Z<tt[2]&&Q>tt[1]&&Q<tt[3]){T[nt*3+1]=tt[4],T[nt*3+2]=tt[5];break}}}Pl.hh=S,Object.assign(Pl,{C:11,x0:-1560,z0:-1130,nx:w,nz:N});const Y=20;for(let I=0;I<N;I+=Y)for(let V=0;V<w;V+=Y){const Z=[],Q=[],nt=[],pt=[],lt=Math.min(Y,w-V),dt=Math.min(Y,N-I);for(let rt=0;rt<=dt;rt++)for(let vt=0;vt<=lt;vt++){const $=V+vt,st=I+rt,mt=st*(w+1)+$;Z.push(-1560+$*11,S[mt],-1130+st*11);const xt=S[st*(w+1)+Math.max(0,$-1)]-S[st*(w+1)+Math.min(w,$+1)],Mt=S[Math.max(0,st-1)*(w+1)+$]-S[Math.min(N,st+1)*(w+1)+$],bt=Math.hypot(xt,2*11,Mt);Q.push(xt/bt,2*11/bt,Mt/bt),nt.push(T[mt*3],T[mt*3+1],T[mt*3+2])}for(let rt=0;rt<dt;rt++)for(let vt=0;vt<lt;vt++){const $=rt*(lt+1)+vt;pt.push($,$+lt+1,$+1,$+1,$+lt+1,$+lt+2)}const ut=new Ae;ut.setAttribute("position",new se(Z,3)),ut.setAttribute("normal",new se(Q,3)),ut.setAttribute("gc",new se(nt,3)),ut.setIndex(pt);const tt=new Pt(ut,n.lawn);tt.receiveShadow=!0,tt.matrixAutoUpdate=!1,tt.name="land",i.add(tt)}}return s.make(i,{shadow:{}}),{g:i,bays:v,yard:m,gaps:c}}const Pl={};function ss(n,t){const{hh:e,C:i,x0:s,z0:r,nx:o,nz:a}=Pl,l=Kt((n-s)/i,0,o-.001),c=Kt((t-r)/i,0,a-.001),h=l|0,u=c|0,f=l-h,d=c-u,g=u*(o+1)+h;return f+d<1?e[g]+(e[g+1]-e[g])*f+(e[g+o+1]-e[g])*d:e[g+o+2]+(e[g+o+1]-e[g+o+2])*(1-f)+(e[g+1]-e[g+o+2])*(1-d)}function dn(n,t){const e=ri(n,t,16);if(e<=0||ir(n,t))return Jt(n,t);const s=n>-300&&n<300&&t>-160&&t<470?ta:Rr;if(e<14){for(let r=0;r<s.length-1;r++)if(e>=s[r][0]&&e<=s[r+1][0]&&s[r+1][0]>s[r][0])return Jt(n,t)+Vt(s[r][1],s[r+1][1],(e-s[r][0])/(s[r+1][0]-s[r][0]))}return ss(n,t)}const tv=`varying vec3 d;uniform vec3 sun,top,mid,low,sc;uniform float cl,time,nt,env;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){float a=.5,s=0.;for(int i=0;i<OCT;i++){s+=a*n(p);p=p*2.03+vec2(17.1,9.2);a*=.5;}return s;}
void main(){vec3 v=normalize(d);float y=max(v.y,0.),s=max(dot(v,sun),0.);vec3 c=mix(low,mid,smoothstep(0.,.22,y));c=mix(c,top,smoothstep(.12,.75,y));
 c+=sc*(pow(s,6.)*.10+pow(s,60.)*.30)*(1.-cl*.8);
 if(v.y>.015){vec2 p=v.xz/(v.y+.12);vec2 q=p*.62+3.7+time*.0035;float a=fb(q+fb(q*1.7)*.35),e=mix(.47,.20,cl);float k=smoothstep(e,e+.20,a);float li=fb(q+sun.xz*.16);float dn=clamp((a-li)*2.6+.62,0.,1.);vec3 cc=mix(mid*.72+low*.12,vec3(1.)*(sc*.22+low*.62),dn);cc=mix(cc,vec3(dot(mid,vec3(.33)))*mix(.7,1.05,dn),cl*.8);cc+=sc*pow(s,10.)*.25*(1.-k)*(1.-cl);c=mix(c,cc,k*smoothstep(.015,.17,v.y)*.93);}
 if(nt>.01&&env<.5){vec2 gp=v.xz/(abs(v.y)+.35)*260.,g=floor(gp);vec2 go=vec2(h(g+5.),h(g+8.))*.6+.2;float st=step(.9968,h(g))*h(g+3.)*smoothstep(.34,.05,length(fract(gp)-go));c+=vec3(.9,.95,1.)*st*nt*smoothstep(.05,.3,v.y)*(1.-cl);}
 if(env<.5)c+=sc*smoothstep(.99965,.99988,s)*(1.-cl)*6.;
 if(env<.5&&v.y<.05){float az=atan(v.x,v.z);vec2 q=vec2(cos(az),sin(az));float hl=.010+.020*fb(q*3.1+9.)+.006*n(q*21.),tr=.0045+.0075*fb(q*17.+3.)+.0028*n(q*140.)+.0016*n(q*420.);vec3 hz=mix(low,mid,.35);float lm=dot(low,vec3(.33));c=mix(c,mix(hz,vec3(.17,.26,.24)*lm*1.3,.42),smoothstep(.0012,-.0012,v.y-hl));c=mix(c,mix(hz,vec3(.085,.135,.055)*lm*1.4,.66)*(.82+.36*n(vec2(az*260.,v.y*900.))),smoothstep(.0007,-.0007,v.y-tr));}
 if(v.y<0.&&env>.5)c=mix(low,vec3(.13,.14,.10)*dot(low,vec3(.5)),env*smoothstep(0.,-.08,v.y));
 if(env>.5){float g=dot(c,vec3(.32,.5,.18));c=mix(vec3(g),c,.38)*vec3(1.05,1.,.93);if(v.y<0.)c+=low*vec3(.20,.19,.15)*(1.-nt*.6);}
 gl_FragColor=vec4(max(c,0.),1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}`,de=(n,t,e)=>new Wt(n,t,e),mf={morning:{name:"Morning",az:.95,el:.42,top:de(.1,.27,.66),mid:de(.34,.55,.9),low:de(.86,.82,.76),sc:de(1,.8,.55),sun:de(1,.84,.62),I:3.8,amb:.74,fog:de(.74,.77,.8),ex:1.02,nt:0},day:{name:"Midday",az:2.35,el:.93,top:de(.075,.22,.6),mid:de(.26,.5,.92),low:de(.7,.82,.95),sc:de(1,.95,.85),sun:de(1,.965,.9),I:4.1,amb:.72,fog:de(.66,.76,.87),ex:1,nt:0},evening:{name:"Sunset",az:-1.95,el:.17,top:de(.11,.17,.44),mid:de(.46,.4,.56),low:de(1.05,.62,.36),sc:de(1.2,.55,.22),sun:de(1,.58,.3),I:3.6,amb:.82,fog:de(.8,.58,.46),ex:1.08,nt:0},night:{name:"Night",az:2.2,el:.62,top:de(.006,.01,.03),mid:de(.02,.032,.075),low:de(.06,.07,.115),sc:de(.12,.14,.2),sun:de(.55,.68,1),I:.55,amb:.62,fog:de(.03,.038,.062),ex:1.45,nt:1}};function ev(n,t,e){const i={sun:Xe.sunD,top:{value:de(0,0,0)},mid:{value:de(0,0,0)},low:{value:de(0,0,0)},sc:{value:de(0,0,0)},cl:{value:0},time:Xe.time,nt:{value:0},env:{value:0}},s=_=>new Ln({side:gn,depthWrite:!1,depthTest:!_,fog:!1,uniforms:i,defines:{OCT:_?3:e>0?5:4},vertexShader:"varying vec3 d;void main(){d=position;vec4 p=projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position,1.);gl_Position=p.xyww;}",fragmentShader:tv}),r=new Pt(new Fi(100,32,16),s(!1));r.frustumCulled=!1,r.renderOrder=5,t.add(r);const o=new da,a=new Pt(new Fi(100,24,12),s(!0));a.frustumCulled=!1,o.add(a);const l=new El(n);let c=null;const h=new Ox(16777215,3);h.castShadow=e>=0;const u=e>1?2048:1024;h.shadow.mapSize.set(u,u);const f=e>1?62:e>0?48:34,d=h.shadow.camera;d.left=-f,d.right=f,d.top=f,d.bottom=-f,d.near=1,d.far=320,h.shadow.bias=-4e-4,h.shadow.normalBias=.05,h.shadow.radius=2.2,t.add(h,h.target);const g=new Ix(16777215,8947848,0);t.add(g);const v=new W,p=new W,m=new W;return{sun:h,cur:null,set(_,M="clear"){const y=mf[_],C=M=="rain",A=M=="fog",w=C?1:A?.85:.12;this.cur=y,Xe.sunD.value.set(Math.sin(y.az)*Math.cos(y.el),Math.sin(y.el),Math.cos(y.az)*Math.cos(y.el)).normalize();const N=(I,V)=>{const Z=(I.r+I.g+I.b)/3;return de(I.r+(Z*.95-I.r)*V,I.g+(Z-I.g)*V,I.b+(Z*1.06-I.b)*V)},S=C?.86:A?.7:0,T=C?_=="night"?.95:.6:A?.92:1;i.top.value.copy(N(y.top,S)).lerp(N(y.mid,S),S*.8).multiplyScalar(T),i.mid.value.copy(N(y.mid,S)).multiplyScalar(T),i.low.value.copy(N(y.low,S)).multiplyScalar(T*(C?.86:1)),i.sc.value.copy(y.sc).multiplyScalar(C?.05:A?.15:1),i.cl.value=w,i.nt.value=y.nt,h.color.copy(y.sun);const k=_=="night";h.intensity=y.I*(C?k?.5:.13:A?k?.6:.22:1),g.intensity=k?.26:0,g.color.setRGB(.55,.66,.95),g.groundColor.setRGB(.3,.28,.26),h.castShadow=e>=0&&!C;const B=N(y.fog,S).multiplyScalar(T*.97);t.fog=new Yl(B,A?.0125:C?.0052:_=="night"?.003:98e-5),n.toneMappingExposure=y.ex*(C?1.12:1),i.env.value=1;const Y=l.fromScene(o,.02,.1,200);i.env.value=0,c&&c.dispose(),c=Y,t.environment=Y.texture,Xe.night.value=y.nt,Xe.wet.value=C?1:0,this.rain=C,this.fog=A,this.night=y.nt>.5,this.dim=this.night||C||A||_=="evening",gf.value=y.amb*(C?1.35:1)},follow(_,M,y,C=0,A=0){const w=2*f/u;v.copy(Xe.sunD.value),p.set(v.z,0,-v.x).normalize(),m.crossVectors(v,p);const N=_+C*f*.55,S=y+A*f*.55;let T=N*p.x+S*p.z,k=N*m.x+M*m.y+S*m.z,B=N*v.x+M*v.y+S*v.z;T=Math.round(T/w)*w,k=Math.round(k/w)*w,h.target.position.set(0,0,0).addScaledVector(p,T).addScaledVector(m,k).addScaledVector(v,B),h.position.copy(h.target.position).addScaledVector(v,150),h.updateMatrixWorld(),h.target.updateMatrixWorld()}}}const gf={value:.7},De=n=>{const t=new Wt(n);return[t.r,t.g,t.b]},rs=[],Wn=(n,t,e,i,s=0,r={})=>rs.push({x:n,z:t,hx:e,hz:i,r:s,...r}),In=(n,t,e,i={})=>rs.push({x:n,z:t,R:e,...i}),nv=["Hollow Diner","Corner Books","Rosie's Bakery","Main St Hardware","Maple Savings Bank","Clip & Comb","Tilly's Flowers","Blue Door Coffee","Brick Oven Pizza","The Bijou","Paws & Claws","Six String Music","Lakeside Realty","Sew Lovely","Ace Bike Shop","Golden Spoon","Union Pharmacy","Vinyl Corner","Hank's Barbecue","Town Tailor"],iv="'Trebuchet MS','Segoe UI',system-ui,sans-serif";function sv(){return Fn(2048,1280,(n,t,e)=>{nv.forEach((i,s)=>{const r=s%4*512,o=(s/4|0)*256,a=["#173a2e","#7a1f1f","#1f3558","#3d2a18","#22252b","#6b3d12","#5a1f4a","#0f4a5a"][s%8],l=["#f4e6c0","#fff4e0","#f7f7f2","#ffd98a"][s%4],c=n.createLinearGradient(0,o,0,o+128);c.addColorStop(0,a),c.addColorStop(1,"#0008"),n.fillStyle=a,n.fillRect(r,o,512,128),n.fillStyle=c,n.fillRect(r,o,512,128),n.strokeStyle=l,n.lineWidth=5,n.strokeRect(r+9,o+9,494,110),n.fillStyle=l,n.textAlign="center",n.textBaseline="middle";let h=62;do n.font=(s%3==1?"italic ":"")+"700 "+h+"px "+(s%3?"Georgia,'Times New Roman',serif":iv),h-=2;while(n.measureText(i).width>450);n.fillText(i,r+256,o+66)});for(let i=0;i<20;i++){const s=i%4*512,r=(i/4|0)*256+128,o=["#a8322c","#24563f","#2b4a7c","#c08a2c","#5a5f66"][i%5];for(let l=0;l<16;l++)n.fillStyle=l&1?"#efe8da":o,n.fillRect(s+l*32,r,32,128);const a=n.createLinearGradient(0,r,0,r+128);a.addColorStop(0,"#0003"),a.addColorStop(.8,"#0000"),a.addColorStop(1,"#0005"),n.fillStyle=a,n.fillRect(s,r,512,128)}},{an:8})}const xf={};function rv(){return Fn(256*8,256*4,e=>{let i=0;const s=(c,h,u=1)=>{const f=i%8*256,d=(i/8|0)*256;e.save(),e.translate(f+256/2,d+256/2),h(e),e.restore(),xf[c]={u:[f/(256*8),1-(d+256)/(256*4),(f+256)/(256*8),1-d/(256*4)],ar:u},i++},r=(c,h=800)=>e.font=`${h} ${c}px Overpass,'Arial Narrow',Arial,sans-serif`;e.textAlign="center",e.textBaseline="middle";const o=(c,h,u,f)=>{e.beginPath();for(let d=0;d<c;d++){const g=u+d/c*6.28319;e[d?"lineTo":"moveTo"](Math.cos(g)*h,Math.sin(g)*h)}e.closePath(),e.fillStyle=f,e.fill()},a=(c,h,u,f,d,g)=>{e.beginPath(),e.roundRect(c,h,u,f,d),e.fillStyle=g,e.fill()};s("stop",()=>{o(8,126,.3927,"#fff"),o(8,118,.3927,"#b3131b"),e.fillStyle="#fff",r(86),e.fillText("STOP",0,5)}),s("yield",()=>{o(3,140,Math.PI/2,"#b3131b"),e.translate(0,-0),o(3,72,Math.PI/2,"#fff"),e.fillStyle="#b3131b",r(27),e.fillText("YIELD",0,-14)});for(const c of[15,20,25,30,35,40,45,55,65])s("s"+c,()=>{a(-98,-124,196,248,16,"#fff"),e.strokeStyle="#111",e.lineWidth=6,e.beginPath(),e.roundRect(-90,-116,180,232,12),e.stroke(),e.fillStyle="#111",r(42),e.fillText("SPEED",0,-82),e.fillText("LIMIT",0,-42),r(130),e.fillText(c,0,48)});const l=(c,h,u="#f6b50a")=>s(c,()=>{e.save(),e.rotate(Math.PI/4),a(-88,-88,176,176,14,"#111"),a(-84,-84,168,168,12,u),e.strokeStyle="#111",e.lineWidth=5,e.beginPath(),e.roundRect(-76,-76,152,152,9),e.stroke(),e.restore(),e.fillStyle="#111",e.strokeStyle="#111",h()});l("curveR",()=>{e.lineWidth=17,e.beginPath(),e.moveTo(-14,66),e.lineTo(-14,10),e.quadraticCurveTo(-14,-22,18,-38),e.stroke(),e.beginPath(),e.moveTo(48,-54),e.lineTo(4,-56),e.lineTo(28,-14),e.fill()}),l("curveL",()=>{e.scale(-1,1),e.lineWidth=17,e.beginPath(),e.moveTo(-14,66),e.lineTo(-14,10),e.quadraticCurveTo(-14,-22,18,-38),e.stroke(),e.beginPath(),e.moveTo(48,-54),e.lineTo(4,-56),e.lineTo(28,-14),e.fill()}),l("merge",()=>{e.lineWidth=17,e.beginPath(),e.moveTo(-8,70),e.lineTo(-8,-44),e.stroke(),e.beginPath(),e.moveTo(-8,-74),e.lineTo(-32,-34),e.lineTo(16,-34),e.fill(),e.lineWidth=12,e.beginPath(),e.moveTo(42,62),e.quadraticCurveTo(38,20,-4,2),e.stroke()}),l("signal",()=>{a(-20,-58,40,116,12,"#111");for(const[c,h]of[[-36,"#c4161c"],[0,"#f7c51e"],[36,"#1a8a3c"]])e.beginPath(),e.arc(0,c,14,0,7),e.fillStyle=h,e.fill()}),l("deer",()=>{r(40),e.fillText("SLOW",0,-20),r(34),e.fillText("CHILDREN",0,20)}),s("school",()=>{e.beginPath(),e.moveTo(0,-122),e.lineTo(116,-20),e.lineTo(116,120),e.lineTo(-116,120),e.lineTo(-116,-20),e.closePath(),e.fillStyle="#c6e219",e.fill(),e.strokeStyle="#111",e.lineWidth=6,e.stroke(),e.fillStyle="#111";for(const[c,h]of[[-30,1.05],[34,.85]])e.save(),e.translate(c,20),e.scale(h,h),e.beginPath(),e.arc(0,-62,15,0,7),e.fill(),e.lineWidth=20,e.lineCap="round",e.strokeStyle="#111",e.beginPath(),e.moveTo(0,-34),e.lineTo(0,14),e.moveTo(0,14),e.lineTo(-18,66),e.moveTo(0,14),e.lineTo(20,64),e.stroke(),e.lineWidth=11,e.beginPath(),e.moveTo(0,-32),e.lineTo(-26,0),e.moveTo(0,-32),e.lineTo(26,-6),e.stroke(),e.restore()}),s("rradv",()=>{e.beginPath(),e.arc(0,0,122,0,7),e.fillStyle="#111",e.fill(),e.beginPath(),e.arc(0,0,117,0,7),e.fillStyle="#f6b50a",e.fill(),e.strokeStyle="#111",e.lineWidth=17,e.beginPath(),e.moveTo(-78,-78),e.lineTo(78,78),e.moveTo(78,-78),e.lineTo(-78,78),e.stroke(),e.fillStyle="#111",r(74),e.fillText("R",-68,4),e.fillText("R",68,4)}),s("buck",()=>{for(const c of[.72,-.72])e.save(),e.rotate(c),a(-126,-19,252,38,4,"#111"),a(-123,-16,246,32,3,"#fff"),e.fillStyle="#111",r(27),e.fillText(c>0?"RAILROAD":"CROSSING",c>0?-58:58,2),e.restore()}),s("dne",()=>{a(-122,-122,244,244,10,"#fff"),e.beginPath(),e.arc(0,0,114,0,7),e.fillStyle="#b3131b",e.fill(),a(-84,-17,168,34,3,"#fff"),e.fillStyle="#fff",r(35),e.fillText("DO NOT",0,-52),e.fillText("ENTER",0,54)}),s("wrong",()=>{a(-124,-80,248,160,10,"#b3131b"),e.fillStyle="#fff",r(68),e.fillText("WRONG",0,-32),e.fillText("WAY",0,36)}),s("oneway",()=>{a(-126,-46,252,92,6,"#111"),e.fillStyle="#fff",e.beginPath(),e.moveTo(-108,-26),e.lineTo(62,-26),e.lineTo(62,-40),e.lineTo(114,0),e.lineTo(62,40),e.lineTo(62,26),e.lineTo(-108,26),e.fill(),e.fillStyle="#111",r(38),e.fillText("ONE WAY",-22,2)}),s("allway",()=>{a(-112,-44,224,88,6,"#b3131b"),e.strokeStyle="#fff",e.lineWidth=5,e.strokeRect(-104,-36,208,72),e.fillStyle="#fff",r(50),e.fillText("ALL WAY",0,3)}),s("yped",()=>{o(3,0,0,"#fff"),a(-100,-124,200,248,14,"#fff"),e.strokeStyle="#111",e.lineWidth=6,e.strokeRect(-92,-116,184,232),e.fillStyle="#111",r(34),e.fillText("YIELD TO",0,-70),e.fillText("PEOPLE IN",0,-30),e.fillText("CROSSWALK",0,10),e.fillStyle="#b3131b",e.beginPath(),e.moveTo(-34,48),e.lineTo(34,48),e.lineTo(0,100),e.fill()})},{an:8})}const ji=[];function ov(n,t,e,i="#0b6b3a"){return Fn(512,Math.round(512*e/t),(s,r,o)=>{s.fillStyle=i,s.fillRect(0,0,r,o),s.strokeStyle="#fff",s.lineWidth=7,s.beginPath(),s.roundRect(9,9,r-18,o-18,22),s.stroke(),s.fillStyle="#fff",s.textAlign="center",s.textBaseline="middle";const a=o/(n.length+.5);n.forEach((l,c)=>{const h=/ ?@(ne|e|w)$/.exec(l);if(h){l=l.replace(h[0],"");const f=l?r*.8:r/2,d=a*(c+.75),g=a*.3;s.save(),s.translate(f,d),s.rotate({ne:-.785,e:0,w:Math.PI}[h[1]]),s.beginPath(),s.moveTo(-g*1.2,-g*.22),s.lineTo(g*.2,-g*.22),s.lineTo(g*.2,-g*.8),s.lineTo(g*1.2,0),s.lineTo(g*.2,g*.8),s.lineTo(g*.2,g*.22),s.lineTo(-g*1.2,g*.22),s.fill(),s.restore()}let u=a*.72;do s.font=`700 ${u}px Overpass,'Arial Narrow',Arial,sans-serif`,u-=2;while(s.measureText(l).width>r-50);s.fillText(l,h&&l?r*.42:r/2,a*(c+.78))})},{an:8})}function av(n,t,e){const i=new he,s=ur(41),r=ge,o=x=>xe({vertexColors:!0,...x}),a=sv(),l=rv(),c=x=>{const L=o({...x,map:r.conc});return L.onBeforeCompile=R=>{Object.assign(R.uniforms,Xe),R.vertexShader=R.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vL,vWp,vWn;varying vec2 vU;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vU=uv;vL=color.rgb;vWp=position;vWn=normal;`),R.fragmentShader=R.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vL,vWp,vWn;varying vec2 vU;uniform float night;
float h1(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
vec3 shelf(float x,float y,float sd){float r=y/.52,f=fract(r),row=floor(r);float it=floor(x/.17);float h=h1(vec2(it,row+sd*7.));vec3 c=mix(vec3(.62,.16,.10),vec3(.10,.26,.44),step(.35,h));c=mix(c,vec3(.72,.60,.30),step(.6,h));c=mix(c,vec3(.75,.74,.70),step(.82,h));float g=step(f,.30+.5*h1(vec2(it+3.,row)))*step(.02,fract(x/.17))*step(fract(x/.17),.9);c=mix(vec3(.10,.085,.07),c*(.55+.45*f),g);return mix(c,vec3(.30,.20,.12),step(f,.07));}
vec3 room(){vec3 V=normalize(vWp-cameraPosition),n=normalize(vWn),t=normalize(cross(vec3(0.,1.,0.),n));bool hs=vL.b<0.;vec3 S=hs?vec3(3.6,2.75,4.2):vec3(4.7,3.35,6.5);float px=dot(vWp,t);float ce=floor(px/S.x),sd=h1(vec2(ce,floor(vWp.y/3.3)+floor(dot(vWp,n))));vec3 p=vec3(px-ce*S.x,vU.y+(hs?.85:.45),0.),d=vec3(dot(V,t),V.y,max(-dot(V,n),.03));
 vec3 e=vec3((d.x>0.?S.x-p.x:-p.x)/(abs(d.x)<1e-4?1e-4:d.x),(d.y>0.?S.y-p.y:-p.y)/(abs(d.y)<1e-4?1e-4:d.y),S.z/d.z);float k=min(e.x,min(e.y,e.z));vec3 q=p+d*k;vec3 w=mix(vec3(.60,.55,.46),vec3(.42,.50,.52),step(.4,sd));w=mix(w,vec3(.66,.44,.32),step(.78,sd));vec3 c;float lamp=0.;
 if(k==e.z){c=w;if(!hs&&q.y<2.35)c=shelf(q.x,q.y,sd);if(hs){vec2 f=abs(q.xy-vec2(S.x*(.3+.4*sd),1.55));if(f.x<.42&&f.y<.30)c=f.x>.37||f.y>.25?vec3(.12,.08,.05):mix(vec3(.3,.42,.5),vec3(.5,.4,.25),smoothstep(-.3,.3,q.y-1.55));}}
 else if(k==e.x){c=w*.84;if(!hs&&sd>.3&&q.y<2.1)c=shelf(q.z,q.y,sd+1.)*.9;}
 else if(d.y<0.){float b=floor(q.x/.16);c=vec3(.34,.22,.13)*(.75+.4*h1(vec2(b,floor(q.z/1.3+b*.37))));}
 else{c=vec3(.62,.61,.58);vec2 g=abs(fract(vec2(q.x/S.x,q.z/2.1))-.5);lamp=step(g.x,.16)*step(g.y,.14);}
 // a counter, a table or a sofa in the middle of the room
 float zt=hs?2.2:2.0;vec3 m=p+d*(zt/d.z);float x0=S.x*(.18+.3*sd),x1=x0+S.x*.42,tp=hs?.78:.98;if(zt/d.z<k&&m.x>x0&&m.x<x1&&m.y<tp&&m.y>0.){c=mix(vec3(.36,.22,.12),vec3(.20,.24,.28),step(.5,sd))*(m.y>tp-.06?1.5:.85+.15*step(.5,fract(m.x*1.6)));q=m;}
 float on=step(.4,vL.r);float day=.30*exp(-q.z*.26)*(.55+.45*clamp(q.y/2.,0.,1.))*(1.-night),nt=night*(on*(.62+.5*sd)*(1.-.09*q.z)+.012);float bl=hs?step(h1(vec2(ce,floor(vWp.y/2.9)+9.)),.38):0.;
 vec3 o=c*(day+on*(1.-night)*.10+nt*vec3(1.05,.78,.48))+lamp*on*vec3(1.,.86,.62)*(.35+1.3*night);
 if(hs){float u=fract(vU.y/.055);vec3 b=vec3(.74,.72,.66)*(.62+.38*u);o=mix(o,b*(.34*(1.-night)+on*night*vec3(.75,.50,.26)+.01),bl);}
 return o;}`).replace("#include <map_fragment>","").replace("#include <color_fragment>","diffuseColor.rgb*=vec3(.012,.015,.019);").replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=room();")},L},h={side:o({map:r.side,normalMap:r.sideN,roughness:.78,envMapIntensity:.7}),roof:o({map:r.roof,normalMap:r.roofN,roughness:.95,envMapIntensity:.4}),brick:o({map:r.brick,normalMap:r.brickN,roughness:.9,envMapIntensity:.5}),plas:o({map:r.plas,roughness:.9,envMapIntensity:.6}),conc:o({map:r.conc,normalMap:r.concN,roughness:.88}),trim:o({roughness:.6,envMapIntensity:.7}),metal:o({roughness:.42,metalness:.75}),win:c({roughness:.05,metalness:0,envMapIntensity:2}),shop:xe({map:a,roughness:.75}),sign:xe({map:l,alphaTest:.5,roughness:.45,metalness:0}),pave:n.pave,road:n.road,lawn:n.lawn};h.sign.onBeforeCompile=x=>{Object.assign(x.uniforms,Xe),x.fragmentShader=x.fragmentShader.replace("#include <common>",`#include <common>
uniform float night;`).replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=diffuseColor.rgb*night*.10;")};const u=new pf(h,230),f=(x,L,R,D)=>{const U=Math.cos(R),F=Math.sin(R),P=(E,b,G)=>[x+E*U+G*F,D+b,L-E*F+G*U];return{P,q:(E,b,G,X,z,K)=>u.quad(E,P(...b),P(...G),P(...X),P(...z),K),t:(E,b,G,X,z)=>u.tri(E,P(...b),P(...G),P(...X),z),box:(E,b,G,X,z,K,j,it={})=>{const ot=P(b,G,X);u.box(E,ot[0],ot[1],ot[2],z,K,j,{r:R,...it})}}},d=[.1,.1,.1],g=()=>s()<.42?[.75+s()*.35,.75+s()*.3,-.7-s()*.3]:[.03,.03,-.04],v=(x,L,R,D,U,F,P={})=>{const E=P.fr||[.86,.85,.82],b=.09;x.q("win",[L-U/2,R,D+.02],[L+U/2,R,D+.02],[L+U/2,R+F,D+.02],[L-U/2,R+F,D+.02],{c:P.lit||g()});const G=.085,X="trim",z={c:E,f:"XxZYy"};if(x.box(X,L,R-G,D+b/2,U+2*G,G,b+.05,z),x.box(X,L,R+F,D+b/2,U+2*G,G*1.2,b+.03,z),x.box(X,L-U/2-G/2,R,D+b/2,G,F,b,z),x.box(X,L+U/2+G/2,R,D+b/2,G,F,b,z),P.mull!==0&&(x.box(X,L,R+F/2-.02,D+.04,U,.045,.05,z),U>1.3&&x.box(X,L,R,D+.04,.045,F,.05,z)),P.shut)for(const K of[-1,1])x.box(X,L+K*(U/2+.32),R-.02,D+.025,.38,F+.04,.05,{c:P.shut,f:"XxZY"})},p=(x,L,R,D,U,F,P,E,b,G,X="side")=>{const z=(D+U)/2,K=P/((U-D)/2),j=E,it=F-j*K,ot=.16;x.q("roof",[L-j,it,U+j],[R+j,it,U+j],[R+j,F+P,z],[L-j,F+P,z],{c:b,s:2}),x.q("roof",[R+j,it,D-j],[L-j,it,D-j],[L-j,F+P,z],[R+j,F+P,z],{c:b,s:2});for(const[_t,Ct]of[[R,1],[L,-1]]){const at=[[_t,F,U],[_t,F,D],[_t,F+P,z]];Ct>0?x.t(X,at[0],at[1],at[2],{c:G,s:1.6}):x.t(X,at[1],at[0],at[2],{c:G,s:1.6});const zt=_t+Ct*j;for(const[At,Ut]of[[U+j,z],[D-j,z]]){const Et=[zt,it-ot,At],gt=[zt,F+P-ot,Ut],yt=[zt,F+P,Ut],Ft=[zt,it,At];Ct>0==At>z?x.q("trim",Et,gt,yt,Ft,{c:[.85,.84,.81]}):x.q("trim",gt,Et,Ft,yt,{c:[.85,.84,.81]})}}x.q("trim",[L-j,it-ot,U+j],[R+j,it-ot,U+j],[R+j,it,U+j],[L-j,it,U+j],{c:[.88,.87,.84]}),x.q("trim",[R+j,it-ot,D-j],[L-j,it-ot,D-j],[L-j,it,D-j],[R+j,it,D-j],{c:[.88,.87,.84]}),x.q("trim",[L-j,it-ot+.02,D-j],[R+j,it-ot+.02,D-j],[R+j,it-ot+.02,U+j],[L-j,it-ot+.02,U+j],{c:[.7,.69,.66]})},m=(x,L,R,D,U,F,P,E,b,G,X="side")=>{const z=(L+R)/2,K=P/((R-L)/2),j=E,it=F-j*K,ot=.16;x.q("roof",[R+j,it,U+j],[R+j,it,D-j],[z,F+P,D-j],[z,F+P,U+j],{c:b,s:2}),x.q("roof",[L-j,it,D-j],[L-j,it,U+j],[z,F+P,U+j],[z,F+P,D-j],{c:b,s:2}),x.t(X,[L,F,U],[R,F,U],[z,F+P,U],{c:G,s:1.6}),x.t(X,[R,F,D],[L,F,D],[z,F+P,D],{c:G,s:1.6});const _t=U+j,Ct=[.88,.87,.84];x.q("trim",[L-j,it-ot,_t],[z,F+P-ot,_t],[z,F+P,_t],[L-j,it,_t],{c:Ct}),x.q("trim",[z,F+P-ot,_t],[R+j,it-ot,_t],[R+j,it,_t],[z,F+P,_t],{c:Ct}),x.q("trim",[R+j,it-ot,_t],[R+j,it-ot,D-j],[R+j,it,D-j],[R+j,it,_t],{c:Ct}),x.q("trim",[L-j,it-ot,D-j],[L-j,it-ot,_t],[L-j,it,_t],[L-j,it,D-j],{c:Ct})},_=["#e9e4d6","#c9d3d6","#b9c4b0","#d9c9a8","#a9b7c6","#efeeea","#c3b2a0","#8fa3a8","#d8d2c6"].map(De),M=["#5b5753","#4a4642","#6b5a4c","#3f4448","#574b45"].map(De),y=["#8c2a22","#1f3f5c","#24483a","#5b3a1e","#c49a2a"].map(De),C=["#22303a","#2c3b30","#4a2320","#2a2a2e"].map(De),A=x=>x[Math.floor(s()*x.length)],w=[],N=(x,L,R)=>w.every(D=>Math.hypot(D[0]-x,D[1]-L)>D[2]+R);function S(x,L,R,D){const U=Math.min(ss(x,L)+.18,.1+Jt(x,L)),F=f(x,L,R,U),P=9.5+s()*3.5,E=8.2+s()*1.6,b=s()<.55?2:1,G=2.85*b+.25,X=A(_),z=A(M),K=s()<.6?A(C):null,j=s()<.5?-1:1,it=6.2,ot=7,_t=s()<.22;w.push([x,L,9]);const Ct=_t?"brick":"side",at=_t?A([[1,1,1],[1.15,1.05,.95],[.85,.8,.82]]):X,zt=_t?1.35:1.6;F.box("conc",0,-.5,0,P+.1,.62,E+.1,{c:[.7,.69,.66],f:"XxZz",s:2}),F.box(Ct,0,.12,0,P,G-.12,E,{c:at,f:"XxZz",s:zt});for(const Tt of[-P/2,P/2])for(const Rt of[E/2,-E/2])F.box("trim",Tt,.12,Rt,.16,G-.12,.16,{c:[.9,.89,.86],f:"XxZz"});s()<.6?p(F,-P/2,P/2,-E/2,E/2,G,2+s()*.9,.42,z,at,Ct):m(F,-P/2,P/2,-E/2,E/2,G,2.7+s()*.8,.42,z,at,Ct);const At=j*(P/2+it/2-.02),Ut=E/2-ot/2+1.1;F.box("conc",At,-.5,Ut,it,.62,ot,{c:[.7,.69,.66],f:"XxZz",s:2}),F.box(Ct,At,.12,Ut,it,2.7,ot,{c:at,f:"XxZz",s:zt}),m(F,At-it/2,At+it/2,Ut-ot/2,Ut+ot/2,2.82,1.75,.38,z,at,Ct);const Et=Ut+ot/2;F.box("trim",At,.1,Et+.02,4.98,2.24,.08,{c:[.93,.92,.9]});for(let Tt=0;Tt<4;Tt++)for(let Rt=0;Rt<4;Rt++){const jt=At-1.83+Rt*1.22,ae=.16+Tt*.54;Tt==3?F.q("win",[jt-.5,ae+.06,Et+.065],[jt+.5,ae+.06,Et+.065],[jt+.5,ae+.42,Et+.065],[jt-.5,ae+.42,Et+.065],{c:d}):F.box("trim",jt,ae+.05,Et+.066,1.02,.4,.02,{c:[.84,.83,.81],f:"XxZYy"})}for(const Tt of[-1,1])F.box("metal",At+Tt*2.85,1.75,Et+.07,.14,.28,.14,{c:[.12,.12,.12]});const gt=j*-P*.02,yt=E/2;F.box("trim",gt,.12,yt+.01,1,2.12,.07,{c:A(y)}),F.box("trim",gt,.12,yt,1.28,2.28,.05,{c:[.93,.92,.9]}),F.q("win",[gt-.22,1.5,yt+.05],[gt+.22,1.5,yt+.05],[gt+.22,2,yt+.05],[gt-.22,2,yt+.05],{c:[.8,.75,.6]});const Ft=s()<.5?P*.9:3.4,Qt=Ft>4?-j*0:gt;F.box("conc",Qt,-.3,yt+1.05,Ft,.42,2.1,{c:[.8,.79,.76],s:2}),F.box("conc",gt,-.3,yt+2.25,1.6,.24,.34,{c:[.78,.77,.74]});const Gt=2.5;for(let Tt=0,Rt=Ft>4?4:2;Tt<Rt;Tt++)F.box("trim",Qt-Ft/2+.14+Tt*(Ft-.28)/(Rt-1),.12,yt+1.95,.15,Gt-.12,.15,{c:[.93,.92,.9]});F.box("trim",Qt,Gt,yt+1.05,Ft+.2,.2,2.2,{c:[.9,.89,.86]}),F.q("roof",[Qt-Ft/2-.2,Gt+.2,yt+2.3],[Qt+Ft/2+.2,Gt+.2,yt+2.3],[Qt+Ft/2+.2,Gt+.75,yt],[Qt-Ft/2-.2,Gt+.75,yt],{c:z,s:2});for(let Tt=0;Tt<b;Tt++)for(const Rt of[-P*.33,P*.33])Tt==0&&Math.abs(Rt-gt)<1.4||v(F,Rt,Tt*2.85+(Tt?.72:.85),yt,1.35,1.4,{shut:K});b>1&&v(F,gt,3.6,yt,1,1.35,{shut:K});{const Tt=f(...(Rt=>[Rt[0],Rt[2]])(F.P(0,0,0)),R+Math.PI,U);for(let Rt=0;Rt<b;Rt++)for(const jt of[-P*.3,P*.3])v(Tt,jt,Rt*2.85+.8,E/2,1.2,1.35)}for(const Tt of[-1,1])if(Tt!=j){const Rt=f(...(jt=>[jt[0],jt[2]])(F.P(0,0,0)),R+Tt*Math.PI/2,U);for(let jt=0;jt<b;jt++)v(Rt,0,jt*2.85+.85,P/2,1.1,1.3)}s()<.5&&F.box("brick",-j*(P/2-.9),G-.2,-1,.8,3.6,.6,{s:1.35});const wt=D-Et-1.05;for(const[Tt,Rt,jt,ae,Oe]of[[At,5.2,Et,wt,"pave"],[gt,1.2,yt+2.4,D-yt-3.5,"pave"]]){const Ge=Math.max(2,Math.round(ae/3));for(let ue=0;ue<Ge;ue++){const Fe=jt+ae*ue/Ge,un=jt+ae*(ue+1)/Ge,Gi=$r=>{const Vi=F.P(Tt,0,$r);return $r<jt+.1?.1-0:dn(Vi[0],Vi[2])+.035-U};F.q(Oe,[Tt-Rt/2,Gi(un),un],[Tt+Rt/2,Gi(un),un],[Tt+Rt/2,Gi(Fe),Fe],[Tt-Rt/2,Gi(Fe),Fe])}}{const Tt=D-1.05,Rt=D+2;F.q("pave",[At-2.9,.012+.02-U+Jt(x,L),Rt],[At+2.9,.032-U+Jt(x,L),Rt],[At+2.6,.215-U+Jt(x,L),Tt],[At-2.6,.215-U+Jt(x,L),Tt])}const q=F.P(At+j*3.6,0,D+1.2);u.box("trim",q[0],q[1]-.1,q[2],.1,1.15,.1,{c:[.35,.25,.16],r:R}),u.box("trim",q[0],q[1]+1,q[2],.24,.26,.5,{c:A(y),r:R});const Dt=F.P(0,0,0),It=F.P(At,0,Ut);Wn(Dt[0],Dt[2],P/2,E/2,R),Wn(It[0],It[2],it/2,ot/2,R);for(const Tt of[-P*.36,-P*.2,P*.2,P*.36]){if(Math.abs(Tt-gt)<1.2||Ft>4)continue;const Rt=F.P(Tt,0,yt+.75);T.push([Rt[0],U,Rt[2],.5+s()*.25])}if(Ft>4)for(const Tt of[-P*.38,-P*.22,P*.24,P*.4]){if(Math.abs(Tt-gt)<1.1)continue;const Rt=F.P(Tt,0,yt+2.7);T.push([Rt[0],U-.05,Rt[2],.5+s()*.25])}return{gx:At,gv:Et,F}}const T=[],k=[];function B(x,L,R,D,U,F,P=15){const E=f(x,L,R,.17),b=s()<.62?"brick":"plas",G=b=="brick"?A([[1,1,1],[.8,.72,.7],[1.35,1.2,1],[1.1,.92,.84]]):A(["#d9cdb8","#b8bfc0","#cfae8c","#e6e0d2","#9fb0a8"].map(De)),X=4.1,z=X+U*3.5+.5,K=b=="brick"?1.35:2.4,j=A(["#e8e2d4","#cfc7b6","#55504a"].map(De));w.push([x,L,Math.min(D,P)/2]),E.box(b,0,X,-P/2,D,z-X,P,{c:G,f:"XxZz",s:K}),E.box(b,0,0,-P/2-.2,D,X,P-.4,{c:G,f:"Xxz",s:K}),E.q("conc",[-D/2,z-.35,0],[D/2,z-.35,0],[D/2,z-.35,-P],[-D/2,z-.35,-P],{c:[.55,.54,.52],s:3}),E.box("trim",0,z-.55,.1,D+.1,.18,.3,{c:j}),E.box("trim",0,z-.37,.2,D+.2,.24,.5,{c:j});for(let gt=-D/2+.3;gt<D/2-.2;gt+=.62)E.box("trim",gt,z-.82,.09,.15,.28,.2,{c:j,f:"XxZy"});E.box(b,0,z-.13,-P/2,D,.28,P,{c:G,f:"XxZzY",s:K});const it=Math.max(2,Math.round(D/2.9));for(let gt=0;gt<U;gt++)for(let yt=0;yt<it;yt++){const Ft=-D/2+D*(yt+.5)/it,Qt=X+.75+gt*3.5;v(E,Ft,Qt,0,1.25,1.95,{fr:j}),E.box("conc",Ft,Qt-.22,.1,1.65,.16,.24,{c:[.82,.8,.76]}),E.box("conc",Ft,Qt+2.04,.05,1.6,.24,.14,{c:[.82,.8,.76]})}E.box("trim",0,0,-.32,D,.45,.12,{c:De("#33302c"),f:"Z"});const ot=(F%3-1)*D*.26;E.q("win",[-D/2+.35,.45,-.28],[D/2-.35,.45,-.28],[D/2-.35,3,-.28],[-D/2+.35,3,-.28],{c:[1,.92,.8]});const _t=Math.max(3,Math.round(D/2));for(let gt=0;gt<=_t;gt++)E.box("metal",-D/2+.35+(D-.7)*gt/_t,.4,-.26,.08,2.65,.1,{c:[.16,.15,.14],f:"XxZ"});E.box("metal",0,2.42,-.25,D-.7,.07,.08,{c:[.16,.15,.14],f:"ZYy"}),E.box("trim",ot,0,-.24,1.15,2.42,.09,{c:A(y)}),E.q("win",[ot-.4,.5,-.185],[ot+.4,.5,-.185],[ot+.4,2.2,-.185],[ot-.4,2.2,-.185],{c:[1,.9,.75]});for(const gt of[-1,1])E.box(b,gt*(D/2-.18),0,-.16,.36,X,.34,{c:G,f:"XxZ",s:K});E.box("trim",0,3.02,-.1,D,1.12,.24,{c:De("#2a2724"),f:"ZYy"});const Ct=F%20,at=Ct%4/4,zt=1-(Ct/4|0)/5,At=Math.min(D*.72,6.4),Ut=At/4;if(E.q("shop",[-At/2,3.12,.05],[At/2,3.12,.05],[At/2,3.12+Math.min(.85,Ut),.05],[-At/2,3.12+Math.min(.85,Ut),.05],{uv:[at,zt-.1,at+.25,zt]}),F%2==0){const gt=D-.8;E.q("shop",[-gt/2,2.62,1.35],[gt/2,2.62,1.35],[gt/2,3.06,.04],[-gt/2,3.06,.04],{uv:[at,zt-.2,at+.25,zt-.1]}),E.q("shop",[gt/2,2.62,1.35],[-gt/2,2.62,1.35],[-gt/2,3.06,.04],[gt/2,3.06,.04],{uv:[at,zt-.2,at+.25,zt-.1]}),E.q("shop",[-gt/2,2.4,1.36],[gt/2,2.4,1.36],[gt/2,2.62,1.35],[-gt/2,2.62,1.35],{uv:[at,zt-.2,at+.25,zt-.185]})}const Et=E.P(0,0,-P/2);Wn(Et[0],Et[2],D/2,P/2,R)}let Y=0;for(let x=0;x<4;x++)for(const L of[-1,1]){let R=-280+x*140+13.5;const D=R+140-27;for(;R<D-6;){let U=9+s()*5;D-R-U<7&&(U=D-R);const F=1+Math.floor(s()*2.3);B(R+U/2,L*(7.4+3.25),L>0?Math.PI:0,U,F,Y++),R+=U+.02}u.quad("pave",[-280+x*140+8.2,.135,L>0?46:-13],[-280+x*140+131.8,.135,L>0?46:-13],[-280+x*140+131.8,.135,L>0?13:-46],[-280+x*140+8.2,.135,L>0?13:-46])}const I=(x,L,R,D,U,F=13.5)=>{const P=x.line;for(let E=R;E<=D;E+=U*(1+(s()-.5)*.08)){const b=P.at(E),G=x.hw+3.05+F,X=b.x-b.dz*L*G,z=b.z+b.dx*L*G,K=Math.atan2(b.dz*L,-b.dx*L);let j=N(X,z,8.5);for(const[it,ot]of[[-9,-7],[9,-7],[-9,6],[9,6],[15,0],[-15,0]]){const _t=X+it*Math.cos(K)+ot*Math.sin(K),Ct=z-it*Math.sin(K)+ot*Math.cos(K);(ri(_t,Ct,20)<5||ir(_t,Ct,6))&&(j=!1)}if(j){const it=S(X,z,K,F);if(s()<.6){const ot=it.F.P(it.gx+(s()<.5?-1.2:1.2),0,it.gv+3.4);k.push({x:ot[0],z:ot[2],a:K+(s()<.5?0:Math.PI),y:dn(ot[0],ot[2])+.04})}}}};for(const x of _e)x.name=="North St"&&(I(x,-1,22,x.len-18,25),I(x,1,22,x.len-18,25)),x.name=="Elm St"&&(I(x,1,20,x.len-16,24),I(x,-1,20,x.len-16,24)),x.name=="Oak Dr"&&(I(x,1,24,x.len-18,25),I(x,-1,24,x.len-18,25)),x.name=="Willow Loop"&&(I(x,1,26,x.len-20,26),I(x,-1,30,x.len-24,27)),(x.name=="Center Ave"||x.name=="Orchard Ave")&&x.k=="res"&&(I(x,1,34,x.len-24,25),I(x,-1,34,x.len-24,25)),x.name=="Mill St"&&(I(x,-1,30,x.len-22,26),I(x,1,30,x.len-22,30));{const x=f(74,-286,0,.02),L=104,R=42,D=8;w.push([74,-300,55]),x.box("plas",0,0,-R/2,L,D,R,{c:De("#d8cfbd"),f:"XxZz",s:3}),x.box("brick",0,0,-R/2+.02,L+.1,1.4,R+.1,{f:"XxZz",s:1.35}),x.q("conc",[-L/2,D-.5,0],[L/2,D-.5,0],[L/2,D-.5,-R],[-L/2,D-.5,-R],{c:[.6,.6,.6],s:4}),x.box("trim",0,D,-R/2,L+.3,.4,R+.3,{c:De("#5b5349")}),x.box("plas",0,0,1.6,30,10.5,3.2,{c:De("#2f5a3f"),f:"XxZY",s:3}),x.box("trim",0,10.5,1.6,30.6,.4,3.6,{c:[.9,.89,.86]});for(let U=-6;U<=6;U++)x.q("win",[U*2-1,.3,3.22],[U*2+1,.3,3.22],[U*2+1,3.8,3.22],[U*2-1,3.8,3.22],{c:[1.1,1.1,1]}),x.box("metal",U*2-1,0,3.25,.1,3.9,.1,{c:[.8,.8,.8],f:"XxZ"});x.box("conc",0,-.2,6,L,.35,6,{c:[.8,.79,.77],s:3}),ji.push({t:["GREENLEAF MARKET"],x:74,z:-282.72,y:5.6,w:24,h:3.2,a:0,bg:"#2f5a3f",nop:1}),Wn(74,-304,L/2,R/2,0)}{const x=f(320,24,0,.03);x.box("trim",0,4.6,0,17,.75,9,{c:[.95,.95,.94]}),x.box("trim",0,4.72,0,17.08,.34,9.08,{c:De("#c4461f")});for(const R of[-5.5,5.5])for(const D of[0]){x.box("metal",R,0,D,.35,4.6,.35,{c:[.8,.8,.8]}),x.box("conc",R,0,D,1.3,.16,4.6,{c:[.8,.79,.76],s:2});for(const F of[-1.1,1.1]){x.box("trim",R,.16,D+F,.75,1.75,.95,{c:[.93,.93,.93]}),x.box("trim",R,1.9,D+F,.78,.28,.98,{c:De("#c4461f")});for(const P of[-1,1])f(...(b=>[b[0],b[2]])(x.P(R,0,D+F)),P*Math.PI/2,.03).q("win",[-.28,1.15,.385],[.28,1.15,.385],[.28,1.6,.385],[-.28,1.6,.385],{c:[.5,.8,.7]})}const U=x.P(R,0,D);Wn(U[0],U[2],.6,2.2,0)}const L=f(320,57,Math.PI,.05);L.box("brick",0,0,-4,16,3.8,8,{c:[1.3,1.2,1.05],f:"XxZz",s:1.35}),L.box("trim",0,3.8,-4,16.5,.6,8.5,{c:De("#c4461f")}),L.q("win",[-7,.5,.03],[7,.5,.03],[7,3,.03],[-7,3,.03],{c:[1.1,1.05,.9]});for(let R=-3;R<=3;R++)L.box("metal",R*2.33,.4,.05,.09,2.7,.08,{c:[.85,.85,.85],f:"XxZ"});Wn(320,61,8,4,0),w.push([320,40,26]),ji.push({t:["MILE FUEL","3.19"],x:303,z:8.6,y:5.2,w:3.4,h:2.6,a:0,bg:"#c4461f",two:1})}{const x=f(-318,70,Math.PI/2,.02);w.push([-326,70,42]),x.box("brick",0,0,-9,66,7.4,18,{f:"XxZz",s:1.35}),x.q("conc",[-33,7,0],[33,7,0],[33,7,-18],[-33,7,-18],{c:[.6,.6,.6],s:4}),x.box("conc",0,7.4,-9,66.6,.4,18.6,{c:[.85,.83,.78],s:3}),x.box("brick",0,0,1.5,12,8.6,3,{f:"XxZ",s:1.35}),x.box("conc",0,8.6,1.5,12.6,.4,3.5,{c:[.85,.83,.78],s:3});for(let R=0;R<2;R++)for(let D=0;D<14;D++){const U=-30.5+D*4.7;Math.abs(U)<7||v(x,U,1+R*3.5,0,2.8,1.9,{lit:s()<.2?[.9,.9,.8]:[.03,.03,.04]})}x.q("win",[-3,.1,3.03],[3,.1,3.03],[3,3.1,3.03],[-3,3.1,3.03],{c:[.9,.9,.8]});for(let R=-2;R<=2;R++)x.box("trim",R*1.5,0,3.05,.1,3.2,.1,{c:[.9,.9,.9],f:"XxZ"});ji.push({t:["MAPLE HOLLOW SCHOOL"],x:-314.9,z:70,y:6.6,w:10.5,h:1.2,a:Math.PI/2,bg:"#5b2a22",nop:1}),Wn(-327,70,9,33,0);const L=x.P(12,0,12);u.box("metal",L[0],0,L[2],.12,11,.12,{c:[.8,.8,.82]}),eu.push([L[0],10.2,L[2]]),u.quad("pave",[-315,.1,76],[-287.4,.17,76],[-287.4,.17,64],[-315,.1,64])}{const x=f(60,352,0,0);if(ri(60,352,40)>14){w.push([60,350,15]),x.box("side",0,0,-9,10,6,18,{c:[.95,.95,.94],f:"XxZz",s:1.6}),m(x,-5,5,-18,0,6,4.4,.4,De("#4a4642"),[.95,.95,.94]),x.box("side",0,0,1.6,3.6,10.5,3.2,{c:[.95,.95,.94],f:"XxZz",s:1.6});const L=[[-1.9,10.5,3.3],[1.9,10.5,3.3],[1.9,10.5,-.1],[-1.9,10.5,-.1]];for(let R=0;R<4;R++)x.t("roof",L[R],L[(R+1)%4],[0,17,1.6],{c:De("#4a4642"),s:2});v(x,0,5.2,3.2,1,2.2),x.box("trim",0,.1,3.22,1.6,2.6,.08,{c:De("#5b2a22")}),Wn(60,343,5,9,0)}}const V=(x,L,R,D,U,F,P,E,b=20,G=1)=>{for(let X=0;X<b;X++){const z=X/b*6.28319,K=(X+1)/b*6.28319,j=(it,ot,_t)=>[L+Math.sin(it)*ot,_t,D+Math.cos(it)*ot];u.quad(x,j(z,U,R),j(K,U,R),j(K,F,R+P),j(z,F,R+P),{c:E,s:2}),G&&F>0&&u.tri(x,j(z,F,R+P),j(K,F,R+P),[L,R+P,D],{c:E,s:2})}};{const R=Jt(-372,214);for(let U=0;U<6;U++){const F=U/6*6.283;V("metal",-372+Math.sin(F)*4.6,R-1,214+Math.cos(F)*4.6,.28,.28,23,[.75,.8,.82],8,0)}V("metal",-372,R-1,214,.7,.7,24,[.75,.8,.82],12,0);const D=[.72,.8,.84];V("metal",-372,R+21,214,1.5,6.2,3,D,28,0),V("metal",-372,R+24,214,6.2,6.2,5.5,D,28,0),V("metal",-372,R+29.5,214,6.2,0,2.6,D,28,0),ji.push({t:["MAPLE HOLLOW"],x:-372+6.3,z:214,y:R+26.7,w:9,h:1.9,a:Math.PI/2,bg:"#7a8f9a",nop:1,bend:6.32}),In(-372,214,5)}function Z(x,L,R){const D=ss(x,L),U=f(x,L,R,D-.2),F=De("#8c2f26");w.push([x,L,15]),U.box("side",0,0,-9,12,4.6,18,{c:F,f:"XxZz",s:1.6});for(const E of[-1,1]){const b=[[E*6.4,4.3],[E*4.2,7.4],[0,9]];for(let G=0;G<2;G++){const X=b[G],z=b[G+1];E>0?U.q("roof",[X[0],X[1],.5],[X[0],X[1],-18.5],[z[0],z[1],-18.5],[z[0],z[1],.5],{c:[.62,.62,.62],s:2}):U.q("roof",[X[0],X[1],-18.5],[X[0],X[1],.5],[z[0],z[1],.5],[z[0],z[1],-18.5],{c:[.62,.62,.62],s:2})}}for(const[E,b]of[[0,1],[-18,-1]]){const G=[[-6,4.6],[6,4.6],[4.15,7.35],[0,8.95],[-4.15,7.35]];for(let X=1;X<4;X++){const z=[...G[0],E],K=[...G[X],E],j=[...G[X+1],E];b>0?U.t("side",z,K,j,{c:F,s:1.6}):U.t("side",K,z,j,{c:F,s:1.6})}}U.box("trim",0,.1,.04,4.4,3.7,.06,{c:De("#7a261f")});for(const[E,b,G,X]of[[-2.2,.2,3.8,.1],[2.2,.2,3.8,.1],[0,.2,3.8,.1]])U.box("trim",E,X,.08,b,G,.05,{c:[.93,.92,.9]});U.box("trim",0,3.75,.08,4.6,.2,.05,{c:[.93,.92,.9]}),v(U,0,5.6,0,1.2,1.2,{fr:[.93,.92,.9]});const P=U.P(9.5,0,-6);V("metal",P[0],D-.3,P[2],2.5,2.5,11,[.8,.82,.84],20,0),V("metal",P[0],D+10.7,P[2],2.5,0,1.5,[.7,.72,.74],20,0),Wn(...(E=>[E[0],E[2]])(U.P(0,0,-9)),6,9,R),In(P[0],P[2],2.6)}const Q=_e.find(x=>x.name=="County Rd 12"&&x.len>2e3);for(const[x,L,R]of[[300,1,1],[620,-1,1],[980,1,0],[1210,-1,1],[1500,1,1],[1790,-1,0],[1960,1,1]]){const D=Q.line.at(x),U=48,F=D.x-D.dz*L*U,P=D.z+D.dx*L*U,E=Math.atan2(D.dz*L,-D.dx*L);if(Z(F,P,E+.2),R){const G=Q.line.at(x+42),X=G.x-G.dz*L*34,z=G.z+G.dx*L*34;ss(X,z),N(X,z,9)&&nt(X,z,E)}}function nt(x,L,R){const D=ss(x,L),U=f(x,L,R,D),F=11,P=8,E=5.9,b=[.95,.95,.93],G=A(M);w.push([x,L,10]),U.box("conc",0,-.6,0,F+.1,.8,P+.1,{c:[.7,.69,.66],f:"XxZz",s:2}),U.box("side",0,.2,0,F,E-.2,P,{c:b,f:"XxZz",s:1.6}),p(U,-F/2,F/2,-P/2,P/2,E,3,.45,G,b);for(let X=0;X<2;X++)for(const z of[-3.6,0,3.6])!X&&!z||v(U,z,.95+X*2.85,P/2,1.2,1.5,{shut:De("#2c3b30")});U.box("trim",0,.2,P/2+.02,1,2.1,.08,{c:A(y)}),U.box("conc",0,-.4,P/2+1.2,F,.6,2.4,{c:[.78,.77,.74],s:2});for(let X=0;X<5;X++)U.box("trim",-F/2+.2+X*(F-.4)/4,.2,P/2+2.2,.16,2.4,.16,{c:b});U.q("roof",[-F/2-.3,2.6,P/2+2.7],[F/2+.3,2.6,P/2+2.7],[F/2+.3,3.2,P/2],[-F/2-.3,3.2,P/2],{c:G,s:2}),U.box("trim",0,2.42,P/2+1.3,F+.4,.18,2.5,{c:b}),Wn(x,L,F/2,P/2,R)}const pt=(x,L,R,D=dn(x,L))=>(u.box("metal",x,D-.3,L,.07,R+.3,.07,{c:[.52,.54,.55]}),D),lt=(x,L,R,D,U,F,P)=>{const E=xf[x],b=Math.atan2(-D,-U),G=f(L,R,b,0);G.q("sign",[-P/2,F-P/2,.06],[P/2,F-P/2,.06],[P/2,F+P/2,.06],[-P/2,F+P/2,.06],{uv:E.u});const X=P*(x=="stop"?.4:x[0]=="s"&&x.length<4?.37:.36);x!="buck"&&x!="yield"&&G.q("trim",[X,F-X,.05],[-X,F-X,.05],[-X,F+X,.05],[X,F+X,.05],{c:[.42,.43,.44]})},dt=(x,L,R,D=1)=>{const U=x.line.at(L>0?R:x.len-R),F=U.dx*L,P=U.dz*L,E=x.hw+D;return{x:U.x-P*E,z:U.z+F*E,dx:F,dz:P}},ut=(x,L,R,D,U=2.5,F=.85,P=1.05)=>{const E=dt(x,L,R,P),b=pt(E.x,E.z,U+.3);return lt(D,E.x,E.z,E.dx,E.dz,b+U,F),In(E.x,E.z,.09,{soft:1}),E};for(const x of Bn){const L=x.e;if(L.k=="drv")continue;const R=x.to.legs.find(F=>F.e===L&&(F.end?1:-1)==x.d);if(x.to.box&&R&&R.stops&&x.to.ctl!="light"){const F=ut(L,x.d,L.len-R.stop+.6,"stop",2.35,.95,.75);x.to.ctl=="all"&&lt("allway",F.x,F.z,F.dx,F.dz,dn(F.x,F.z)+1.72,.5)}const D=x.from.legs.find(F=>F.e===L),U=(D&&D.trim||0)+18;if(L.len>70&&L.k!="ramp")for(let F=U;F<L.len-60;F+=L.k=="hwy"?900:L.lim>45?800:420)ut(L,x.d,F,"s"+L.lim,2.5,L.k=="hwy"?1.7:1.1,L.k=="hwy"?2.4:1.05);if(L.school&&ut(L,x.d,U+16,"school",2.4,1.15),x.to.ctl=="light"&&L.len>200&&ut(L,x.d,L.len-130,"signal",2.5,1.2),L.k=="cty"||L.k=="riv"){let F=-300;for(let P=60;P<L.len-60;P+=10){const E=L.line.bend(x.d>0?P:L.len-P)*x.d;Math.abs(E)>.0042&&P-F>240&&(F=P,ut(L,x.d,Math.max(20,P-70),E>0?"curveR":"curveL",2.5,1.25))}}}const tt=[];for(const x of We.xs)for(const L of _e){if(!(L.name=="Depot Ave"&&L.b.id=="W")&&L!==Q)continue;let R=0,D=1e9;for(let U=0;U<L.line.n;U++){const F=Math.abs(L.line.z[U]-We.z)+Math.abs(L.line.x[U]-x)*.2;F<D&&(D=F,R=L.line.s[U])}if(!(D>40))for(const U of[1,-1]){const F=U>0?R:L.len-R;F>150&&ut(L,U,F-110,"rradv",2.4,1.1);const P=dt(L,U,F-5.6,1);tt.push({x:P.x,z:P.z,dx:P.dx,dz:P.dz,e:L,d:U,s:F});const E=pt(P.x,P.z,4);lt("buck",P.x,P.z,P.dx,P.dz,E+3.4,1.3),In(P.x,P.z,.12)}}{_e.find(x=>x.name=="Exit 9");for(const x of[-1,1]){const L=2258.2+x*6,R=-588,D=pt(L,R,2.6);lt("dne",L,R,0,-1,D+2.2,1.1);const U=pt(L,-630,2.6);lt("wrong",L,-630,0,-1,U+2.2,1.2)}ut(_e.find(x=>x.name=="I-48 East ramp"),1,300,"merge",2.5,1.25)}ji.push({t:["JUNCTION","INTERSTATE 48"],...dt(Le.J.legs[1].e,1,30,2.4),w:3.6,h:1.9,y:3},{t:["INTERSTATE 48 EAST","RAMP @e"],...dt(_e.find(x=>x.b.id=="W"),1,170,2.4),w:4.6,h:2,y:3.1},{t:["EXIT 9","County Rd 12","1 MILE"],...dt(_e.find(x=>x.a.id=="HA"),1,120,3.2),w:7,h:4.2,y:4.9},{t:["EXIT 9 @ne","County Rd 12","Maple Hollow"],...dt(_e.find(x=>x.a.id=="HA"),1,830,3.4),w:7,h:4.2,y:4.9},{t:["EXIT 9 @ne"],x:2150,z:-744.5,dx:1,dz:0,w:3.2,h:1.6,y:2.6},{t:["Welcome to","MAPLE HOLLOW","Drive like your kids live here"],...dt(Q,-1,2160,3),w:5.2,h:2.7,y:2.6,bg:"#3b2a1a"},{t:["Maple Hollow 1","West @w"],x:2268.6,z:-546,dx:0,dz:-1,w:4,h:1.8,y:2.7});for(const[x,L,R]of[[520,["MILE FUEL","Clean rooms. Hot coffee."],"#c4461f"],[1500,["GREENLEAF MARKET","Fresh every day"],"#2f5a3f"],[1120,["EYES UP","PHONE DOWN"],"#1f3558"]]){const D=dt(Q,1,x,15);ji.push({t:L,...D,w:9.6,h:4.4,y:5.6,bg:R})}for(const x of ji){const L=x.a!==void 0?x.a:Math.atan2(-x.dx,-x.dz),R=x.nop?0:dn(x.x,x.z),D=new Pt(x.bend?new Tn(x.bend,x.bend,x.h,24,1,!0,-x.w/x.bend/2,x.w/x.bend):new tn(x.w,x.h),xe({map:ov(x.t,x.w,x.h,x.bg),roughness:.5}));if(x.bend?D.position.set(x.x-6.3,x.y,x.z):D.position.set(x.x,R+x.y,x.z),D.rotation.y=L,x.nop!==1&&D.position.add(new W(Math.sin(L)*.09,0,Math.cos(L)*.09)),D.material.onBeforeCompile=h.sign.onBeforeCompile,D.updateMatrix(),D.matrixAutoUpdate=!1,i.add(D),!x.nop){const U=f(x.x,x.z,L,R);for(const F of[-1,1]){U.box("metal",F*x.w*.34,-.4,0,.16,x.y+x.h/2+.4,.16,{c:[.5,.52,.53]});const P=U.P(F*x.w*.34,0,0);In(P[0],P[2],.14)}U.q("trim",[x.w/2,x.y-x.h/2,.07],[-x.w/2,x.y-x.h/2,.07],[-x.w/2,x.y+x.h/2,.07],[x.w/2,x.y+x.h/2,.07],{c:[.4,.41,.42]})}}const rt=[],vt=new Tn(.105,.105,.03,16).rotateX(Math.PI/2);for(const x in Le){const L=Le[x];if(L.ctl=="light")for(const R of L.legs){const D=L.legs.find(at=>at!==R&&at.dx*R.dx+at.dz*R.dz<-.7),U=R.e,F=-R.dx,P=-R.dz,E=-P,b=F;let G=0;for(const at of L.legs)Math.abs(at.dx*R.dx+at.dz*R.dz)<.3&&(G=Math.max(G,at.e.hw));const X=G+2.8,z=(D?D.e.hw:U.hw)+2.6,K=L.x+F*X+E*z,j=L.z+P*X+b*z;u.box("metal",K,0,j,.24,6.4,.24,{c:[.42,.44,.45]}),u.box("conc",K,0,j,.6,.35,.6,{c:[.75,.74,.72]}),In(K,j,.22);const it=Math.atan2(R.dx,R.dz),ot=f(L.x+F*X,L.z+P*X,it,0);ot.box("metal",-(z/2)-0,6.05,0,z,.14,.14,{c:[.42,.44,.45]});const _t=(U.n==2?[.5,1.5]:[.5]).map(at=>at*U.lw);U.n==1&&_t.push(z-0),_t.forEach((at,zt)=>{const At=zt&&U.n==1,Ut=At?3:5.25,Et=At?.3:.12;ot.box("trim",-at,Ut,Et,.36,1.08,.22,{c:De("#e0a008")}),ot.box("trim",-at,Ut-.06,Et+.02,.56,1.2,.03,{c:[.03,.03,.03]});for(let gt=0;gt<3;gt++){const yt=Ut+.87-gt*.33;ot.box("trim",-at,yt+.12,Et+.2,.26,.03,.2,{c:[.04,.04,.04]});const Ft=ot.P(-at,yt,Et+.13);rt.push({n:L,l:R,q:gt,p:Ft,a:it})}});const Ct=ot.P(-(z*.62)-.4,5.55,.1);ul.push({x:Ct[0],z:Ct[2],y:5.55,a:it,t:(L.legs.find(at=>Math.abs(at.dx*R.dx+at.dz*R.dz)<.3)||R).e.name})}}const $=new ni(vt,new mn({toneMapped:!1}),rt.length),st=new fe;rt.forEach((x,L)=>{st.makeRotationY(x.a),st.setPosition(x.p[0],x.p[1],x.p[2]),$.setMatrixAt(L,st),$.setColorAt(L,new Wt(.04,.04,.04))}),$.frustumCulled=!1,i.add($);{const x=[...new Set(ul.map(R=>R.t))],L=Fn(1024,64*x.length,(R,D,U)=>{x.forEach((F,P)=>{R.fillStyle="#0b6b3a",R.fillRect(0,P*64,512,64),R.strokeStyle="#fff",R.lineWidth=3,R.strokeRect(4,P*64+4,504,56),R.fillStyle="#fff",R.font="700 40px Overpass,Arial,sans-serif",R.textAlign="center",R.textBaseline="middle",R.fillText(F,256,P*64+34)})});h.names=xe({map:L,roughness:.5});for(const R of ul){const D=x.indexOf(R.t),U=f(R.x,R.z,R.a,R.y);U.q("names",[-.95,0,0],[.95,0,0],[.95,.34,0],[-.95,.34,0],{uv:[0,1-(D+1)/x.length,.5,1-D/x.length]}),U.box("trim",0,0,-.03,1.92,.35,.02,{c:[.4,.4,.4],f:"XxzYy"})}}const mt=[],xt=(x,L,R,D,U)=>{const F=dn(x,L);u.box("metal",x,F,L,.13,D,.13,{c:[.2,.21,.22]});const P=f(x,L,R,F);P.box("metal",0,D-.05,U/2,.08,.08,U,{c:[.2,.21,.22]}),P.box("metal",0,D-.12,U,.28,.1,.62,{c:[.25,.26,.27]});const E=P.P(0,D-.14,U);mt.push(E),In(x,L,.14)};for(const x of _e){if(x.k=="main")for(let L=26;L<x.len-20;L+=31)for(const R of[1,-1]){const D=x.line.at(L+(R>0?0:15)),U=x.hw+.75;xt(D.x-D.dz*R*U,D.z+D.dx*R*U,Math.atan2(D.dz*R,-D.dx*R),6.4,1.8)}if(x.k=="st"||x.k=="stp")for(let L=34;L<x.len-20;L+=44){const R=x.line.at(L),D=x.hw+.8,U=(L/44|0)&1?1:-1;xt(R.x-R.dz*U*D,R.z+R.dx*U*D,Math.atan2(R.dz*U,-R.dx*U),6.2,1.6)}if(x.k=="res")for(let L=30;L<x.len-20;L+=58){const R=x.line.at(L),D=x.hw+.8;xt(R.x-R.dz*D,R.z+R.dx*D,Math.atan2(R.dz,-R.dx),5.6,1.2)}if(x.k=="ramp")for(let L=60;L<x.len-20;L+=60){const R=x.line.at(L),D=x.hw+2.2;xt(R.x-R.dz*D,R.z+R.dx*D,Math.atan2(R.dz,-R.dx),9,2.4)}}for(const[x,L]of[[74,-223],[42,-247],[106,-247],[42,-200],[106,-200]]){u.box("metal",x,0,L,.18,9,.18,{c:[.3,.31,.32]});for(const R of[-1,1])u.box("metal",x+R*.8,8.9,L,1.4,.12,.5,{c:[.3,.31,.32]}),mt.push([x+R*1.1,8.88,L]);In(x,L,.4)}for(const[x,L]of[[343,118],[441,90],[441,190]])u.box("metal",x,0,L,.18,9,.18,{c:[.3,.31,.32]}),u.box("metal",x+(x>400?-.8:.8),8.9,L,1.4,.12,.5,{c:[.3,.31,.32]}),mt.push([x+(x>400?-1.1:1.1),8.88,L]),In(x,L,.4);{const x=new mn({color:16767392,transparent:!0,opacity:0,blending:xl,depthWrite:!1,map:Fn(128,128,U=>{const F=U.createRadialGradient(64,64,0,64,64,64);F.addColorStop(0,"#fff"),F.addColorStop(.35,"#8a8a8a"),F.addColorStop(1,"#000"),U.fillStyle=F,U.fillRect(0,0,128,128)}),polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-6}),L=new tn(1,1).rotateX(-Math.PI/2),R=new ni(L,x,mt.length),D=new ni(new pe(.24,.05,.5),new mn({color:16773327,toneMapped:!1}),mt.length);mt.forEach((U,F)=>{const P=(U[1]-Jt(U[0],U[2]))*3.1;st.makeScale(P,1,P),st.setPosition(U[0],Jt(U[0],U[2])+.05,U[2]),R.setMatrixAt(F,st),st.makeTranslation(U[0],U[1],U[2]),D.setMatrixAt(F,st)}),R.frustumCulled=D.frustumCulled=!1,R.visible=D.visible=!1,R.renderOrder=2,i.add(R,D),os.night=U=>{R.visible=D.visible=U>0,x.opacity=.3*U}}const Mt=[];{let x=null;for(let L=40;L<Q.len-30;L+=46){const R=dt(Q,1,L,6.5),D=dn(R.x,R.z),U=Math.atan2(-R.dx,-R.dz);V("trim",R.x,D-.5,R.z,.16,.11,9.3,[.3,.23,.17],7,1),u.box("trim",R.x,D+8.1,R.z,2.3,.13,.13,{c:[.3,.23,.17],r:U}),In(R.x,R.z,.2);const F=[-1,0,1].map(P=>[R.x+Math.cos(U)*P,D+8.35,R.z-Math.sin(U)*P]);x&&F.forEach((P,E)=>{const b=x[E];for(let G=0;G<8;G++){const X=z=>[Vt(b[0],P[0],z),Vt(b[1],P[1],z)-4*z*(1-z)*.85,Vt(b[2],P[2],z)];Mt.push(...X(G/8),...X((G+1)/8))}}),x=F}}{const x=new Qu(new Ae().setAttribute("position",new se(Mt,3)),new Ju({color:1381914}));x.frustumCulled=!1,i.add(x)}for(let x=-1480;x<3480;x+=12){const R=Jt(x,-775.5);u.box("conc",x+6,R-.35,-775.5,12.02,1.15,.45,{c:[.8,.79,.76],s:3,f:"zZY"})}Wn(1e3,-775.5,2600,.35,0);for(let x=-1500;x<3490;x+=14){const D=[x,Jt(x,-780)+0,-780],U=[x+14,Jt(x+14,-780),-780],F=[x+14,Jt(x+14,-791),-791],P=[x,Jt(x,-791),-791],E=u.get("road",x,-791,{rd:4,rm:4}),b=E.p.length/3;for(const[G,X]of[[P,5.5],[D,-5.5],[U,-5.5],[F,5.5]])E.p.push(...G),E.n.push(0,1,0),E.x.rd.push(X,3500-G[0],7.4,0),E.x.rm.push(3.66,3,0,12);E.i.push(b,b+1,b+2,b,b+2,b+3)}for(const[x,L,R]of[[_e.find(D=>D.name=="Exit 9"),190,420],[_e.find(D=>D.name=="I-48 East ramp"),40,230]])for(let D=L;D<R;D+=4){const U=G=>{const X=x.line.at(G),z=x.hw+1.4;return[X.x-X.dz*z,X.z+X.dx*z]},F=U(D),P=U(D+4),E=dn(F[0],F[1]),b=dn(P[0],P[1]);u.quad("metal",[P[0],b+.42,P[1]],[F[0],E+.42,F[1]],[F[0],E+.76,F[1]],[P[0],b+.76,P[1]],{c:[.72,.74,.76]}),u.quad("metal",[F[0],E+.42,F[1]],[P[0],b+.42,P[1]],[P[0],b+.76,P[1]],[F[0],E+.76,F[1]],{c:[.6,.62,.64]}),u.box("metal",F[0],E-.2,F[1],.12,.9,.12,{c:[.5,.51,.52]}),In(F[0],F[1],.25),In((F[0]+P[0])/2,(F[1]+P[1])/2,.25)}{const x=We.z;for(let L=-1500;L<3500;L+=10){const R=U=>Jt(U,x)+.03;u.quad("conc",[L,R(L)-.35,x+2.6],[L+10,R(L+10)-.35,x+2.6],[L+10,R(L+10)-.08,x+1.4],[L,R(L)-.08,x+1.4],{c:[.52,.5,.47],s:1}),u.quad("conc",[L+10,R(L+10)-.35,x-2.6],[L,R(L)-.35,x-2.6],[L,R(L)-.08,x-1.4],[L+10,R(L+10)-.08,x-1.4],{c:[.52,.5,.47],s:1}),u.quad("conc",[L,R(L)-.08,x+1.4],[L+10,R(L+10)-.08,x+1.4],[L+10,R(L+10)-.08,x-1.4],[L,R(L)-.08,x-1.4],{c:[.5,.48,.45],s:1});const D=We.xs.some(U=>Math.abs(L+5-U)<9);for(const U of[-.72,.72])u.quad("metal",[L,R(L)+.06,x+U+.04],[L+10,R(L+10)+.06,x+U+.04],[L+10,R(L+10)+.06,x+U-.04],[L,R(L)+.06,x+U-.04],{c:[.55,.52,.5]}),u.quad("metal",[L,R(L)-.08,x+U+.04],[L+10,R(L+10)-.08,x+U+.04],[L+10,R(L+10)+.06,x+U+.04],[L,R(L)+.06,x+U+.04],{c:[.35,.28,.24]});if(!D&&e>0)for(let U=0;U<14;U++)u.box("trim",L+U*.72,R(L+U*.72)-.1,x,.24,.07,2.5,{c:[.17,.14,.12],f:"ZzY"})}for(const L of We.xs)u.quad("trim",[L-5.2,Jt(L,x)+.055,x+1.9],[L+5.2,Jt(L,x)+.055,x+1.9],[L+5.2,Jt(L,x)+.055,x-1.9],[L-5.2,Jt(L,x)+.055,x-1.9],{c:[.05,.05,.052]})}for(const[x,L,R]of[[380,560,1],[700,900,-1],[1050,1180,1],[1300,1450,-1],[1850,2040,-1]])for(let D=x;D<L;D+=3){const U=b=>{const G=Q.line.at(b),X=Q.hw+9,z=G.x-G.dz*R*X,K=G.z+G.dx*R*X;return[z,ss(z,K),K]},F=U(D),P=U(D+3),E=Math.atan2(P[0]-F[0],P[2]-F[2]);u.box("trim",F[0],F[1]-.2,F[2],.13,1.5,.13,{c:[.9,.89,.86]});for(const b of[.35,.72,1.08])u.box("trim",(F[0]+P[0])/2,(F[1]+P[1])/2+b,(F[2]+P[2])/2,.05,.14,3.02,{c:[.9,.89,.86],r:E})}for(const x of _e)if(x.k=="main")for(let L=20;L<x.len-18;L+=23)for(const R of[1,-1]){const D=x.line.at(L+7),U=x.hw+.85,F=D.x-D.dz*R*U,P=D.z+D.dx*R*U,E=Math.atan2(-D.dz*R,D.dx*R),b=.17,G=f(F,P,E,b),X=s();if(X<.35){G.box("trim",0,.42,0,1.6,.05,.42,{c:[.42,.27,.15]}),G.box("trim",0,.62,.2,1.6,.32,.05,{c:[.42,.27,.15]});for(const z of[-.65,.65])G.box("metal",z,0,0,.06,.44,.4,{c:[.1,.1,.1]})}else X<.55?V("metal",F,b,P,.24,.27,.85,[.12,.2,.16],10,1):X<.7&&(V("metal",F,b,P,.11,.11,.62,[.72,.1,.07],10,1),V("metal",F,b+.62,P,.15,.04,.16,[.72,.1,.07],10,1),u.box("metal",F,b+.36,P,.42,.12,.12,{c:[.72,.1,.07]}))}u.make(i,{cast:!0,shadow:{win:!1,pave:!1,sign:!1,road:!1,lawn:!1,names:!1,shop:!1}});{const x=[];for(const L of i.children)["trim","win","metal","sign","names","shop","conc","pave"].includes(L.name)&&(L.geometry.computeBoundingSphere(),x.push([L,L.geometry.boundingSphere.center.x,L.geometry.boundingSphere.center.z,L.geometry.boundingSphere.radius]));os.near=(L,R,D)=>{for(const[U,F,P,E]of x)U.visible=Math.hypot(L-F,R-P)-E*.6<(U.name=="conc"?D*1.8:U.name=="pave"?D*1.3:D)}}const bt=tt.map(x=>{const L=new he,R=Jt(x.x,x.z);L.position.set(x.x,R+1.05,x.z),L.rotation.y=Math.atan2(-x.dx,-x.dz);const D=x.e.lw+x.e.hw-x.e.lw+.2,U=new he,F=Fn(256,16,G=>{for(let X=0;X<8;X++)G.fillStyle=X&1?"#fff":"#c01a1a",G.fillRect(X*32,0,32,16)}),P=new Pt(new pe(D,.12,.06).translate(-D/2,0,0),xe({map:F,roughness:.5}));P.castShadow=!0,U.add(P);const E=new Pt(new pe(.5,.4,.3).translate(.35,0,0),xe({color:5593180,roughness:.6}));U.add(E),L.add(U);const b=[-1,1].map(G=>{const X=new Pt(new Tn(.15,.15,.08,14).rotateX(Math.PI/2),new mn({color:2229252,toneMapped:!1}));X.position.set(G*.38,1.45,.14);const z=new Pt(new Tn(.24,.24,.04,16).rotateX(Math.PI/2),xe({color:657930,roughness:.9}));return z.position.set(G*.38,1.45,.09),L.add(X,z),X});return i.add(L),{...x,arm:U,L2:b}});return Object.assign(os,{g:i,lamps:rt,lm:$,gates:bt,shrubs:T,parked:k,built:w,rr:tt,flags:eu}),os}const ul=[],eu=[],os={},lv={r:[new Wt(3.2,.22,.12),new Wt(.1,.012,.01)],y:[new Wt(3,1.75,.12),new Wt(.09,.06,.01)],g:[new Wt(.2,2.9,1.25),new Wt(.01,.07,.035)]};function cv(n){os.lamps.forEach((t,e)=>{const i=n(t.n,t.l),s="ryg"[t.q];os.lm.setColorAt(e,lv[s][i==s?0:1])}),os.lm.instanceColor.needsUpdate=!0}let na=null;async function hv(){const n=await Ar("t/plants.bin"),t=new DataView(n).getUint32(0,!0);na={h:JSON.parse(new TextDecoder().decode(new Uint8Array(n,4,t))),b:n,o:4+t},(4+t)%4&&(na.o=4+t+(4-(4+t)%4)%4)}function yr(n){const{h:t,b:e}=na,i=na.o,s=t[n],r=new Ae,o=(u,f)=>new f(e.slice(i+s[u][0],i+s[u][0]+s[u][1]*f.BYTES_PER_ELEMENT)),a=o("p",Int16Array),l=new Float32Array(a.length);for(let u=0;u<a.length;u++)l[u]=a[u]/s.q;const c=o("u",Int16Array),h=new Float32Array(c.length);for(let u=0;u<c.length;u++)h[u]=c[u]/8191;return r.setAttribute("position",new ve(l,3)),r.setAttribute("normal",new ve(o("nn",Int8Array),3,!0)),r.setAttribute("uv",new ve(h,2)),r.setAttribute("bk",new ve(o("c",Uint8Array),2,!0)),r.setIndex(new ve(o("i",Uint16Array),1)),r}const nu="float ign(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}",iu="vec3 tnt(vec3 c,float a){return c*mix(vec3(1.05,1.12,.80),vec3(1.38,1.22,.72),a);}";function uv(n,t,e){const i=new he,s=ur(99),r=[],o=e>1?95:e>0?62:34,a=($,st,mt,xt,Mt)=>r.push({x:$,z:st,k:mt,s:xt,a:s()*6.28,y:Mt===void 0?ss($,st):Mt}),l=($,st,mt)=>n.every(xt=>Math.hypot(xt[0]-$,xt[1]-st)>xt[2]+mt);for(const $ of _e)if($.walk&&$.k!="main"){const st=$.line;for(const mt of[1,-1])for(let xt=20+s()*4;xt<$.len-20;xt+=$.k=="res"?15:19){if(s()<.12)continue;const Mt=st.at(xt),bt=$.hw+.8,x=Mt.x-Mt.dz*mt*bt,L=Mt.z+Mt.dx*mt*bt;$.name=="North St"&&mt<0&&x>62&&x<86||n.some(R=>R[2]<14&&Math.hypot(R[0]-x,R[1]-L)<14.5&&s()<.35)||(a(x,L,1,.4+s()*.22,.12),rs.push({x,z:L,R:.22}))}}for(let $=0;$<4;$++)for(const st of[-1,1])for(let mt=-262+$*140;mt<-160+$*140;mt+=22){const xt=mt+4,Mt=st*8.35;a(xt,Mt,1,.3+s()*.07,.15),rs.push({x:xt,z:Mt,R:.18})}for(let $=0;$<520;$++){const st=Vt(-420,330,s()),mt=Vt(-215,520,s());if(Math.abs(mt)<62&&Math.abs(st)<290||ri(st,mt,20)<9||ir(st,mt,7)||!l(st,mt,3.6))continue;const xt=s()<.24?0:1;a(st,mt,xt,(xt?.62:.7)+s()*.5),rs.push({x:st,z:mt,R:.35})}for(let $=0;$<4;$++)for(const st of[-1,1])for(let mt=0;mt<9;mt++){const xt=-268+$*140+s()*116,Mt=st*(50+s()*10);l(xt,Mt,3)&&a(xt,Mt,1,.6+s()*.4)}const c=[];for(let $=0;$<190;$++)c.push([Vt(-1450,3400,s()),Vt(-1080,820,s()),20+s()*s()*85,s()]);for(let $=-1500;$<3500;$+=55)c.push([$+s()*40,-880-s()*150,60,s()],[$+s()*40,650+s()*170,60,s()]);for(const[$,st,mt,xt]of c){const Mt=Math.round(mt*mt*(e>1?.0135:e>0?.01:.0055));for(let bt=0;bt<Mt;bt++){const x=s()*6.283,L=mt*Math.sqrt(s()),R=$+Math.cos(x)*L*1.5,D=st+Math.sin(x)*L,U=ri(R,D,30);if(U<12||R>-430&&R<470&&D>-300&&D<540||Math.abs(D-We.z)<8||D<-770&&D>-802||R<-1540||R>3540||D<-1115||D>850||!l(R,D,5))continue;const F=s()<(xt<.45?.8:.12)?0:1;a(R,D,F,.95+s()*.75),U<40&&rs.push({x:R,z:D,R:.4})}}const h="{vec3 ip=instanceMatrix[3].xyz;vD=distance(ip.xz,cameraPosition.xz);vA=fract(sin(dot(floor(ip.xz*4.),vec2(12.9898,78.233)))*4375.85);float a=time*1.1+ip.x*.3+ip.z*.2,lf=(1.-bk.x)*bk.y,h=position.y;transformed.x+=sin(a)*.010*h+sin(a*2.9+position.z*2.3+h)*.04*lf;transformed.z+=cos(a*.8)*.008*h+cos(a*3.3+position.x*2.1)*.035*lf;}",u=($,st)=>{const mt=new ds({map:$,roughness:.95,side:ze,alphaTest:.45,envMapIntensity:.9});return mt.onBeforeCompile=xt=>{Object.assign(xt.uniforms,Xe,{bm:{value:st}}),xt.vertexShader=xt.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 bk;uniform float time;varying vec2 vB;varying float vD,vA;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vB=bk;`+h),xt.fragmentShader=xt.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vB;varying float vD,vA;uniform sampler2D bm;uniform vec3 sunD;`+nu+iu).replace("#include <map_fragment>",`if(smoothstep(${(o-12).toFixed(1)},${(o-2).toFixed(1)},vD)>ign(gl_FragCoord.xy))discard;float ao;if(vB.x<.5){vec4 q=texture2D(map,vMapUv,-.4);vec2 fw=fwidth(vMapUv)*1024.;float lo=max(0.,log2(max(fw.x,fw.y)));diffuseColor.rgb=tnt(q.rgb,vA);diffuseColor.a=q.a*(1.+lo*.26);ao=mix(.42,1.05,smoothstep(.12,.95,vB.y));}else{diffuseColor.rgb=texture2D(bm,vMapUv).rgb*1.1;ao=.75;}`).replace("#include <normal_fragment_begin>","vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;float faceDirection=1.;").replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
reflectedLight.directDiffuse*=mix(.6,1.,ao);reflectedLight.indirectDiffuse*=ao;if(vB.x<.5){vec3 sv=normalize((viewMatrix*vec4(sunD,0.)).xyz);float wr=max(0.,.5-.5*dot(normal,sv));float bk2=pow(max(dot(normalize(-vViewPosition),-sv),0.),2.);reflectedLight.directDiffuse+=diffuseColor.rgb*vec3(1.1,1.2,.5)*directionalLights[0].color*(wr*.055+bk2*.12)*ao;}`)},mt},f=$=>new ju({depthPacking:Lu,map:$,alphaTest:.4,side:ze}),d=[1,.88],g=[{a:yr(e>1?"pine1":"pine2"),p:yr("pine0"),m:u(ge.pine,ge.pineb),d:f(ge.pine)},{a:yr(e>1?"oak1":"oak2"),p:yr("oak0"),m:u(ge.oak,ge.oakb),d:f(ge.oak)}],v=e>1?420:e>0?260:120,p=g.map($=>{const st=new ni($.a,$.m,v);return st.customDepthMaterial=$.d,st.castShadow=e>0,st.receiveShadow=!1,st.frustumCulled=!1,st.count=0,i.add(st),st}),m=9.8,_=11.2,M=384,y=440,C=new ni(new tn(1,1).translate(0,.5,0),null,r.length);C.frustumCulled=!1,C.receiveShadow=!1,i.add(C);const A=new Float32Array(r.length*2),w=new nr(A,2);C.geometry.setAttribute("kind",w);const N=$=>{const st=new yi(M*2,y,{generateMipmaps:!0,minFilter:Qs,anisotropy:2});st.texture.colorSpace=yn;const mt=new da,xt=new ua(-m/2,m/2,_-.35,-.35,.1,50);xt.position.set(0,0,20),xt.updateMatrixWorld();const Mt=$.getRenderTarget(),bt=$.getClearColor(new Wt).clone(),x=$.getClearAlpha(),L=$.autoClear;$.setRenderTarget(st),$.setClearColor(2764824,0),$.clear(),$.autoClear=!1,g.forEach((D,U)=>{const F=new Pt(D.p,new Ln({side:ze,uniforms:{map:{value:D.m.map},bm:{value:U?ge.oakb:ge.pineb}},vertexShader:"attribute vec2 bk;varying vec2 u,b;varying vec3 n;void main(){u=uv;b=bk;n=normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform sampler2D map,bm;varying vec2 u,b;varying vec3 n;void main(){vec3 c;if(b.x<.5){vec4 q=texture2D(map,u);if(q.a<.4)discard;c=q.rgb*mix(.40,1.08,smoothstep(.12,.95,b.y));}else c=texture2D(bm,u).rgb*.8;c*=.72+.36*normalize(n).y;gl_FragColor=vec4(sqrt(max(c,0.)),1.);}"}));U==1&&F.position.set(.15,0,0),mt.add(F),st.viewport.set(U*M,0,M,y),st.scissor.set(U*M,0,M,y),st.scissorTest=!0,$.setRenderTarget(st),$.render(mt,xt),mt.remove(F)}),st.viewport.set(0,0,M*2,y),st.scissorTest=!1,$.setRenderTarget(Mt),$.setClearColor(bt,x),$.autoClear=L;const R=new ds({map:st.texture,alphaTest:.36,side:ze,roughness:1,envMapIntensity:.8});R.onBeforeCompile=D=>{Object.assign(D.uniforms,Xe),D.vertexShader=D.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 kind;varying vec2 vK;varying float vD,vA;`).replace("#include <begin_vertex>","float fx=uv.x;if(kind.y>.5)fx=1.-fx;vK=vec2((fx+kind.x)/2.,uv.y);vec3 ip=instanceMatrix[3].xyz;vD=distance(ip.xz,cameraPosition.xz);vA=fract(sin(dot(floor(ip.xz*4.),vec2(12.9898,78.233)))*4375.85);vec3 to=normalize(vec3(cameraPosition.x-ip.x,0.,cameraPosition.z-ip.z));vec3 rt=vec3(to.z,0.,-to.x);vec3 transformed=rt*position.x+vec3(0.,position.y,0.);").replace("#include <beginnormal_vertex>","vec3 objectNormal=vec3(0.,1.,0.);").replace("#include <defaultnormal_vertex>","vec3 ip2=instanceMatrix[3].xyz;vec3 tn=normalize(vec3(cameraPosition.x-ip2.x,0.,cameraPosition.z-ip2.z));vec3 transformedNormal=normalize((viewMatrix*vec4(normalize(tn*.55+vec3(tn.z,0.,-tn.x)*position.x*1.8+vec3(0.,(uv.y-.3)*1.3,0.)),0.)).xyz);"),D.fragmentShader=D.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vK;varying float vD,vA;`+nu+iu).replace("#include <map_fragment>",`if(smoothstep(${(o-12).toFixed(1)},${(o-2).toFixed(1)},vD)<=ign(gl_FragCoord.xy))discard;vec4 q=texture2D(map,vK,-.5);if(q.a<.34)discard;vec3 qc=q.rgb/q.a;diffuseColor.rgb=tnt(qc*qc*1.05,vA);diffuseColor.a=1.;`)},C.material=R};let S;{const $=yr(e>1?"bush1":"bush2"),st=u(ge.bush,ge.oakb);st.onBeforeCompile=(bt=>x=>{bt(x),x.fragmentShader=x.fragmentShader.replace(/if\(smoothstep\([^)]*\)>ign\(gl_FragCoord\.xy\)\)discard;/,"if(vD>130.)discard;")})(st.onBeforeCompile),st.customProgramCacheKey=()=>"bush";const mt=new ni($,st,t.length),xt=new fe,Mt=new Kn;t.forEach((bt,x)=>{Mt.setFromAxisAngle(Ao,s()*6.28),xt.compose(new W(bt[0],bt[1],bt[2]),Mt,new W(bt[3],bt[3]*.9,bt[3])),mt.setMatrixAt(x,xt)}),mt.frustumCulled=!1,mt.castShadow=e>1,i.add(mt),S=(bt,x)=>{let L=0;for(const R of t)Math.abs(R[0]-bt)<85&&Math.abs(R[2]-x)<85&&(Mt.setFromAxisAngle(Ao,R[0]*7),xt.compose(new W(R[0],R[1],R[2]),Mt,new W(R[3],R[3]*.9,R[3])),mt.setMatrixAt(L++,xt));mt.count=L,mt.instanceMatrix.needsUpdate=!0}}const T=e>1?5200:e>0?2400:0,k=e>1?40:30;let B=null,Y;if(T){const $=new Ae;{const xt=[],Mt=[],bt=[],x=[];for(let L=0;L<3;L++){const R=L/3*3.1416+.2,D=Math.cos(R),U=Math.sin(R),F=.5,P=L*4;for(const[E,b]of[[-1,0],[1,0],[1,1],[-1,1]])xt.push(D*E*F,b*.72-.02,U*E*F),Mt.push(0,1,0),bt.push(.012+(E*.5+.5)*.976,1-b);x.push(P,P+1,P+2,P,P+2,P+3)}$.setAttribute("position",new se(xt,3)),$.setAttribute("normal",new se(Mt,3)),$.setAttribute("uv",new se(bt,2)),$.setIndex(x)}Y=new Float32Array(T*2);const st=new nr(Y,2);$.setAttribute("gv",st);const mt=new ds({map:ge.mead,roughness:.95,side:ze,alphaTest:.36,envMapIntensity:.8});mt.onBeforeCompile=xt=>{Object.assign(xt.uniforms,Xe),xt.vertexShader=xt.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 gv;uniform float time;varying float vT;`).replace("#include <uv_vertex>",`#include <uv_vertex>
vMapUv=vec2((uv.x+floor(gv.y+.5))*.25,(floor(gv.x+.5)+clamp(uv.y,.012,.99))*.25);`).replace("#include <begin_vertex>",`#include <begin_vertex>
{vec3 ip=instanceMatrix[3].xyz;float d=distance(ip.xz,cameraPosition.xz),top=1.-uv.y;vT=top;transformed*=1.-smoothstep(${(k*.6).toFixed(1)},${(k*.97).toFixed(1)},d);float a=time*1.5+ip.x*.22+ip.z*.17;transformed.x+=sin(a)*.05*top;transformed.z+=cos(a*1.3)*.04*top;}`),xt.fragmentShader=xt.fragmentShader.replace("#include <common>",`#include <common>
varying float vT;`).replace("#include <map_fragment>","vec4 q=texture2D(map,vMapUv);diffuseColor=vec4(q.rgb*vec3(1.25,1.45,.72)*(.42+.62*vT),q.a);").replace("#include <normal_fragment_begin>","vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;float faceDirection=1.;")},B=new ni($,mt,T),B.frustumCulled=!1,B.receiveShadow=!0,B.count=0,B.userData.ga=st,i.add(B)}const I=80,V=new Map;r.forEach(($,st)=>{const mt=Math.floor($.x/I)+"|"+Math.floor($.z/I);(V.get(mt)||V.set(mt,[]).get(mt)).push(st)});let Z=1e9,Q=1e9,nt=1e9,pt=1e9;const lt=new fe,dt=new Kn,ut=new W,tt=new W;let rt=0;for(const $ of r){const st=$.s*d[$.k];lt.makeScale(m*st,_*st,m*st),lt.setPosition($.x,$.y-.35*st,$.z),A[rt*2]=$.k,A[rt*2+1]=rt&1,C.setMatrixAt(rt++,lt)}C.count=rt;const vt=($,st)=>{let mt=Math.imul($,374761393)+Math.imul(st,668265263)|0;return mt=Math.imul(mt^mt>>>13,1274126177),((mt^mt>>>16)>>>0)/4294967296};return{g:i,init:N,n:r.length,update($,st,mt){if(mt||Math.hypot($-Z,st-Q)>5){Z=$,Q=st,S($,st);const xt=[0,0],Mt=Math.ceil((o+6)/I),bt=Math.floor($/I),x=Math.floor(st/I);for(let L=-Mt;L<=Mt;L++)for(let R=-Mt;R<=Mt;R++){const D=V.get(bt+L+"|"+(x+R));if(D)for(const U of D){const F=r[U];if((F.x-$)**2+(F.z-st)**2<(o+6)**2&&xt[F.k]<v){const E=F.s*d[F.k];dt.setFromAxisAngle(Ao,F.a),p[F.k].setMatrixAt(xt[F.k]++,lt.compose(ut.set(F.x,F.y,F.z),dt,tt.set(E,E,E)))}}}p.forEach((L,R)=>{L.count=xt[R],L.instanceMatrix.needsUpdate=!0})}if(B&&(mt||Math.hypot($-nt,st-pt)>4)){nt=$,pt=st;let xt=0;const Mt=e>1?.78:.95,bt=Math.ceil(k/Mt),x=Math.round($/Mt),L=Math.round(st/Mt);for(let R=-bt;R<=bt&&xt<T;R++)for(let D=-bt;D<=bt&&xt<T;D++){const U=x+R,F=L+D,P=vt(U,F),E=(U+(P-.5)*.9)*Mt,b=(F+(vt(F,U)-.5)*.9)*Mt;if((E-$)**2+(b-st)**2>k*k||E>-300&&E<350&&b>-170&&b<470||ir(E,b,4))continue;const X=ri(E,b,8);if(X<1.9)continue;const z=vt(U+77,F-31);if(z>(X<4?.6:.92))continue;const K=(X<4?.36:.5)+P*.32;dt.setFromAxisAngle(Ao,P*6.28),B.setMatrixAt(xt,lt.compose(ut.set(E,dn(E,b)-.02,b),dt,tt.set(K*1.2,K*(X<4?.7:.95),K*1.2))),Y[xt*2]=z<.035?0:z<.1?2:z<.42?1:3,Y[xt*2+1]=Math.floor(P*4),xt++}B.count=xt,B.instanceMatrix.needsUpdate=!0,B.userData.ga.needsUpdate=!0}}}}const Ao=new W(0,1,0);let ks,Oo,vf,_f,Fo;function Ro(n){const t=new DataView(n),e=t.getUint32(0,!0),i=JSON.parse(new TextDecoder().decode(new Uint8Array(n,4,e))),s=4+e,r={};for(const o in i){const a=i[o],l=new Int16Array(n,s+a.p,a.c*3),c=new Float32Array(a.c*3);for(let g=0;g<c.length;g++)c[g]=l[g]/12e3;const h=new Int8Array(n,s+a.n,a.c*3),u=new Float32Array(a.c*3);for(let g=0;g<u.length;g++)u[g]=h[g]/127;const f=new Uint16Array(n,s+a.u,a.c*2),d=new Float32Array(a.c*2);for(let g=0;g<d.length;g++)d[g]=f[g]/65535;r[o]={P:c,N:u,W:d,I:new(a.w==4?Uint32Array:Uint16Array)(n,s+a.i,a.t*3)}}return r}async function fv(){const[n,t,e,i,s]=await Promise.all([Ar("m/car.bin"),Ar("m/car_t.bin"),Ar("m/car_f.bin"),Ar("m/car_g.bin"),Tr("m/car_ao",!1,!1,4)]);ks=Ro(n),Oo=Ro(t),vf=Ro(e),_f=Ro(i),Fo=s,Fo.flipY=!1,Fo.needsUpdate=!0}const fl=(n,t)=>{for(let e=0;e<t.length-1;e++)if(n<t[e+1][0]||e==t.length-2)return Vt(t[e][1],t[e+1][1],(n-t[e][0])/(t[e+1][0]-t[e][0]));return n},$i=(n,t,e)=>(e=Kt((e-n)/(t-n),0,1),e*e*(3-2*e)),Mf={sedan:{L:4.62,W:1.88,Hh:1.44,wr:.368,wy:.368,f:(n,t,e)=>[n*(.865-.05*$i(.85,1.12,t)),fl(t,[[0,-.01],[.35,.36],[.86,.955],[1.14,1.44],[1.3,1.6]]),e*1.075]},suv:{L:4.66,W:1.94,Hh:1.7,wr:.405,wy:.405,f:(n,t,e)=>[n*(.9-.03*$i(.85,1.12,t)),fl(t,[[0,.05],[.35,.47],[.86,1.09],[1.14,1.7],[1.3,1.9]]),e*1.085-.36*$i(.8,1.1,t)*$i(-.35,-1.5,e)]},hatch:{L:4.16,W:1.82,Hh:1.5,wr:.352,wy:.352,f:(n,t,e)=>[n*(.835-.04*$i(.85,1.12,t)),fl(t,[[0,0],[.35,.38],[.86,.97],[1.14,1.5],[1.3,1.7]]),(e>0?e*.99:e*.94)-.22*$i(.8,1.1,t)*$i(-.35,-1.5,e)]}},Ws={FL:[.965,1.49],RL:[.98,-1.31]};function ko(n,t){const e=n.P.length/3,i=new Float32Array(e*3),s=new Float32Array(e*3),r=t.f,o=.01;for(let a=0;a<e;a++){const l=n.P[a*3],c=n.P[a*3+1],h=n.P[a*3+2],u=r(l,c,h);i[a*3]=u[0],i[a*3+1]=u[1],i[a*3+2]=u[2];const f=r(l+o,c,h),d=r(l,c+o,h),g=r(l,c,h+o),v=[[f[0]-u[0],d[0]-u[0],g[0]-u[0]],[f[1]-u[1],d[1]-u[1],g[1]-u[1]],[f[2]-u[2],d[2]-u[2],g[2]-u[2]]].map(N=>N.map(S=>S/o)),p=(N,S)=>{const T=[0,1,2].filter(B=>B!=N),k=[0,1,2].filter(B=>B!=S);return(N+S&1?-1:1)*(v[T[0]][k[0]]*v[T[1]][k[1]]-v[T[0]][k[1]]*v[T[1]][k[0]])},m=n.N[a*3],_=n.N[a*3+1],M=n.N[a*3+2],y=p(0,0)*m+p(0,1)*_+p(0,2)*M,C=p(1,0)*m+p(1,1)*_+p(1,2)*M,A=p(2,0)*m+p(2,1)*_+p(2,2)*M,w=Math.hypot(y,C,A)||1;s[a*3]=y/w,s[a*3+1]=C/w,s[a*3+2]=A/w}return{P:i,N:s,W:n.W,I:n.I}}const yf={paint:[1,1,1,.24,.42,1,0],hood:[1,1,1,.24,.42,1,0],hoodt:[.02,.02,.022,.35,.3,0,0],trim:[.022,.022,.024,.52,.1,0,0],wip:[.015,.015,.016,.6,0,0,0],glass:[.012,.015,.018,.05,0,0,0],glassf:[.02,.025,.03,.05,0,0,0],brake:[.16,.008,.008,.18,.1,0,1],sig:[.2,.07,.01,.18,.1,0,2],head:[.75,.8,.86,.1,.6,0,4],mir:[.55,.6,.65,.04,1,0,0],disc:[.5,.5,.52,.35,.9,0,0],cal:[.35,.03,.02,.4,.3,0,0],rim:[.62,.63,.66,.22,.95,0,0],rimd:[.055,.056,.06,.35,.7,0,0],tire:[.016,.016,.017,.86,0,0,0],seat:[.05,.048,.046,.6,0,0,0],door:[.085,.08,.075,.6,0,0,0],cage:[.12,.115,.11,.85,0,0,0]};function An(n){let t=0,e=0;for(const f of n)t+=f.P.length/3,e+=f.I.length;const i=new Float32Array(t*3),s=new Float32Array(t*3),r=new Float32Array(t*2),o=new Float32Array(t*4),a=new Float32Array(t*3),l=t>65535?new Uint32Array(e):new Uint16Array(e);let c=0,h=0;for(const f of n){i.set(f.P,c*3),s.set(f.N,c*3);const d=f.lk||yf[f.k],g=f.P.length/3,v=f.W&&!/glass|brake|sig|head|tire|box/.test(f.k);for(let p=0;p<g;p++){r[(c+p)*2]=v?f.W[p*2]:-1,r[(c+p)*2+1]=v?f.W[p*2+1]:-1;let m=d[6];m==2&&f.P[p*3]<0&&(m=3),m==4&&f.P[p*3]<0&&(m=5),o.set([d[3],d[4],d[5],m],(c+p)*4),a.set([d[0],d[1],d[2]],(c+p)*3)}for(let p=0;p<f.I.length;p++)l[h++]=f.I[p]+c;c+=g}const u=new Ae;return u.setAttribute("position",new ve(i,3)),u.setAttribute("normal",new ve(s,3)),u.setAttribute("uv",new ve(r,2)),u.setAttribute("mp",new ve(o,4)),u.setAttribute("mc",new ve(a,3)),u.setIndex(new ve(l,1)),u}function Dl(n,t={}){const e=t.phys?new hf({clearcoat:1,clearcoatRoughness:.04}):new ds;e.side=t.side||_i,e.envMapIntensity=.82;const i={ic:{value:new Wt(.5,.02,.02)},il:{value:new qe},rev:{value:0},ao:{value:Fo}};return e.userData=i,e.onBeforeCompile=s=>{Object.assign(s.uniforms,Xe,i),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 mp;attribute vec3 mc;${n?"attribute vec3 ic;attribute vec4 il;":"uniform vec3 ic;uniform vec4 il;"}varying vec4 vP,vL;varying vec3 vC;varying vec2 vA;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vP=mp;vC=mp.z>.5?ic:mc;vL=il;vA=uv;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying vec4 vP,vL;varying vec3 vC;varying vec2 vA;uniform sampler2D ao;uniform float wet;float gA;`).replace("#include <map_fragment>","gA=vA.x<-.5?1.:texture2D(ao,vA).r;gA=mix(1.,gA,.85);diffuseColor.rgb=vC;").replace("#include <roughnessmap_fragment>","float roughnessFactor=vP.x;").replace("#include <metalnessmap_fragment>","float metalnessFactor=vP.y;").replace("#include <emissivemap_fragment>","{float d=vP.w;vec3 e=vec3(0.);if(d>.5){if(d<1.5)e=vec3(1.,.012,.008)*(vL.x*.72);else if(d<2.5)e=vec3(1.,.30,.015)*vL.y*1.9;else if(d<3.5)e=vec3(1.,.30,.015)*vL.z*1.9;else{float a=d<4.5?vL.y:vL.z;e=mix(vec3(1.,.96,.88)*vL.w*4.,vec3(1.,.42,.04)*3.4,a);}}totalEmissiveRadiance+=e;}").replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
reflectedLight.indirectDiffuse*=gA;reflectedLight.indirectSpecular*=mix(.35,1.,gA);`),t.phys&&(s.fragmentShader=s.fragmentShader.replace("#include <clearcoat_normal_fragment_begin>","#include <clearcoat_normal_fragment_begin>"))},e.customProgramCacheKey=()=>"car"+(n?1:0)+(t.phys?1:0),e}const Si={white:[.78,.78,.76],black:[.012,.012,.014],silver:[.42,.43,.45],grey:[.1,.105,.115],red:[.4,.006,.008],blue:[.015,.075,.3],navy:[.012,.025,.085],green:[.02,.1,.06],sand:[.42,.34,.24],orange:[.65,.14,.012],teal:[.01,.2,.22],yellow:[.8,.42,.01]},Bo=n=>{const t=n.P.slice(),e=n.N.slice(),i=n.I.slice();for(let s=0;s<t.length;s+=3)t[s]*=-1,e[s]*=-1;for(let s=0;s<i.length;s+=3){const r=i[s];i[s]=i[s+1],i[s+1]=r}return{...n,P:t,N:e,I:i}},ia=(n,t)=>({...n,P:n.P.map((e,i)=>e*(i%3==0?t*.88:t))});function dv(n,t){const e=Mf[n],i=new he,s=new he;i.add(s);const r=(C,A)=>new Pt(An(C.map(w=>({...ko(ks[w],e),k:w}))),Dl(!1,A)),o=r(["paint"],{phys:t>1}),a=r(["hood","hoodt"],{phys:t>1}),l=r(["trim","brake","sig","head","mir"]),c=r(["seat"]),h=r(["door"]),u=r(["cage"],{side:ze}),f=r(["wip"]);for(const C of[c,h,u])C.material.envMapIntensity=2;const d=new hf({color:724754,roughness:.04,metalness:0,transparent:!0,opacity:.42,depthWrite:!1,envMapIntensity:1.3}),g=new Pt(An([{...ko(ks.glass,e),k:"glass"},{...ko(ks.glassf,e),k:"glassf"}]),d);g.renderOrder=3;for(const C of[o,a,l])C.castShadow=!0,C.receiveShadow=!0;const v=[o,a,l,c,h,u,f].map(C=>C.material.userData);s.add(o,a,l,c,h,u,f,g);const p=[],m=An(["tire","rim","rimd","disc","cal"].map(C=>({...ia(ks[C],e.wr/.383),k:C}))),_=An(["tire","rim","rimd","disc","cal"].map(C=>({...Bo(ia(ks[C],e.wr/.383)),k:C}))),M=Dl(!1,{});for(const[C,A]of[["FL",1],["FL",-1],["RL",1],["RL",-1]]){const w=e.f(Ws[C][0],.38,Ws[C][1]),N=new he,S=new Pt(A>0?m:_,M);S.castShadow=!0,N.add(S),N.position.set(w[0]*A*1,e.wy,w[2]),i.add(N),p.push({st:N,sp:S,x:w[0]*A,z:w[2]})}{const C=new Fx,A=xe({map:Fn(256,128,w=>{w.fillStyle="#e9e6da",w.beginPath(),w.roundRect(2,2,252,124,12),w.fill(),w.strokeStyle="#2a4a6a",w.lineWidth=5,w.stroke(),w.fillStyle="#2f6b4a",w.textAlign="center",w.font="700 21px Overpass,Arial",w.fillText("MAPLE HOLLOW",128,28),w.fillStyle="#1d2c44",w.font="700 52px Overpass,Arial",w.fillText("LNW 204",128,89),w.fillStyle="#6a7683",w.font="600 16px Overpass,Arial",w.fillText("LEARN THE ROAD",128,114)}),roughness:.45});s.updateMatrixWorld(!0);for(const w of[-1,1]){C.set(new W(0,w<0?.7:.46,w*4),new W(0,0,-w));const N=C.intersectObjects([o,l,a],!1)[0];if(!N)continue;const S=new he;S.position.copy(N.point),S.position.z+=w*.022,S.rotation.y=w<0?Math.PI:0;const T=new Pt(new pe(.335,.175,.018),xe({color:1316119,roughness:.5})),k=new Pt(new tn(.305,.152),A);if(k.position.z=.0105,S.add(T,k),s.add(S),w<0)for(const B of[-1,1]){C.set(new W(B*.56,.4,-4),new W(0,0,1));const Y=C.intersectObjects([o,l],!1)[0];if(Y){const I=new Pt(new Tn(.043,.043,.12,18,1,!0).rotateX(Math.PI/2),xe({color:12172480,roughness:.22,metalness:1,side:ze}));I.position.set(B*.56,.335,Y.point.z+.03);const V=new Pt(new pa(.04,18),new mn({color:328965}));V.rotation.y=Math.PI,V.position.set(B*.56,.335,Y.point.z+0),s.add(I,V);const Z=new Pt(new pe(.15,.028,.012),xe({color:9178378,roughness:.25}));Z.position.set(B*.62,.5,Y.point.z-.004),s.add(Z)}}}}const y=new Pt(new tn(e.W*1.5,e.L*1.22).rotateX(-Math.PI/2),Sf());return y.position.y=.035,y.renderOrder=1,i.add(y),{g:i,body:s,S:e,wheels:p,paint:o,hood:a,rest:l,seat:c,door:h,cage:u,wip:f,glass:g,set color(C){for(const A of v)A.ic.value.setRGB(...C)},lights(C,A,w,N){for(const S of v)S.il.value.set(C,A,w,N)}}}let Co=null;function Sf(){if(Co)return Co;const n=Fn(128,256,(t,e,i)=>{t.clearRect(0,0,e,i),t.filter="blur(13px)",t.fillStyle="rgba(0,0,0,.95)",t.beginPath(),t.roundRect(26,30,76,196,20),t.fill()});return Co=new mn({map:n,transparent:!0,opacity:.72,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-8,color:0}),Co}const Bt=(n,t,e,i,s,r,o,a=.06)=>{const l=[],c=[],h=[],u=i/2,f=s/2,d=r/2,g=(y,C,A,w,N,S)=>{const T=l.length/3,k=[n,t,e];for(const[B,Y]of[[-1,-1],[1,-1],[1,1],[-1,1]]){const I=[0,1,2].map(V=>k[V]+y[V]*w+C[V]*B*(N-a)+A[V]*Y*(S-a));l.push(...I),c.push(...y)}h.push(T,T+1,T+2,T,T+2,T+3)},v=[1,0,0],p=[0,1,0],m=[0,0,1],_=y=>y.map(C=>-C);g(v,_(m),p,u,d,f),g(_(v),m,p,u,d,f),g(p,v,_(m),f,u,d),g(_(p),v,m,f,u,d),g(m,v,p,d,u,f),g(_(m),_(v),p,d,u,f);const M=(y,C,A,w,N,S)=>{const T=l.length/3,k=[0,1,2].map(I=>(y[I]+C[I])*.7071),B=[n,t,e];for(const[I,V]of[[-1,0],[1,0],[1,1],[-1,1]]){const Z=[0,1,2].map(Q=>B[Q]+y[Q]*(V?A-a:A)+C[Q]*(V?w:w-a)+N[Q]*I*(S-a));l.push(...Z),c.push(...k)}new W(l[3*T+3]-l[3*T],l[3*T+4]-l[3*T+1],l[3*T+5]-l[3*T+2]).cross(new W(l[3*T+9]-l[3*T],l[3*T+10]-l[3*T+1],l[3*T+11]-l[3*T+2])).dot(new W(...k))>0?h.push(T,T+1,T+2,T,T+2,T+3):h.push(T,T+2,T+1,T,T+3,T+2)};for(const y of[1,-1])for(const C of[1,-1])M(v.map(A=>A*y),p.map(A=>A*C),u,f,m,d),M(v.map(A=>A*y),m.map(A=>A*C),u,d,p,f),M(p.map(A=>A*y),m.map(A=>A*C),f,d,v,u);return{P:new Float32Array(l),N:new Float32Array(c),I:new Uint16Array(h),k:"box",lk:o}},Nn=[1,1,1,.28,.35,1,0],en=[.02,.02,.022,.6,0,0,0],ps=[.012,.015,.018,.06,0,0,0],su=[.5,.5,.52,.25,.9,0,0],pv=[.75,.75,.73,.5,0,0,0],kn=n=>n==1?[.18,.01,.01,.2,0,0,1]:n==2?[.25,.09,.01,.2,0,0,2]:[.75,.8,.85,.1,.5,0,4],sa=(n,t,e,i,s,r,o,a,l)=>{const c=Bt(n,t,e,i,s,r,l,.05);for(let h=0;h<c.P.length;h+=3){const u=(c.P[h+1]-(t-s/2))/s;c.P[h+2]=e+(c.P[h+2]-e)*Vt(1,o,u)+a*u,c.P[h]=n+(c.P[h]-n)*Vt(1,.94,u)}return c};function mv(){const n=[];n.push(Bt(0,.8,1.95,1.92,.62,1.62,Nn,.14),Bt(0,.74,.35,1.94,.74,1.9,Nn,.1),sa(0,1.42,.38,1.8,.66,1.95,.7,-.1,ps),Bt(0,1.77,.27,1.52,.09,1.34,Nn,.04),Bt(0,.72,-1.6,1.94,.36,2.05,Nn,.05));for(const t of[-1,1])n.push(Bt(t*.9,1,-1.6,.13,.42,2.05,Nn,.03),Bt(t*.7,.86,2.75,.36,.22,.08,kn(4),.02),Bt(t*.9,.98,-2.63,.12,.34,.05,kn(1),.01),Bt(t*.9,.76,-2.63,.12,.12,.05,kn(2),.01),Bt(t*1.08,1.2,.98,.2,.18,.1,en,.03),Bt(t*.8,1.42,.4,.04,.66,.09,Nn,.015));return n.push(Bt(0,.98,-2.6,1.72,.4,.08,Nn,.02),Bt(0,.86,2.77,.98,.32,.06,en,.02),Bt(0,.5,2.76,1.86,.22,.16,su,.04),Bt(0,.5,-2.68,1.8,.2,.16,su,.04),Bt(0,.42,.05,1.5,.2,4.6,en,.05),Bt(0,1,-1.6,1.66,.05,1.95,en,.01)),{geo:An(n),L:5.5,W:1.98,Hh:1.83,wr:.4,wx:.84,wz:[1.86,-1.7]}}function gv(){const n=[Bt(0,1.42,-.45,1.98,2.02,4,Nn,.12),sa(0,1,2,1.94,1.1,1.5,.8,-.18,Nn),sa(0,1.86,1.62,1.84,.74,.9,.55,-.26,ps),Bt(0,.42,0,1.8,.24,5.1,en,.05),Bt(0,.52,2.72,1.9,.26,.14,en,.04),Bt(0,.52,-2.5,1.9,.22,.12,en,.04)];for(const t of[-1,1])n.push(Bt(t*.72,.98,2.72,.3,.2,.1,kn(4),.03),Bt(t*.92,1.3,-2.47,.1,.55,.05,kn(1),.01),Bt(t*.92,.92,-2.47,.1,.16,.05,kn(2),.01),Bt(t*.985,1.72,1.35,.03,.62,.75,ps,.01),Bt(t*1.08,1.45,1.75,.16,.3,.12,en,.03));return{geo:An(n),L:5.3,W:2,Hh:2.45,wr:.37,wx:.86,wz:[1.75,-1.6]}}function xv(){const n=[Bt(0,2.02,-1.05,2.4,2.45,5,pv,.05),Bt(0,1.3,2.32,2.15,1.35,1.5,Nn,.14),sa(0,2.12,2.12,2.02,.66,1.1,.7,-.12,ps),Bt(0,2.5,1.9,1.86,.12,.8,Nn,.04),Bt(0,.62,-.1,1.2,.3,7,en,.05),Bt(0,.62,3.1,2.2,.36,.18,en,.05),Bt(0,1.18,3.09,1.2,.4,.05,en,.02),Bt(0,.6,-3.55,2.2,.16,.12,en,.03)];for(const t of[-1,1])n.push(Bt(t*.86,1.12,3.09,.3,.24,.06,kn(4),.02),Bt(t*1.02,.95,-3.57,.28,.14,.06,kn(1),.01),Bt(t*.66,.95,-3.57,.2,.14,.06,kn(2),.01),Bt(t*1.25,1.95,2.72,.12,.5,.16,en,.03),Bt(t*1.215,2,-1.05,.02,.5,4,Nn,.008));return{geo:An(n),L:7.4,W:2.42,Hh:3.25,wr:.47,wx:1,wz:[2.35,-2.1]}}function vv(){const n=[.8,.4,.012,.4,.05,0,0],t=[Bt(0,1.78,-.7,2.42,2.02,8.7,n,.16),Bt(0,1.22,4.35,2,.92,1.55,n,.18),Bt(0,2.2,3.64,2.16,.92,.06,ps,.02),Bt(0,.8,-.1,2.4,.24,8.6,n,.05),Bt(0,.66,5.16,2.3,.28,.16,en,.05),Bt(0,.66,-5.08,2.3,.28,.14,en,.05),Bt(0,1.25,5.13,1.2,.55,.04,en,.02),Bt(0,2.86,-.7,2,.08,8.3,[.75,.75,.72,.5,0,0,0],.04),Bt(0,2.2,-5.06,1.7,.7,.04,ps,.02)];for(const e of[-1,1]){for(let i=0;i<9;i++)t.push(Bt(e*1.212,2.17,3-i*.92,.02,.56,.78,ps,.008));for(const i of[1.62,1.25,.95])t.push(Bt(e*1.215,i,-.7,.02,.05,8.5,en,.008));t.push(Bt(e*.78,1.18,5.12,.3,.24,.08,kn(4),.03),Bt(e*.95,1.25,-5.07,.22,.22,.05,kn(1),.02),Bt(e*.95,1.55,-5.07,.22,.18,.05,kn(2),.02),Bt(e*.98,2.72,-5.06,.24,.2,.05,[.25,.01,.01,.2,0,0,0],.02),Bt(e*.98,2.72,3.66,.24,.2,.05,[.25,.01,.01,.2,0,0,0],.02))}return{geo:An(t),L:10.4,W:2.46,Hh:2.95,wr:.5,wx:1.02,wz:[3.75,-2.7]}}const Ce={};function _v(){for(const n of["sedan","suv","hatch"]){const t=Mf[n],e=r=>An(Object.keys(r).filter(o=>!/^(tire|rimd?|disc|cal)$/.test(o)).map(o=>({...ko(r[o],t),k:o}))),i=t.f(Ws.FL[0],.38,Ws.FL[1]),s=t.f(Ws.RL[0],.38,Ws.RL[1]);Ce[n]={geo:e(Oo),far:e(vf),fog:e(_f),L:t.L,W:t.W,Hh:t.Hh,wr:t.wr,wx:i[0],wz:[i[2],s[2]]}}Object.assign(Ce,{pickup:mv(),van:gv(),box:xv(),bus:vv()}),Ce.wheel=An(["tire","rim","rimd"].map(n=>({...ia(Oo[n],1/.383),k:n}))),Ce.wheelR=An(["tire","rim","rimd"].map(n=>({...Bo(ia(Oo[n],1/.383)),k:n})));{const t=[],e=[],i=[],s=(u,f,d,g)=>{const v=t.length/3;for(let p=0;p<=14;p++){const m=p/14*6.28319;t.push(f,Math.sin(m)*u,Math.cos(m)*u),d?e.push(d,0,0):e.push(0,Math.sin(m),Math.cos(m))}return v},o=s(1,-.33),a=s(1,.33);for(let u=0;u<14;u++)i.push(o+u,a+u,o+u+1,o+u+1,a+u,a+u+1);const l=(u,f,d)=>{const g=s(u,d,1),v=s(f,d,1);for(let p=0;p<14;p++)i.push(g+p,v+p,g+p+1,g+p+1,v+p,v+p+1)};l(1,.7,.33);const c={P:new Float32Array(t),N:new Float32Array(e),I:new Uint16Array(i),k:"box",lk:yf.tire};t.length=e.length=i.length=0,l(.7,.12,.33*.8);const h={P:new Float32Array(t),N:new Float32Array(e),I:new Uint16Array(i),k:"box",lk:[.16,.165,.17,.35,.8,0,0]};Ce.wheelS=An([c,h]),Ce.wheelSR=An([Bo(c),Bo(h)].map(u=>({...u,W:null})))}return Ce}class Mv{constructor(t,e){this.g=new he,this.m={},this.max=t;const i=Dl(!0),s=(r,o,a,l)=>{const c=o.clone(),h=new nr(new Float32Array(a*3),3),u=new nr(new Float32Array(a*4),4);c.setAttribute("ic",h),c.setAttribute("il",u);const f=new ni(c,i,a);f.frustumCulled=!1,f.castShadow=l&&e,f.receiveShadow=!0,f.count=0,this.g.add(f),this.m[r]={o:f,ic:h,il:u,n:0}};for(const r of["sedan","suv","hatch","pickup","van","box","bus"])s(r,Ce[r].geo,t,!0),Ce[r].far&&(s(r+"F",Ce[r].far,t,!1),s(r+"G",Ce[r].fog,t,!1));s("wl",Ce.wheel,t*2,!1),s("wr",Ce.wheelR,t*2,!1),s("sl",Ce.wheelS,t*5,!1),s("sr",Ce.wheelSR,t*5,!1),this.sh=new ni(new tn(1,1).rotateX(-Math.PI/2),Sf(),t),this.sh.frustumCulled=!1,this.sh.renderOrder=1,this.g.add(this.sh)}draw(t,e,i,s=0,r=0){for(const a in this.m)this.m[a].n=0;let o=0;for(const a of t){const l=Math.hypot(a.x-e,a.z-i);if(l>520||(a.x-e)*s+(a.z-i)*r<-13&&l>13)continue;const c=Ce[a.t],h=l>34&&c.far,u=this.m[a.t+(h?l>95?"G":"F":"")];if(u.n>=this.max)continue;Lo.set(a.pitch||0,a.a,a.roll||0,"YXZ"),ru.setFromEuler(Lo),Po.compose(dl.set(a.x,a.y,a.z),ru,Sv);const f=(d,g)=>{d.o.setMatrixAt(d.n,g),d.ic.setXYZ(d.n,a.c[0],a.c[1],a.c[2]),d.il.setXYZW(d.n,a.l[0],a.l[1],a.l[2],a.l[3]),d.n++};if(f(u,Po),l<190){for(let d=0;d<4;d++){const g=d&1?-1:1,v=d<2;Lo.set(a.spin||0,v&&a.steer||0,0,"YXZ"),ou.setFromEuler(Lo),Do.compose(dl.set(c.wx*g,c.wr,c.wz[v?0:1]),ou,au.set(c.wr,c.wr,c.wr)).premultiply(Po);const p=this.m[l<24?g>0?"wl":"wr":g>0?"sl":"sr"];p.n<p.o.instanceMatrix.count&&f(p,Do)}o<this.max&&(Do.compose(dl.set(0,.04,0),yv,au.set(c.W*1.5,1,c.L*1.22)).premultiply(Po),this.sh.setMatrixAt(o++,Do))}}for(const a in this.m){const l=this.m[a];l.o.count=l.n,l.n&&(l.o.instanceMatrix.needsUpdate=!0,l.ic.needsUpdate=!0,l.il.needsUpdate=!0)}this.sh.count=o,this.sh.instanceMatrix.needsUpdate=!0}}const Lo=new lr,ru=new Kn,ou=new Kn,yv=new Kn,Po=new fe,Do=new fe,dl=new W,au=new W,Sv=new W(1,1,1),jn=9.81,lu=[3.65,2.15,1.45,1.03,.8,.64],Io=3.55,bv=n=>{const t=[[600,120],[1200,190],[2e3,235],[3500,250],[4800,245],[5800,215],[6600,150]];for(let e=0;e<t.length-1;e++)if(n<t[e+1][0]||e==t.length-2)return Math.max(0,Vt(t[e][1],t[e+1][1],(n-t[e][0])/(t[e+1][0]-t[e][0])));return 0},wv={sedan:{m:1540,iz:2650,a:1.36,b:1.52,h:.5,tr:1.62,wr:.368,pw:1,mu:1,cd:.36},suv:{m:1880,iz:3400,a:1.4,b:1.52,h:.66,tr:1.66,wr:.405,pw:1.12,mu:.95,cd:.55},hatch:{m:1220,iz:1850,a:1.18,b:1.3,h:.52,tr:1.52,wr:.352,pw:.78,mu:.97,cd:.4}};class Ev{constructor(){this.set("sedan"),this.reset(0,0,0)}set(t){this.k=t,this.p=wv[t],this.hx={sedan:.9,suv:.94,hatch:.88}[t],this.hz={sedan:2.28,suv:2.3,hatch:2.04}[t]}reset(t,e,i){return Object.assign(this,{x:t,z:e,a:i,vx:0,vl:0,r:0,steer:0,sw:0,thr:0,brk:0,hb:!1,gear:"P",gi:0,rpm:0,on:!1,belt:!1,ax:0,ay:0,pitch:0,pv:0,roll:0,rv:0,hv:0,hy:0,spin:0,shift:0,abs:0,slip:0,odo:0,px:t,pz:e,pa:i,hit:0,stall:0,sld:0,jx:0}),this.y=dn(t,e),this.gp=this.gr=0,this.py=this.y,this}get v(){return Math.hypot(this.vx,this.vl)}step(t,e,i,s,r,o){const a=this.p,l=a.a+a.b;this.px=this.x,this.pz=this.z,this.pa=this.a;const c=Math.abs(this.vx),h=(rt,vt,$,st)=>rt<vt?Math.min(vt,rt+$*t):Math.max(vt,rt-st*t);this.thr=h(this.thr,this.on?e:0,this.thr<.45?2.6:.75,6),this.brk=h(this.brk,i,this.brk<.35?3.2:1.15,5),this.hb=r;const u=Math.min(.61,Math.atan(l*(o?4.6:6.6)/Math.max(9,c*c))+.018),f=s*u,d=Vt(1,.3,si(3,26,c)),g=(Math.abs(f)<Math.abs(this.steer)||f*this.steer<0?1.55:1)*d*(.95+Math.abs(f-this.steer)*3.2),v=f-this.steer;this.steer+=Kt(v*Math.min(1,9*t),-g*t,g*t),this.sw=this.steer/.61;let p=0;const m=c/a.wr*9.549;let _=0;if(this.on){const rt=this.gear=="D",vt=this.gear=="R";if(rt||vt){const $=vt?3.3:lu[this.gi],st=m*$*Io,mt=780+this.thr*1750;let xt=Math.max(st,Vt(mt,st,si(0,9,c)));if(this.shift>0)this.shift-=t;else if(rt){const D=Vt(2050,5900,this.thr*this.thr*.9+this.thr*.1),U=Vt(1150,3300,this.thr*this.thr);st>D&&this.gi<5?(this.gi++,this.shift=.24):st<U&&this.gi>0&&m*lu[this.gi-1]*Io<5200&&(this.gi--,this.shift=.16)}const Mt=1+.85*(1-Kt(st/Math.max(1,xt),0,1));let bt=bv(xt)*this.thr*Mt*a.pw;bt*=this.shift>0?.35:1;const x=xt>6500?0:1;_=bt*x*$*Io*.88/a.wr;const L=1050*(1-Kt(c/2.3,0,1));_+=L*(1-this.thr),c>3&&(_-=(1-Math.min(1,this.thr*8))*(16+xt*.012)*$*Io*.5/a.wr*.55);const R=a.mu*(o?.68:1)*a.m*jn*.62;this.sld=_>R?1:0,_=Math.min(_,R),p+=vt?-_:_,this.rpm+=(xt-this.rpm)*Math.min(1,t*(this.shift>0?14:9))}else{const $=780+this.thr*4800;this.rpm+=($-this.rpm)*Math.min(1,t*5)}}else this.rpm+=(0-this.rpm)*Math.min(1,t*6);p-=a.m*jn*Math.sin(this.gp||0),p-=Math.sign(this.vx)*(a.cd*1.35*c*c+(c>.05?165+c*2:0));const M=a.mu*(o?.68:1);let y=this.brk*(1.02*a.m*jn);this.abs=y>M*a.m*jn&&c>2.5?1:0,y=Math.min(y,M*a.m*jn*.97),r&&(y=Math.max(y,Math.min(M*.42*a.m*jn,y+4200))),this.gear=="P"&&(y=Math.max(y,9e3));let C=p/a.m;const A=y/a.m;let w=!1;c<A*t+Math.abs(C)*t+.004&&Math.abs(C)<=A?(C=-this.vx/t,w=!0):C-=Math.sign(this.vx||C)*A;const N=this.steer,S=Math.max(c,.8),T=(rt,vt,$)=>$*vt*Math.sin(1.45*Math.atan(9.5*rt)),k=Kt(this.ax*a.h/(jn*l),-.28,.28),B=a.m*jn*(a.b/l-k),Y=a.m*jn*(a.a/l+k);let I,V,Z;const Q=this.vx*Math.tan(N)/l,nt=this.vx>0?si(2.5,6,c):0;{const rt=N-Math.atan2(this.vl+a.a*this.r,S),vt=-Math.atan2(this.vl-a.b*this.r,S),$=Math.min(1,Math.abs(C)/(M*jn)),st=Math.sqrt(Math.max(.12,1-$*$*.85)),mt=T(rt,B,M*st),xt=T(vt,Y,M*(r&&c>3?.45:1.06)*st);this.slip=Math.max(Math.abs(rt),Math.abs(vt))*nt,Z=(mt*Math.cos(N)+xt)/a.m,I=this.vl+(Z-this.vx*this.r)*t,V=this.r+(a.a*mt*Math.cos(N)-a.b*xt)/a.iz*t,nt>0&&(C-=mt*Math.sin(N)/a.m*nt)}this.vl=Vt(Q*a.b,I,nt),this.r=Vt(Q,V,nt),w&&(this.r=0,this.vl=0),this.vx+=C*t,w&&(this.vx=0);const pt=this.vx*this.r;this.ax+=((w?0:C)-this.ax)*Math.min(1,t*10),this.ay+=(pt-this.ay)*Math.min(1,t*10),this.jx=C,this.a+=this.r*t;const lt=Math.sin(this.a),dt=Math.cos(this.a);this.x+=(lt*this.vx+dt*this.vl)*t,this.z+=(dt*this.vx-lt*this.vl)*t,this.spin+=this.vx/a.wr*t,this.odo+=c*t;const ut=Kt(-this.ax*.0068,-.05,.05),tt=Kt(this.ay*.0072,-.06,.06);this.pv+=((ut-this.pitch)*78-this.pv*8.6)*t,this.pitch+=this.pv*t,this.rv+=((tt-this.roll)*70-this.rv*8.2)*t,this.roll+=this.rv*t}settle(t){const e=this.p,i=Math.sin(this.a),s=Math.cos(this.a),r=e.tr/2,o=(m,_)=>dn(this.x+i*m+s*_,this.z+s*m-i*_),a=o(e.a,r),l=o(e.a,-r),c=o(-e.b,r),h=o(-e.b,-r),u=(a+l+c+h)/4,f=Math.atan((a+l-(c+h))/2/(e.a+e.b)),d=Math.atan((a+c-(l+h))/2/e.tr),g=1-Math.exp(-t*(6+this.v*1.6)),v=this.y;this.y+=(u-this.y)*Math.min(1,g*1.6),this.gp+=(f-this.gp)*g,this.gr+=(d-this.gr)*g;const p=(this.y-v)/Math.max(t,.001);this.hv+=(-this.hy*90-this.hv*9-(p-(this.lh||0))*1.2/Math.max(t,.004)*.12)*t,this.lh=p,this.hy=Kt(this.hy+this.hv*t,-.06,.06)}}const Xs=30,Ho=new Map,bf=(n,t)=>n*8192+t;function Tv(){Ho.clear();for(const n of rs){const t=n.R||Math.hypot(n.hx,n.hz);for(let e=Math.floor((n.x-t)/Xs);e<=Math.floor((n.x+t)/Xs);e++)for(let i=Math.floor((n.z-t)/Xs);i<=Math.floor((n.z+t)/Xs);i++){const s=bf(e,i);(Ho.get(s)||Ho.set(s,[]).get(s)).push(n)}}}const Av=(n,t)=>Ho.get(bf(Math.floor(n/Xs),Math.floor(t/Xs)))||[];function cu(n,t){const e=[[Math.sin(n.a),Math.cos(n.a)],[Math.cos(n.a),-Math.sin(n.a)],[Math.sin(t.a),Math.cos(t.a)],[Math.cos(t.a),-Math.sin(t.a)]],i=n.x-t.x,s=n.z-t.z;let r=1e9,o=null;for(const[a,l]of e){const c=f=>Math.abs((Math.sin(f.a)*a+Math.cos(f.a)*l)*f.hz)+Math.abs((Math.cos(f.a)*a-Math.sin(f.a)*l)*f.hx),h=i*a+s*l,u=c(n)+c(t)-Math.abs(h);if(u<=0)return null;u<r&&(r=u,o=h<0?[-a,-l]:[a,l])}return{nx:o[0],nz:o[1],d:r}}function Rv(n,t){const e=t.x-n.x,i=t.z-n.z,s=Math.sin(n.a),r=Math.cos(n.a),o=e*s+i*r,a=e*r-i*s,l=Kt(o,-n.hz,n.hz),c=Kt(a,-n.hx,n.hx);let h=o-l,u=a-c,f=Math.hypot(h,u);if(f>t.R)return null;if(f<1e-4){const d=n.hz-Math.abs(o),g=n.hx-Math.abs(a);return d<g?(h=Math.sign(o)||1,u=0,f=-d):(h=0,u=Math.sign(a)||1,f=-g),{nx:-(h*s+u*r),nz:-(h*r-u*s),d:t.R-f}}return{nx:-(h*s+u*r)/f,nz:-(h*r-u*s)/f,d:t.R-f}}function Cv(n,t){let e=null;const i=(s,r,o,a)=>{n.x+=s.nx*s.d,n.z+=s.nz*s.d;const l=Math.sin(n.a),c=Math.cos(n.a);let h=l*n.vx+c*n.vl,u=c*n.vx-l*n.vl;const f=h-(o?o[0]:0),d=u-(o?o[1]:0),g=f*s.nx+d*s.nz;if(g<0){const v=-g*1.18*a;h+=s.nx*v,u+=s.nz*v;const p=-s.nz,m=s.nx,_=f*p+d*m;h-=p*_*.12*a,u-=m*_*.12*a,n.vx=h*l+u*c,n.vl=h*c-u*l;const M=s.nx*c-s.nz*l;n.r+=Kt(M*g*.1,-1.1,1.1)*a,n.pv+=Kt(-g*.03,-.3,.3),(!e||-g>e.v)&&(e={v:-g,s:r})}};for(const s of Av(n.x,n.z)){if(Math.abs(s.x-n.x)>(s.hx||0)+(s.hz||0)+6||Math.abs(s.z-n.z)>(s.hx||0)+(s.hz||0)+6)continue;const r=s.R?Rv(n,s):cu(n,{x:s.x,z:s.z,a:s.r,hx:s.hx,hz:s.hz});r&&i(r,s,null,s.soft?.25:1)}for(const s of t){if(Math.abs(s.x-n.x)>9||Math.abs(s.z-n.z)>9)continue;const r=cu(n,s);r&&i(r,s,[Math.sin(s.a)*(s.v||0),Math.cos(s.a)*(s.v||0)],s.cone?.02:s.fix?.9:.55)}return e}const Il=[15,3.6,1.6,17,3.6,1.6],pl=Il.reduce((n,t)=>n+t),sc={t:0};function vi(n,t,e=0){let i=((sc.t+e+n.x*.045+n.z*.02+500)%pl+pl)%pl,s=0;for(;i>=Il[s];)i-=Il[s],s++;return Math.abs(t.dx)>Math.abs(t.dz)?s==3?"g":s==4?"y":"r":s==0?"g":s==1?"y":"r"}const rc=n=>n.leg||(n.leg=n.to.legs.find(t=>t.e===n.e&&(t.end?1:-1)==n.d)),hu=["sedan","sedan","suv","suv","hatch","pickup","van","sedan","box","bus"],uu=["white","silver","grey","black","blue","red","navy","sand","green","teal"],Ie={},Ci={};class Lv{constructor(t){this.max=t,this.cars=[],this.want=t,this.r=ur(Date.now()&65535),this.fix=[],this.tk=0,this.lm=0}clear(){this.cars.length=0}spawn(t,e){const i=Bn.filter(s=>s.e.k!="drv"&&!s.none&&s.from.ctl!="x");for(let s=0;s<10;s++){const r=i[Math.floor(this.r()*i.length)],o=Math.floor(this.r()*r.n),a=r.lanes[o],l=this.r()*a.len;a.at(l,Ie);const c=Math.hypot(Ie.x-t.x,Ie.z-t.z),h=r.e.k=="hwy";if(c>(h?420:270)||c<(e?38:75))continue;const u=(Ie.x-t.x)*Math.sin(t.a)+(Ie.z-t.z)*Math.cos(t.a);if(!e&&u>0&&c<(h?230:165)||this.cars.some(v=>Math.hypot(v.x-Ie.x,v.z-Ie.z)<18)||r.e.b.id=="X"&&r.d>0&&r.e.k=="cty"&&this.r()<.4)continue;let f=hu[Math.floor(this.r()*hu.length)];f=="bus"&&(h||this.r()<.5)&&(f="sedan"),f=="box"&&r.e.k=="res"&&(f="hatch");const d=Ce[f],g={t:f,D:r,i:o,line:a,s:l,cn:null,v:e?r.lim*.7:r.lim*.85,x:Ie.x,z:Ie.z,a:Math.atan2(Ie.dx,Ie.dz),y:Jt(Ie.x,Ie.z),c:f=="bus"?Si.yellow:Si[uu[Math.floor(this.r()*uu.length)]],l:[.35,0,0,0],spin:0,steer:0,hx:d.W/2,hz:d.L/2,k:.9+this.r()*.17,w:0,stp:0,acc:0,pitch:0,ai:1,ph:this.r()};return this.pick(g),this.cars.push(g),!0}return!1}pick(t){const e=[];for(const r of t.D.next){const o=r.L.find(a=>a.i==t.i);o&&r.to.e.k!="drv"&&e.push([r,o,r.t?.55:1.3])}if(!e.length){t.nx=null;return}let i=0;for(const r of e)i+=r[2]*(r[0].to.e.k=="ramp"?.5:1);let s=this.r()*i;for(const r of e)if(s-=r[2]*(r[0].to.e.k=="ramp"?.5:1),s<=0){t.nx=r;return}t.nx=e[0]}coming(t,e,i,s,r){for(const o of r?[...this.cars,r]:this.cars){if(o===s)continue;const a=o.x-t.x,l=o.z-t.z,c=a*e.dx+l*e.dz,h=Math.abs(-a*e.dz+l*e.dx);if(c<4||h>e.e.hw+1)continue;const u=-(Math.sin(o.a)*e.dx+Math.cos(o.a)*e.dz)*(o.v||0);if(!(u<.6)&&(c-6)/u<i)return o}return null}inBox(t,e,i){for(const s of i?[...this.cars,i]:this.cars)if(s!==e&&Math.hypot(s.x-t.x,s.z-t.z)<t.r-1.5&&(s.v||0)>-.1){if(s.ai&&!s.cn)continue;return s}return null}step(t,e,i){sc.t+=t,this.lm-=t,this.lm<0&&(this.lm=.15,cv(vi)),this.tk+=t,this.cars.length<this.want&&this.tk>.25&&(this.tk=0,this.spawn(e));const s=this.cars;for(let r=s.length-1;r>=0;r--){const o=s[r],a=Math.hypot(o.x-e.x,o.z-e.z);if(a>(o.D.e.k=="hwy"?620:340)||o.gone||o.w>30&&a>70||o.w>14&&a<11&&Math.abs(e.v)<.5&&(o.hitP||o.w>22)&&o.cn){s.splice(r,1);continue}}for(const r of s){const o=r.D,a=Ce[r.t];let l=o.lim*r.k;r.cn&&(l=r.cn.t?r.cn.t>0?4.6:6.4:Math.min(l,r.cn.to.lim*r.k));const c=r.line.len-r.s;let h=1e9;if(!r.cn&&o.e.ctrl.length>2)for(const N of[8,24,46]){const S=o.d>0?o.s0+r.s+N:o.e.len-o.s0-r.s-N,T=Math.abs(o.e.line.bend(Kt(S,5,o.e.len-5)));T>.002&&(l=Math.min(l,Math.max(5,Math.sqrt(2.6/T))+N*.1))}const u=r.nx;if(!r.cn){const N=rc(o);if(u&&u[0].t&&(l=Math.min(l,Math.sqrt((u[0].t>0?4.6:6.4)**2+2*1.7*Math.max(0,c)))),r.l[1]=u&&u[0].t<0&&c<45&&Math.sin(r.bt||0)>=-2?1:0,r.l[2]=u&&u[0].t>0&&c<45?1:0,N&&N.stops&&c<70){const S=o.to,T=c-a.L/2;if(S.ctl=="light"){const k=vi(S,N),B=r.v*r.v/(2*3.2)<T;if(k=="r"||k=="y"&&B&&!(r.wl>9))h=Math.min(h,T-.6);else if(u&&u[0].t<0){const Y=S.legs.find(I=>I!==N&&I.dx*N.dx+I.dz*N.dz<-.7);Y&&T<14&&this.coming(S,Y,5.2,r,e)&&!(k=="y"&&r.wl>4)&&(h=Math.min(h,T-.4))}k=="g"&&this.stuck(u,r,e)&&T<10&&T>-1&&(h=Math.min(h,T-.4)),h<4&&r.v<.3&&(r.wl=(r.wl||0)+t)}else if(!r.go&&(h=Math.min(h,T-.5),T<2.6&&r.v<.25&&(r.stp+=t,r.stp>1.1))){let k;if(S.ctl=="all"){const B=S.q||(S.q=[]);B.includes(r)||B.push(r);for(let Y=B.length-1;Y>=0;Y--)(B[Y].gone||!s.includes(B[Y])&&B[Y]!==e||B[Y]!==r&&B[Y]!==e&&B[Y].cn)&&B.splice(Y,1);k=B[0]===r&&!this.inBox(S,r,e)&&!(e.wait===S&&e.waitT>r.stp)}else{k=!this.inBox(S,r,e);for(const B of S.legs)k&&!B.stops&&this.coming(S,B,u&&u[0].t>0?4.6:6,r,e)&&(k=!1)}if(k&&i&&i.blocks(S)&&(k=!1),k){r.go=1,r.stp=0;const B=S.q;B&&B.splice(B.indexOf(r),1)}}}if(o.to.ctl=="join"&&o.e.k=="ramp"&&c<90){for(const S of s)S!==r&&S.D.e.k=="hwy"&&Math.abs(S.z+756.3)<2&&S.x>r.x-26&&S.x<r.x+9&&(l=Math.min(l,Math.max(16,S.v-2.5)));e.z<-752&&e.x>r.x-20&&e.x<r.x+8&&(l=Math.min(l,Math.max(14,e.v-3)))}if(sn.on)for(const S of We.xs){const T=We.z-r.z,k=Math.cos(r.a);if(Math.abs(r.x-S)<6&&T*k>0){const B=Math.abs(T)-6.2-a.L/2;B>-1&&B<60&&(h=Math.min(h,B))}}}if(i){for(const N of i.list)if(N.road){const S=N.x-r.x,T=N.z-r.z,k=S*Math.sin(r.a)+T*Math.cos(r.a),B=Math.abs(S*Math.cos(r.a)-T*Math.sin(r.a));k>0&&k<32&&B<4.4&&(h=Math.min(h,k-a.L/2-2.2))}}let f=1e9,d=0;const g=Math.min(75,r.v*2.6+12);for(let N=a.L/2+.5;N<g;N+=N<16?2:4){this.ahead(r,N,Ie);for(const S of this.near4(r,e)){const T=Ie.x-S.x,k=Ie.z-S.z,B=Math.sin(S.a),Y=Math.cos(S.a),I=T*B+k*Y,V=T*Y-k*B;if(Math.abs(I)<S.hz+.35&&Math.abs(V)<S.hx+r.hx-.12){const Z=B*Math.sin(r.a)+Y*Math.cos(r.a);if(Z<-.5&&(S.v||0)>1&&r.cn&&!r.cn.t)continue;f=N-a.L/2,d=Math.max(0,(S.v||0)*Z);break}}if(f<1e8)break}const v=1.9,p=2.4,m=1.5;let _=v*(1-Math.pow(r.v/Math.max(.5,l),4));if(f<1e8){const N=2.4+Math.max(0,r.v*m+r.v*(r.v-d)/(2*Math.sqrt(v*p)));_=Math.min(_,v*(1-Math.pow(r.v/Math.max(.5,l),4)-(N/Math.max(.4,f))**2))}if(h<1e8){const N=Math.max(.05,h);_=Math.min(_,h<.35?-4:-(r.v*r.v)/(2*N)*(r.v*r.v/(2*N)>1.2?1:0)+(r.v*r.v/(2*N)>1.2?0:Math.min(_,1))),h<.4&&r.v<.5&&(_=0,r.v=0)}if(_=Kt(_,-7.5,v),r.acc+=(_-r.acc)*Math.min(1,t*7),r.v=Math.max(0,r.v+_*t),r.v<.15?r.w+=t:r.w=0,r.l[0]=r.acc<-.55||r.v<.1?1.5:.35,r.l[3]=this.lit?1:0,r.s+=r.v*t,r.spin+=r.v/a.wr*t,r.pitch+=(-r.acc*.006-r.pitch)*Math.min(1,t*6),r.s>=r.line.len){const N=r.s-r.line.len;if(r.cn)this.enter(r,r.cn.to,r.nx[1].j),r.s=N;else{if(!r.nx){r.gone=1;continue}r.wl=0,r.go=0,r.stp=0,r.nx[1].p?(r.cn=r.nx[0],r.line=r.nx[1].p,r.s=N):(this.enter(r,r.nx[0].to,r.nx[1].j),r.s=N)}}r.line.at(r.s,Ie),this.ahead(r,Ce[r.t].wz[0]*.9,Ci);const M=r.line.at(Math.max(0,r.s-1.5),{});r.x=Ie.x,r.z=Ie.z;let y=Math.atan2(Ci.x-M.x,Ci.z-M.z);(r.D.e.k=="ramp"||!r.cn)&&(y=Math.atan2(Ie.dx,Ie.dz));let C=y-r.a;C=Math.atan2(Math.sin(C),Math.cos(C)),r.a+=C*Math.min(1,t*(r.cn?7:9)),r.steer=Kt((Math.atan2(Ci.dx,Ci.dz)-r.a+9.4248)%6.28319-3.14159,-.5,.5),r.y=Jt(r.x,r.z);const A=Math.sin(r.a),w=Math.cos(r.a);r.pt=-Math.atan((Jt(r.x+A*2,r.z+w*2)-Jt(r.x-A*2,r.z-w*2))/4)}}enter(t,e,i){t.D=e,t.i=i,t.line=e.lanes[i],t.cn=null,t.s=0,t.go=0,this.pick(t)}stuck(t,e,i){if(!t)return!1;t[0].to.lanes[t[1].j].at(5,Ci);for(const r of this.near4(e,i))if((r.v||0)<.6&&Math.hypot(r.x-Ci.x,r.z-Ci.z)<5.5)return!0;return!1}near4(t,e){if(t.nk===this.cars.length&&t.nt>0)return t.nt--,t.nl;t.nl=[];for(const i of this.cars)i!==t&&Math.abs(i.x-t.x)<85&&Math.abs(i.z-t.z)<85&&t.nl.push(i);for(const i of this.fix)Math.abs(i.x-t.x)<60&&Math.abs(i.z-t.z)<60&&t.nl.push(i);return t.nl.push(e),t.nk=this.cars.length,t.nt=8,t.nl}ahead(t,e,i){const s=t.s+e;if(s<=t.line.len)return t.line.at(s,i);let r=s-t.line.len;if(!t.nx)return t.line.at(t.line.len,i);if(!t.cn&&t.nx[1].p){if(r<=t.nx[1].p.len)return t.nx[1].p.at(r,i);r-=t.nx[1].p.len}return t.nx[0].to.lanes[t.nx[1].j].at(r,i)}}const sn={on:!1,x:0,g:null,len:0,next:0,arm:0};function Pv(){const n=new he,t=[];(s=>{const r=new he,o=(l,c,h,u,f,d,g,v=.5,p=.3)=>{const m=new Pt(new pe(u,f,d),xe({color:g,roughness:v,metalness:p}));m.position.set(l,c,h),m.castShadow=!0,r.add(m)};o(0,1.35,0,17,.6,2.9,1842978),o(-1.2,2.9,0,11.5,2.5,2.3,2050682),o(-1.2,3.2,1.17,11.4,.35,.02,15246620),o(-1.2,3.2,-1.17,11.4,.35,.02,15246620),o(5.6,3.2,0,2.6,3.1,2.8,2050682),o(6.95,3.9,0,.06,.8,2.3,724754,.1),o(7.6,2.3,0,1.6,1.4,2.3,15246620),o(5.6,3.9,0,1.3,.75,2.84,724754,.1);for(const l of[-5,5])o(l,.65,0,3.6,.8,2.4,1118740);const a=new Pt(new pe(.1,.25,.7),new mn({color:16773839,toneMapped:!1}));a.position.set(7,4.55,0),r.add(a),r.userData.o=s,n.add(r),t.push(r)})(0);const i=["#8a3a22","#6b6f73","#3f5a46","#8a3a22","#b88a2e","#4a5a78","#8a3a22"];return i.forEach((s,r)=>{const o=new he,a=Fn(512,128,(f,d,g)=>{f.fillStyle=s,f.fillRect(0,0,d,g);for(let p=0;p<64;p++)f.fillStyle=p&1?"#0003":"#fff1",f.fillRect(p*8,0,4,g);f.fillStyle="#e8e4da",f.font="700 34px Arial",f.fillText(["MAPLE LINE","LAKES & PLAINS","NORTHWAY"][r%3],30,54),f.font="600 20px Arial",f.fillText("ML "+(48210+r*137),30,86);const v=f.createLinearGradient(0,0,0,g);v.addColorStop(0,"#0000"),v.addColorStop(1,"#0007"),f.fillStyle=v,f.fillRect(0,0,d,g)}),l=xe({map:a,roughness:.7}),c=xe({color:s,roughness:.7}),h=new Pt(new pe(15,3.2,2.9),[c,c,c,c,l,l]);h.position.y=2.9,h.castShadow=!0;const u=new Pt(new pe(16,.35,2.4),xe({color:1513755}));u.position.y=1.15,o.add(h,u);for(const f of[-5.4,5.4]){const d=new Pt(new pe(3,.85,2.3),xe({color:1052946}));d.position.set(f,.62,0),o.add(d)}o.userData.o=-(17.6+r*16.8),n.add(o),t.push(o)}),sn.L=t,sn.g=n,sn.len=17.6+i.length*16.8,n.visible=!1,n}function Dv(n,t,e,i){const s=sn;let r=null;for(const a of We.xs)Math.hypot(t.x-a,t.z-We.z)<440&&(r=a);if(s.next-=n,!s.g.visible&&r!==null&&s.next<0&&(s.g.visible=!0,s.x=r-290,s.v=17,s.at=r,s.next=95),s.g.visible){s.x+=s.v*n;for(const a of s.L){const l=s.x+a.userData.o;a.position.set(l,Jt(l,We.z)+.05,We.z),a.rotation.z=Math.atan((Jt(l+5,We.z)-Jt(l-5,We.z))/10)}s.x>s.at+s.len+330&&(s.g.visible=!1)}s.on=s.g.visible&&s.x>s.at-190&&s.x-s.len<s.at+12,s.arm+=Kt((s.on&&s.x>s.at-165?1:0)-s.arm,-n/5,n/5);const o=Math.floor(sc.t*1.7)&1;for(const a of e){a.arm.rotation.z=-(1-s.arm)*1.45;const l=s.on&&Math.abs(a.x-s.at)<30;a.L2.forEach((c,h)=>c.material.color.setRGB(...l&&o==h?[4,.2,.1]:[.07,.008,.006]))}}class Iv{constructor(){this.g=new he,this.list=[]}make(t){const e=ur(t*77+5),i=["#c98d6b","#8a5a3c","#e0ad8b","#5e3b27","#b87a55"][t%5],s=["#b5352c","#2c5a8c","#e2b33c","#3c7a52","#7a4a8c","#d8d4c8"][Math.floor(e()*6)],r=["#2a3346","#3b3a38","#6b5a44","#1f2226"][Math.floor(e()*4)],o=["#1c1410","#3b2416","#7a5a30","#100d0c"][Math.floor(e()*4)],a=new he,l=N=>xe({color:N,roughness:.85}),c=l(s),h=l(r),u=l(i),f=l(o),d=l("#1a1a1c"),g=(N,S,T,k,B,Y=a)=>{const I=new Pt(N,S);return I.position.set(T,k,B),I.castShadow=!0,Y.add(I),I},v=new Yr([[0,0],[.155,.01],[.165,.1],[.15,.24],[.178,.4],[.185,.5],[.13,.58],[.06,.62],[0,.625]].map(N=>new Nt(...N)),16);v.scale(1.12,1,.72),g(v,c,0,.9,0),g(new Tn(.05,.055,.1,10),u,0,1.55,0);const p=new Fi(.112,18,14);p.scale(.9,1.14,1),g(p,u,0,1.69,.01);const m=new Fi(.122,18,12,0,6.3,0,1.75);m.scale(.94,1.12,1.04),g(m,f,0,1.71,-.012),g(new Fi(.018,8,6),u,0,1.675,.125);const _=(N,S,T,k,B,Y,I)=>{const V=new he;V.position.set(N,S,0),a.add(V);const Z=new Un(B,T-B,4,10);g(Z,Y,0,-T/2,0,V);const Q=new he;return Q.position.y=-T,V.add(Q),g(new Un(B*.82,k-B,4,10),I,0,-k/2,0,Q),[V,Q]},M=_(.22,1.44,.27,.25,.046,c,u),y=_(-.22,1.44,.27,.25,.046,c,u),C=_(.085,.92,.43,.42,.072,h,h),A=_(-.085,.92,.43,.42,.072,h,h);for(const N of[C,A]){const S=new pe(.09,.075,.25);g(S,d,0,-.445,.055,N[1])}if(t%3==0){const N=new Pt(new Un(.13,.2,4,10),l("#c4461f"));N.position.set(0,1.24,-.17),N.castShadow=!0,a.add(N)}const w=t%3==0?.8:.96+e()*.08;return a.scale.setScalar(w),this.g.add(a),{g:a,la:M,ra:y,ll:C,rl:A,ph:e()*6,sp:1.25+e()*.25}}add(t,e={}){const i={...this.make(this.list.length+(e.i||0)),pts:t,k:0,t:0,wait:e.wait||0,o:e,x:t[0][0],z:t[0][1],a:0,road:!1,v:0,hx:.3,hz:.3};return this.list.push(i),i}clear(){for(const t of this.list)this.g.remove(t.g);this.list.length=0}blocks(t){return this.list.some(e=>e.road&&Math.hypot(e.x-t.x,e.z-t.z)<t.r+2)}step(t,e){for(const i of this.list){let s=0;const r=i.pts[i.k+1];if(i.wait>0)i.wait-=t,i.wait<=0&&i.o.when&&!i.o.when(e)&&(i.wait=.2);else if(r){const c=r[0]-i.x,h=r[1]-i.z,u=Math.hypot(c,h),f=i.sp*t;let d=Math.atan2(c,h)-i.a;d=Math.atan2(Math.sin(d),Math.cos(d)),i.a+=d*Math.min(1,t*8),u<=f?(i.x=r[0],i.z=r[1],i.k++,i.pts[i.k+1]||(i.o.loop?(i.pts=i.pts.slice().reverse(),i.k=0,i.wait=i.o.loop+Math.random()*6):i.done=1)):(i.x+=c/u*f,i.z+=h/u*f,s=1)}i.v+=((s?i.sp:0)-i.v)*Math.min(1,t*8),i.road=ri(i.x,i.z,4)<.25&&(s||i.wait<=0),i.ph+=i.v*t*4.6;const o=i.v/1.3,a=Math.sin(i.ph),l=Math.cos(i.ph);i.ll[0].rotation.x=-a*.52*o,i.rl[0].rotation.x=a*.52*o,i.ll[1].rotation.x=Math.max(0,l)*.85*o+.05,i.rl[1].rotation.x=Math.max(0,-l)*.85*o+.05,i.la[0].rotation.x=a*.48*o,i.ra[0].rotation.x=-a*.48*o,i.la[1].rotation.x=i.ra[1].rotation.x=-.25-.15*o,i.la[0].rotation.z=.09,i.ra[0].rotation.z=-.09,i.g.position.set(i.x,dn(i.x,i.z)+Math.abs(l)*.025*o,i.z),i.g.rotation.y=i.a}}}const Uv={sedan:[.36,1.165,-.1],suv:[.38,1.39,-.12],hatch:[.35,1.2,-.1]};function Nv(n,t){const e=new he,i=Uv[n],s=i[1]-1.165,r=n=="hatch"?.96:1;e.position.y=s;const o=Fn(256,256,z=>{z.fillStyle="#808080",z.fillRect(0,0,256,256);for(let K=0;K<5200;K++){const j=90+Math.random()*80|0;z.fillStyle=`rgba(${j},${j},${j},.5)`,z.beginPath(),z.arc(Math.random()*256,Math.random()*256,.8+Math.random()*2.2,0,7),z.fill()}},{rep:1});o.colorSpace=yn;const a=(z,K=.75,j=0,it=.6)=>xe({color:z,roughness:K,metalness:j,bumpMap:it?o:null,bumpScale:it,envMapIntensity:2.3}),l=a(2500651),c=a(3617583,.82),h=a(7690559,.7),u=xe({color:460810,roughness:.12,envMapIntensity:.8}),f=xe({color:10132897,roughness:.32,metalness:.9}),d=a(9078398,.95,0,.3),g=(z,K,j,it,ot=0,_t=22)=>{const Ct=[],at=[],zt=[],At=z.length;let Ut=[0];for(let yt=1;yt<At;yt++)Ut.push(Ut[yt-1]+Math.hypot(z[yt][0]-z[yt-1][0],z[yt][1]-z[yt-1][1]));for(let yt=0;yt<=_t;yt++){const Ft=yt/_t,Qt=K+(j-K)*Ft,Gt=ot*Math.pow(Math.abs(Ft*2-1),2.2);for(let wt=0;wt<At;wt++)Ct.push(Qt,z[wt][1],z[wt][0]-Gt),at.push(Qt*4,Ut[wt]*4)}for(let yt=0;yt<_t;yt++)for(let Ft=0;Ft<At-1;Ft++){const Qt=yt*At+Ft,Gt=Qt+At;zt.push(Qt,Qt+1,Gt,Gt,Qt+1,Gt+1)}const Et=new Ae;Et.setAttribute("position",new se(Ct,3)),Et.setAttribute("uv",new se(at,2)),Et.setIndex(zt),Et.computeVertexNormals();const gt=new Pt(Et,it.clone());return gt.material.side=ze,e.add(gt),gt},v=z=>new tf(z.map(K=>new W(K[0],K[1],0)),!1,"centripetal").getPoints(26).map(K=>[K.x,K.y]);g(v([[1.55,.925],[1.25,.945],[.98,.952],[.86,.945],[.8,.918],[.79,.885]]),-.86*r,.86*r,l,.1),g(v([[.79,.885],[.765,.868],[.768,.845],[.775,.825]]),-.86*r,.86*r,h,.1),g(v([[.775,.825],[.8,.8],[.8,.72],[.78,.66],[.83,.58],[.98,.45],[1.1,.3]]),-.86*r,.86*r,c,.1);const p=new Pt(new pe(1.44,.006,.01),f);p.position.set(0,.822,.755),e.add(p);for(const z of[-.66,-.17,.17,.7]){const K=new he,j=new Pt(new pe(.15,.062,.03),u);K.add(j);for(let it=0;it<4;it++){const ot=new Pt(new pe(.138,.004,.02),l);ot.position.set(0,-.021+it*.014,-.012),ot.rotation.x=.5,K.add(ot)}K.position.set(z,.775,.775-.1*Math.pow(Math.abs(z)/.86,2.2)),e.add(K)}const m=document.createElement("canvas");m.width=768,m.height=256;const _=new Zl(m);_.colorSpace=Ne,_.anisotropy=4;const M=new Pt(new Tn(.235,.225,.17,30,1,!0,-1.25,2.5).rotateX(Math.PI/2).rotateZ(0),l.clone());M.material.side=ze,M.scale.set(1,.42,1),M.position.set(i[0],.905,.79),e.add(M);const y=new Pt(new tn(.375,.125),new mn({map:_,toneMapped:!1}));y.position.set(i[0],.935,.765),y.rotation.set(0,Math.PI,0,"YXZ"),y.rotation.x=.28,e.add(y);const C=new Pt(new pe(.395,.14,.012),u);C.position.set(i[0],.934,.775),C.rotation.copy(y.rotation),e.add(C);const A=new mn({color:16777215,toneMapped:!1}),w=new Pt(new tn(.255,.16),A);w.position.set(-0,.965,.7),w.rotation.set(.12,Math.PI-.16,0,"YXZ"),e.add(w);const N=new Pt(new pe(.272,.177,.014),u);N.position.set(0,.965,.708),N.rotation.copy(w.rotation),e.add(N);const S=new Pt(new pe(.25,.3,1.1),c);S.position.set(0,.42,.3),e.add(S);const T=new Pt(new pe(.215,.012,.62),u);T.position.set(0,.576,.46),e.add(T);const k=new Pt(new Un(.1,.26,4,14).rotateX(Math.PI/2),h);k.scale.set(1.1,.55,1),k.position.set(0,.6,-.02),e.add(k);const B=new he;B.position.set(0,.575,.46);const Y=new Pt(new Tn(.011,.014,.12,10),f);Y.position.y=.06;const I=new Pt(new Un(.027,.045,4,12),l);I.position.y=.135,B.add(Y,I),e.add(B);const V=new Pt(new tn(.035,.15).rotateX(-Math.PI/2),new mn({map:Fn(64,256,z=>{z.fillStyle="#07080a",z.fillRect(0,0,64,256),z.fillStyle="#cfd6de",z.font="700 38px Overpass,Arial",z.textAlign="center","PRND".split("").forEach((K,j)=>z.fillText(K,32,48+j*58))}),toneMapped:!1}));V.position.set(.062,.584,.46),V.rotation.y=Math.PI,e.add(V);const Z=new he,Q=new he;Q.position.set(i[0],.815,.475),Q.rotation.set(-.36,0,0),e.add(Q),Q.add(Z);const nt=new Pt(new Ur(.182,.0165,16,60),l);Z.add(nt);for(const[z,K]of[[.35,.75],[2.4,.75]]){const j=new Pt(new Ur(.182,.0175,14,20,K),h);j.rotation.z=z,Z.add(j)}const pt=(z,K,j,it,ot)=>{const _t=new Pt(new pe(j,it,.016),u);_t.position.set(z,K,.004),_t.rotation.z=ot,Z.add(_t);const Ct=new Pt(new pe(j*.98,.004,.02),f);Ct.position.set(z,K+it/2*Math.cos(ot),.002),Ct.rotation.z=ot,Z.add(Ct)};pt(-.112,-.004,.115,.04,.05),pt(.112,-.004,.115,.04,-.05),pt(0,-.115,.04,.115,0);const lt=new Pt(new Tn(.064,.072,.045,30).rotateX(Math.PI/2),l);lt.scale.set(1.12,.92,1),lt.position.z=-.006,Z.add(lt);const dt=new Pt(new pa(.021,24),new ds({roughness:.3,metalness:.6,map:Fn(128,128,z=>{z.fillStyle="#c9ced4",z.fillRect(0,0,128,128),z.strokeStyle="#1c2630",z.lineWidth=13,z.lineCap="round",z.beginPath(),z.moveTo(38,98),z.lineTo(58,30),z.moveTo(90,98),z.lineTo(70,30),z.stroke(),z.setLineDash([12,14]),z.lineWidth=8,z.beginPath(),z.moveTo(64,96),z.lineTo(64,40),z.stroke()})}));dt.rotation.y=Math.PI,dt.position.z=-.03,Z.add(dt);const ut=new Pt(new Tn(.042,.05,.2,18).rotateX(Math.PI/2),l);ut.position.z=.12,Q.add(ut);const tt=[1,-1].map(z=>{const K=new he;K.position.set(z*.04,.01,.07);const j=new Pt(new Un(.0075,.1,4,8).rotateZ(Math.PI/2),l);return j.position.x=z*.075,K.add(j),Q.add(K),K}),rt=xe({color:10250828,roughness:.62,envMapIntensity:1.6}),vt=xe({color:3753562,roughness:.95,envMapIntensity:1.5}),$=[1,-1].map(z=>{const K=new he,j=new Pt(new Un(.031,.045,5,12),rt);j.rotation.z=.15*z,j.scale.set(1,1,.8),j.position.set(.008*z,0,-.016),K.add(j);for(let _t=0;_t<4;_t++){const Ct=new Pt(new Ur(.021,.0088,8,12,3.6),rt);Ct.position.set(0,.03-_t*.0185,0),Ct.rotation.set(Math.PI/2,0,-1.9),K.add(Ct)}const it=new Pt(new Un(.0095,.034,4,8),rt);it.position.set(-.018*z,.034,-.018),it.rotation.set(.3,0,.75*z),K.add(it),Z.add(K);const ot=z*.12;return K.position.set(Math.cos(ot)*.182*z,Math.sin(Math.abs(ot))*.182,0),K.rotation.z=0,K}),st=[1,-1].map(z=>{const K=new Pt(new Un(.04,.3,5,12),vt);return e.add(K),K}),mt=(z,K,j,it)=>{const ot=new he;ot.position.set(z,.36,it);const _t=new Pt(new pe(K,j,.016),l);_t.position.y=-.1;const Ct=new Pt(new pe(.018,.16,.014),f);return Ct.position.set(0,-.02,.02),ot.add(_t,Ct),e.add(ot),ot},xt=mt(i[0]-.1,.055,.14,1),Mt=mt(i[0]+.04,.1,.07,.97),bt=new Pt(new tn(1.36,1.9),d);bt.rotation.x=Math.PI/2,bt.position.set(0,1.372,-.62),e.add(bt);for(const z of[1,-1]){const K=new Pt(new pe(.36,.012,.12),d);K.position.set(z*.37,1.362,.33),K.rotation.x=.1,e.add(K)}const x=new he;x.position.set(.02,1.292,.5);const L=new Pt(new Un(.036,.185,6,16).rotateZ(Math.PI/2),u);L.scale.set(1,.92,.34),x.add(L);const R=new tn(.232,.056,1,1),D=new Pt(R,new mn({color:16777215,toneMapped:!1}));D.position.z=-.0135,D.rotation.y=Math.PI,x.add(D);const U=new Pt(new Tn(.006,.006,.09,8),l);U.position.set(0,.055,.02),x.add(U),x.rotation.set(.1,.3,0,"YXZ"),e.add(x);const F=new Pt(new pe(.046,.62,.004),xe({color:1052690,roughness:.9}));F.position.set(i[0]+.13,.86,.02),F.rotation.set(-.5,0,.55),F.visible=!1,e.add(F);const P=m.getContext("2d");let E="";const b=new W,G=new W,X=new W(0,1,0);return{g:e,E:i,mir:D,scr:w,dim(z){A.color.setScalar(z),y.material.color.setScalar(.5+z*.5)},setMap(z){A.map=z,A.needsUpdate=!0},hood:z=>{},dials(z,K){const j=Math.round(Math.abs(z.vx)*2.23694),it=[j,z.gear,z.on,K.l,K.r,z.belt,K.lights,Math.round(z.rpm/60),z.hb||0,K.lim,K.high,z.odo/160.9|0].join();if(it===E)return;E=it;const ot=768,_t=256;if(P.fillStyle="#06090d",P.fillRect(0,0,ot,_t),!z.on){P.fillStyle="#46505a",P.font="600 34px Overpass,Arial",P.textAlign="center",P.fillText("Hold the brake and press Start",ot/2,_t/2+10),z.belt||(P.fillStyle="#e0322a",P.beginPath(),P.arc(ot/2,60,15,0,7),P.fill()),_.needsUpdate=!0;return}const Ct=(zt,At,Ut,Et,gt)=>{P.lineWidth=15,P.lineCap="round",P.strokeStyle="#1b232b",P.beginPath(),P.arc(zt,140,96,2.36,7.07),P.stroke(),P.strokeStyle=Et,P.beginPath(),P.arc(zt,140,96,2.36,2.36+4.71*Kt(At/Ut,.001,1)),P.stroke(),P.lineWidth=2,P.strokeStyle="#56626e";for(let yt=0;yt<=gt;yt++){const Ft=2.36+4.71*yt/gt;P.beginPath(),P.moveTo(zt+Math.cos(Ft)*80,140+Math.sin(Ft)*80),P.lineTo(zt+Math.cos(Ft)*(yt%2?74:68),140+Math.sin(Ft)*(yt%2?74:68)),P.stroke()}};Ct(138,j,120,K.lim&&j>K.lim+4?"#ff4a3a":"#47c0ff",12),Ct(630,z.rpm,7e3,"#ff9b4a",7),P.textAlign="center",P.fillStyle="#fff",P.font="700 76px Overpass,Arial",P.fillText(j,138,162),P.font="600 22px Overpass,Arial",P.fillStyle="#8fa0b0",P.fillText("MPH",138,196),P.fillStyle="#fff",P.font="700 52px Overpass,Arial",P.fillText((z.rpm/1e3).toFixed(1),630,158),P.font="600 20px Overpass,Arial",P.fillStyle="#8fa0b0",P.fillText("x1000 rpm",630,192),P.font="700 40px Overpass,Arial","PRND".split("").forEach((zt,At)=>{P.fillStyle=z.gear==zt?"#fff":"#46525e",P.fillText(zt,312+At*48,122)}),P.fillStyle="#46525e",P.font="600 22px Overpass,Arial",P.fillText((12480+z.odo/1609.34).toFixed(1)+" mi",384,206);const at=(zt,At,Ut)=>{P.fillStyle=Ut?"#35e07a":"#17212a",P.beginPath(),P.moveTo(zt+At*26,48),P.lineTo(zt,24),P.lineTo(zt,38),P.lineTo(zt-At*22,38),P.lineTo(zt-At*22,58),P.lineTo(zt,58),P.lineTo(zt,72),P.fill()};at(300,-1,K.l),at(468,1,K.r),K.lights&&(P.fillStyle="#35e07a",P.font="700 20px Overpass,Arial",P.fillText(K.high?"HIGH":"LIGHTS",384,52)),z.belt||(P.fillStyle="#ff3b30",P.font="700 22px Overpass,Arial",P.fillText("BELT",384,164)),z.hb&&(P.fillStyle="#ff3b30",P.font="700 20px Overpass,Arial",P.fillText("PARK BRAKE",384,238)),_.needsUpdate=!0},pose(z,K){const j=z.sw*7.4;Z.rotation.z=-j*-1,B.rotation.x={P:.32,R:.12,N:-.05,D:-.24}[z.gear],xt.rotation.x=z.thr*.34,Mt.rotation.x=z.brk*.3,tt[0].rotation.z=K.l?-.16:K.r?.16:0,F.visible=z.belt,$.forEach((it,ot)=>{const _t=ot?-1:1,Ct=1.35,at=Kt(j,-Ct,Ct),zt=at-j,At=(_t>0?.12:Math.PI-.12)+zt*1;it.position.set(Math.cos(At)*.182,Math.sin(At)*.182,0),it.rotation.z=At-(_t>0?0:Math.PI),it.getWorldPosition(b),e.worldToLocal(b);const Ut=G.set(i[0]+_t*.3,.6-0,.1),Et=st[ot],gt=Ut.clone().sub(b),yt=gt.length();Et.position.copy(b).addScaledVector(gt,.5),Et.position.addScaledVector(gt.normalize(),.035),Et.quaternion.setFromUnitVectors(X,gt),Et.scale.set(1,Math.max(.4,(yt-.05)/.38),1)})}}}const Jn={crash:[25,"You hit something","Look far ahead and keep space on every side, so there is always room to stop.",1],red:[25,"You ran a red light","A steady red light means stop before the line and wait for green.",1],stop:[15,"You did not stop at the stop sign","Stop fully behind the white line. The wheels must stand still, then look left, right and left again.",1],roll:[8,"Rolling stop","You slowed down but the wheels never stood still. Count one second at zero before you go."],speed:[6,"Too fast","Stay at or under the number on the speed limit sign. It is a maximum, not a target."],speed2:[15,"Far over the speed limit","At double the speed you need about four times the distance to brake.",1],sig:[5,"No turn signal","Signal at least 100 feet before a turn, so others know your plan."],lane:[5,"Lane change without a signal","Mirror, signal, look over your shoulder, then move."],wrong:[15,"Wrong side of the road","In America you drive on the right. Keep the yellow line on your left.",1],off:[8,"You left the road","Look where you want to go, not at the edge. Your hands follow your eyes."],line:[4,"Between two lanes","Choose one lane and keep the car in the middle of it."],near:[5,"Too close to the car ahead","Pick a sign. When the car ahead passes it, count three seconds. More in rain or at night."],hard:[3,"Hard braking","Brake early and gently. Lift off the gas as soon as you see a reason to slow down."],lights:[5,"Headlights are off","Turn them on at night, in rain and in fog. Others must see you."],belt:[6,"No seat belt","Buckle up before the car moves. Every person, every trip."],rail:[25,"You crossed with the gates down","A train can need a mile to stop. Wait behind the line until the lights stop flashing.",1],ped:[20,"You did not yield to a person","Stop for people in or near a crosswalk and wait until they are across.",1],bus:[25,"You passed a stopped school bus","Red flashing lights mean children are crossing. On a street like this, traffic in both directions must stop.",1],slow:[3,"Too slow for this road","Driving far below the limit surprises the cars behind you."],merge:[5,"Too slow on the ramp","Use the ramp to reach the speed of the traffic, then slide into a gap."],yield:[8,"You took the right of way","The first car to stop goes first. If both stop together, the car on the right goes first."]};class zv{constructor(t){this.g=t,this.reset()}reset(){this.log=[],this.score=100,this.cd={},this.tm={},this.D=null,this.ap=null,this.pt=null,this.li=-1,this.good=0,this.box=null,this.off=0,this.crit=0,this.quiet=!1,this.lastStop=null}fault(t,e){const i=this.g.now;if(this.quiet||i<(this.cd[t]||0))return;this.cd[t]=i+(t=="crash"?4:Jn[t][0]>10?8:12);const s=Jn[t];this.log.push({k:t,t:i,x:e}),this.score=Math.max(0,this.score-s[0]),s[3]&&this.crit++,this.g.onFault(t,s,e)}praise(t,e=1){this.quiet||(this.good+=e,this.g.onGood(t))}hold(t,e,i,s){return this.tm[t]=e?(this.tm[t]||0)+i:0,this.tm[t]>s?(this.tm[t]=0,!0):!1}locate(){const t=this.g.car;let e=null,i=1e9;const s=ec(t.x,t.z,16),r=this.g.guide.r;for(const a of s){if(Math.abs(a.lat)>a.e.hw+3)continue;const l=a.dx*Math.sin(t.a)+a.dz*Math.cos(t.a);let c=Math.max(0,Math.abs(a.lat)-a.e.hw)*6+(1-Math.abs(l))*9+Math.min(20,a.ov*3);this.D&&this.D.e===a.e&&(c-=1.2),a.e.k=="ramp"&&t.z<-748&&(a.e.b.id=="HA"?t.x>300:t.x<2090)&&(c+=r&&r.some(h=>h.e===a.e)&&Math.abs(a.lat)<a.e.hw+1.6?-9:t.z>-754.6?-4:5),c<i&&(i=c,e={...a,h:l})}let o=null;for(const a in Le){const l=Le[a];l.box&&Math.abs(t.x-l.x)<l.r&&Math.abs(t.z-l.z)<l.r&&(l.legs.some(h=>{const u=t.x-l.x,f=t.z-l.z;return u*h.dx+f*h.dz>h.stop-1.5&&Math.abs(-u*h.dz+f*h.dx)<h.e.hw+1})||(o=l))}return this.lot=ir(t.x,t.z,1),this.at=e,this.boxWas=this.box,this.box=o,e}dirOf(t,e){return Bn.find(i=>i.e===t.e&&i.d==(t.e.one?1:e))}step(t){const e=this.g,i=e.car,s=i.v,r=s*Vr,o=this.locate(),a=o?o.h>=0?1:-1:1,l=e.sig;this.lim=null;const c=o&&Math.abs(o.lat)<o.e.hw+.4,h=o&&!this.box&&Math.abs(o.h)>.5&&i.vx>-.3?this.dirOf(o,a):this.D;if(o&&c&&!this.lot?this.lim=o.e.lim:this.lot&&(this.lim=15),i.vx>.6&&!i.belt&&this.hold("belt",!0,t,1.2)&&this.fault("belt"),e.sky.dim&&!e.lightsOn&&s>2&&this.hold("lights",!0,t,6)&&this.fault("lights"),this.lim&&!e.free1&&(this.hold("sp",r>this.lim+(this.lim<=25?6:7)&&r<=this.lim+15,t,2.6)&&this.fault("speed",`${Math.round(r)} in a ${this.lim} zone`),this.hold("sp2",r>this.lim+15,t,1.2)&&this.fault("speed2",`${Math.round(r)} in a ${this.lim} zone`)),this.hold("off",!c&&!this.lot&&!this.box&&s>1.5,t,.9)&&this.fault("off"),i.jx<-6.6&&s>7&&i.brk>.75?this.hold("hb",!0,t,.35)&&this.fault("hard"):this.tm.hb=0,h&&o&&!this.box&&!this.lot){const f=rc(h),d=h.e,g=o.e===d?o.s:0,v=f&&f.stop?h.d>0?d.len-f.stop-g:g-f.stop:1e9,p=v-i.hz;if(this.rem=v,this.front=p,h!==this.D&&(this.enter(h),this.ap=null),f&&f.stop&&p<60&&p>-6){(!this.ap||this.ap.D!==h)&&(this.ap={D:h,l:f,min:99,done:0,wt:0});const _=this.ap;if(p<9&&p>-1.4&&(_.min=Math.min(_.min,s)),f.stops&&p<4.5&&s<.2&&(_.wt+=t,i.wait=h.to,i.waitT=_.wt,!_.said&&_.wt>.7&&h.to.ctl!="light"&&(_.said=1,this.praise("Full stop. Good."))),p<-1.3&&!_.done){_.done=1;const M=h.to,y=M.ctl=="light"?vi(M,f):null,C=M.ctl=="light"?vi(M,f,-.6):null;if(this.pt={D:h,N:M,l:l.l,r:l.r,lt:e.sigT,red:y=="r"&&C=="r",min:_.min,wt:_.wt},i.wait=null,i.waitT=0,M.ctl!="light"&&f.stops&&(_.min>2.4?this.fault("stop"):_.min>.35&&this.fault("roll"),M.ctl=="all"&&_.min<.35)){M.q;const A=e.traffic.inBox(M,null,null);A&&A.ai&&A.cn&&this.fault("yield")}this.pt.red&&_.min>.35&&this.fault("red")}}else i.wait=null,i.waitT=0;!o.e.one&&this.hold("wr",o.lat*a<-.55&&s>1.5&&Math.abs(o.h)>.8&&o.e.k!="drv"&&!e.allowWrong,t,1.3)&&this.fault("wrong");const m=d.n;if(m>1){const _=d.one?o.lat+m*d.lw/2:o.lat*a,M=Math.floor(_/d.lw),y=_/d.lw-M,C=M>=0&&M<m;if(C&&y>.2&&y<.8&&p>1){if(this.li>=0&&M!=this.li&&this.lD===h){const A=M>this.li;!(A?l.r:l.l)&&!(e.now-(A?e.sigRt:e.sigLt)<2.5)?this.fault("lane"):this.praise("Clean lane change.")}this.li=M,this.lD=h}this.hold("ln",C&&(y<.13||y>.87)&&M!=(y<.5?0:m-1)&&s>4&&!l.l&&!l.r,t,3.2)&&this.fault("line")}else this.li=-1;d.k=="ramp"&&d.b.id=="HA"&&i.x>640&&r<42&&this.hold("mg",!0,t,1)&&this.fault("merge"),this.hold("slow",d.lim>=45&&r<d.lim*.55&&p>160&&g>120&&d.len-g>120&&!this.lead(60)&&i.gear=="D"&&!e.slowOk,t,9)&&this.fault("slow")}if(this.pt&&!this.box&&h&&h!==this.pt.D){const f=this.pt,d=f.D.next.find(g=>g.to===h);d&&(d.t&&!(d.t>0?f.r:f.l)?this.fault("sig"):d.t&&this.praise(d.t>0?"Good right turn.":"Good left turn."),f.red&&f.min<=.35&&d.t<=0&&this.fault("red")),this.pt=null}h&&o&&(this.D=h);const u=this.lead(70);if(this.ld=u,u&&s>7){const f=(u.f-i.hz-u.c.hz)/s;this.hold("near",f<1.25&&u.c.v<s+1.5,t,3)&&this.fault("near")}else this.tm.near=0;for(const f of We.xs)if(Math.abs(i.x-f)<7){const d=i.z-We.z;this.rz!==void 0&&this.rz*d<0&&Math.abs(d)<4&&sn.on&&sn.arm>.35&&this.fault("rail"),this.rz=d}for(const f of e.people.list)if(f.road||f.o.near){const d=f.x-i.x,g=f.z-i.z,v=d*Math.sin(i.a)+g*Math.cos(i.a),p=d*Math.cos(i.a)-g*Math.sin(i.a);Math.abs(p)<2.2&&v>-i.hz&&v<i.hz+1.6&&s>1.4&&this.fault("ped")}if(e.bus&&e.bus.red){const f=e.bus,d=i.x-f.x,g=i.z-f.z,v=d*Math.sin(f.a)+g*Math.cos(f.a);this.bf!==void 0&&this.bf*v<0&&Math.hypot(d,g)<14&&s>1&&this.fault("bus"),this.bf=v}else this.bf=void 0}lead(t){const e=this.g.car,i=Math.sin(e.a),s=Math.cos(e.a);let r=null;for(const o of this.g.traffic.cars){const a=o.x-e.x,l=o.z-e.z,c=a*i+l*s;if(c<2||c>t)continue;const h=a*s-l*i;Math.abs(h)<1.6&&Math.cos(o.a-e.a)>.7&&(!r||c<r.f)&&(r={c:o,f:c})}return r}enter(t){this.g.onRoad(t)}}class Ov{constructor(t){this.g=t,this.r=null}set(t,e){this.r=t,this.i=0,this.end=e,this.lost=0,this.done=!1}to(t,e){const i=this.g.rules.D||t,s=tu(i,t);return s?(this.set(s,e),!0):!1}clear(){this.r=null}step(t){if(!this.r)return;const e=this.g.rules,i=e.D||this.r[0],s=this.r.indexOf(i,this.i);if(s>=0)this.i=s,this.lost=0;else if(!e.box&&!e.lot&&(this.lost+=t,this.lost>1.6)){this.lost=0;const l=this.r[this.r.length-1],c=tu(i,l);c&&(this.set(c,this.end),this.g.onReroute&&this.g.onReroute())}this.g.car,this.next=null;let r=this.remOf(i);for(let l=this.i;l<this.r.length-1;l++){const c=this.r[l],h=c.next.find(u=>u.to===this.r[l+1]);if(h&&(h.t||c.to.ctl=="join"&&(this.r[l+1].e.k=="ramp"||c.e.k=="ramp"))){this.next={d:r,t:h.t,to:this.r[l+1],a:c,merge:c.e.k=="ramp"&&c.to.id=="HA",exit:this.r[l+1].e.k=="ramp"&&c.e.k=="hwy",D:c};break}r+=this.r[l+1].e.len}const o=this.r[this.r.length-1];if(this.i==this.r.length-1&&i===o&&e.at){const l=i.d>0?e.at.s:i.e.len-e.at.s;this.left=this.end-l,this.left<3&&(this.done=!0)}else this.left=1e9;let a=0;for(let l=this.i;l<this.r.length;l++)a+=l==this.i?this.remOf(i):l==this.r.length-1?this.end:this.r[l].e.len;this.i==this.r.length-1&&(a=Math.max(0,this.left)),this.total=a}remOf(t){const e=this.g.rules,i=e.at;return!i||i.e!==t.e?0:t.d>0?t.e.len-i.s:i.s}line(t=150){if(!this.r)return[];const e=this.g.rules,i=this.g.car,s=[];let r=0,o=this.i,a=this.r[o],l=e.at,c=Kt(e.li>=0?e.li:0,0,a.n-1);const h={};let u=0;if(l&&l.e!==a.e&&!e.box&&this.r[o+1]&&this.r[o+1].e===l.e&&(o++,a=this.r[o],c=Kt(Math.floor(Math.abs(l.lat)/a.e.lw),0,a.n-1)),l&&l.e!==a.e&&!e.box&&!e.lot)return[];const f=a.lanes[0],d=v=>{const p=this.r[v],m=p.next.find(M=>M.to===this.r[v+1]);if(!m)return null;let _=m.L[0];for(const M of m.L)Math.abs(M.i-c)<Math.abs(_.i-c)&&(_=M);return{n:m,B:_}};l&&l.e===a.e?u=(a.d>0?l.s:a.e.len-l.s)-a.s0:u=0,u=Math.max(0,u)*(f.len/Math.max(1,a.e.len-a.s0-a.s1));let g=e.box&&e.box===a.to&&o<this.r.length-1;for(!g&&l&&l.e!==a.e&&e.box&&o<this.r.length-1&&this.r[o+1].from===e.box&&(g=!0);o<this.r.length&&r<t;){const v=d(o),p=v&&v.B?v.B.i:c,m=a.lanes[Kt(c,0,a.n-1)],_=a.lanes[Kt(p,0,a.n-1)],M=o==this.r.length-1?Math.min(m.len,(this.end-a.s0)*(m.len/Math.max(1,a.e.len-a.s0-a.s1))):m.len;if(!g)for(let C=u+(s.length?0:3);C<=M&&r<t;C+=3){m.at(C,h);let A=h.x,w=h.z;if(p!=c){const N=Kt((C-(M-95))/55,0,1),S=N*N*(3-2*N);_.at(Math.min(C,_.len),h),A+=(h.x-A)*S,w+=(h.z-w)*S}s.push([A,w]),r+=3}if(!v||r>=t)break;let y=1;if(g&&v.B.p){let C=1e9;for(let A=0;A<v.B.p.len;A+=1){v.B.p.at(A,h);const w=Math.hypot(h.x-i.x,h.z-i.z);w<C&&(C=w,y=A+2)}}if(g=!1,v.B.p)for(let C=y;C<v.B.p.len;C+=1.6)v.B.p.at(C,h),s.push([h.x,h.z]),r+=1.6;c=v.B.j,o++,a=this.r[o],u=0}return s}}const ga=(n,t,e)=>Bn.find(i=>i.from.id==n&&i.to.id==t&&(!e||i.e.name==e)),mi=n=>{const t=[];for(let e=0;e<n.length-1;e++){const i=n[e].split(":")[0],[s,r]=n[e+1].split(":");t.push(ga(i,s,r))}return t},ln=(n,t,e={})=>({say:n,test:t,...e}),Se=(n,t,e,i={})=>({say:e,init(s){const r=mi(n),o=r[r.length-1];s.guide.set(r,t<0?o.e.len+t:t)},test:s=>s.guide.done,drive:1,...i}),Cr=(n,t,e,i,s,r,o={})=>({say:r,init(a){a.mark({x:n,z:t,a:e,w:i,l:s,back:o.back})},test(a,l,c){const h=a.car;Math.hypot(h.x-n,h.z-t);const u=Math.abs(Math.atan2(Math.sin(h.a-e),Math.cos(h.a-e))),f=o.any?Math.min(u,Math.PI-u):u,d=(h.x-n)*Math.sin(e)+(h.z-t)*Math.cos(e),g=(h.x-n)*Math.cos(e)-(h.z-t)*Math.sin(e),v=Math.abs(d)<(o.tl||(s-h.hz*2)/2+.35)&&Math.abs(g)<(o.tw||(i-h.hx*2)/2+.12)&&f<(o.ta||.14);return a.markOk(v),l.h=v&&h.v<.12?(l.h||0)+c:0,l.h>.5},end(a){a.mark(null),a.good(o.done||"Right in the box.")},...o}),Uo=n=>n.car.v<.1,ki=[{id:"cabin",name:"Behind the wheel",sub:"Belt, start, gears, signals",time:"3 min",where:"lot",real:1,view:"in",start:n=>n.place(352,140,Math.PI/2),steps:[ln("Welcome. I am Dana, your instructor. This is an automatic car, like most cars in America. First, your seat belt. Press B.",n=>n.car.belt,{key:"belt"}),ln("Now hold the brake pedal down with your right foot, and press the start button.",n=>n.car.on,{key:"start",also:"brake"}),ln("Look at the letters P R N D. P is park, R is reverse, N is neutral, D is drive. A signal light tells others where you want to go. Switch on the left signal.",n=>n.sig.l,{key:"left"}),ln("Good. Now the right signal.",n=>n.sig.r,{key:"right"}),ln("Switch it off again. Then turn on your headlights.",n=>n.lightsOn&&!n.sig.r&&!n.sig.l,{key:"lights"}),ln("Try the horn. Use it only to warn people of danger.",n=>n.horned,{key:"horn"}),ln("Hold the brake and move the selector from P to D. The car will not leave park without the brake. That is a safety lock.",n=>n.car.gear=="D",{key:"gearD",also:"brake"}),ln("Let the brake go slowly and do not touch the gas. The car creeps forward by itself. Feel that? Keep a foot ready on the brake.",(n,t)=>n.car.odo-(t.o??(t.o=n.car.odo))>9,{key:"none"}),ln("Press the brake softly until the car stands still.",n=>Uo(n),{key:"brake"}),ln("Keep your foot on the brake and move the selector to P. Always park before you get out.",n=>n.car.gear=="P"&&Uo(n),{key:"gearP",also:"brake"})]},{id:"pedals",name:"Soft feet",sub:"Smooth gas and smooth stops",time:"3 min",where:"lot",start:n=>{n.place(352,150,Math.PI/2),n.ready()},steps:[ln("Give a little gas. Think of an egg under your shoe. Bring the car to 10 miles per hour.",n=>n.car.v*Vr>9.5,{key:"gas"}),Cr(424,150,Math.PI/2,3.6,7,"Now stop inside the blue box. Brake early, then ease off a little just before the car stops. That takes away the jerk.",{done:"Smooth."}),{say:"Turn the car around. Steer in a wide circle through the lot and come back.",init(n){n.mark({x:372,z:124,a:-Math.PI/2,w:5,l:8,pass:1})},test:n=>Math.hypot(n.car.x-372,n.car.z-124)<4.5,end:n=>n.mark(null)},{say:"Get ready for an emergency stop. Drive to 20 miles per hour toward the end of the lot.",init(n){n.mark(null),n.rules.quiet=!0},test:n=>n.car.v*Vr>18.5,key:"gas"},{say:"Stop! Press the brake as hard as you can!",loud:1,test:(n,t)=>(t.m=Math.max(t.m||0,n.car.brk),Uo(n)),end(n,t){n.rules.quiet=!1,n.good(t.t<3.2?"Good reaction. The pedal shakes when the anti-lock brakes work. Keep pushing.":"Next time press harder at once.")},key:"brake"}]},{id:"steer",name:"Hands on the wheel",sub:"Cones, curves, looking ahead",time:"3 min",where:"lot",start:n=>{n.place(349,101,Math.PI/2),n.ready();for(let t=0;t<6;t++)n.cone(364+t*13,101);for(let t=0;t<7;t++){const e=Math.PI/2-t/6*Math.PI;n.cone(424+Math.cos(e)*9-3,128+Math.sin(e)*-9)}},steps:[{say:"Drive in and out between the cones, slowly, about 8 miles per hour. Look at the gap you want, not at the cone.",init(n){n.gates=[0,1,2,3,4].map(t=>({x:370.5+t*13,z:101+(t%2?-1:1)*0,a:Math.PI/2,w:9})),n.gateI=0,n.side=[1,-1,1,-1,1]},test(n,t){const e=n.car,i=n.gateI;if(i>4)return!0;const s=364+i*13;if(e.x>s+.2){const r=e.z-101;if(Math.abs(r)<7&&Math.sign(r)!=0){const o=Math.sign(r);i==0||o==-n.last?n.sound.tick(1):n.say("Go to the other side of the next cone."),n.last=o}n.gateI++}return!1},end:n=>{n.good("Nice and calm.")}},{say:"Now turn left and circle around the back of the lot.",init(n){n.mark({x:404,z:160,a:-Math.PI/2,w:7,l:7,pass:1})},test:n=>Math.hypot(n.car.x-404,n.car.z-160)<5.5,end:n=>n.mark(null)},Cr(361.1,170,-Math.PI/2,4,8,"Finish in the blue box. Turn the wheel back straight early, so the car does not swing past.")]},{id:"back",name:"Going backward",sub:"Reverse and park in a bay",time:"4 min",where:"lot",start:n=>{n.place(395,150,Math.PI/2),n.ready(),n.fix("suv",400.65,87.5,Math.PI,"silver"),n.fix("hatch",406.65,87.5,Math.PI,"blue")},steps:[{say:"Put the car in reverse. Hold the brake first. Then look over your right shoulder through the back window, not only at the screen.",test:n=>n.car.gear=="R",key:"gearR",also:"brake"},Cr(372,150,Math.PI/2,3.8,7.5,"Go back slowly into the blue box. Turn the wheel the way you want the back of the car to go.",{back:1,done:"Good control."}),{say:"Now drive forward toward the empty bay between the two parked cars, on the far side. Stay wide, two car widths away from the bays.",init(n){n.mark({x:397,z:97.5,a:Math.PI/2,w:4.6,l:8,pass:1})},test:n=>Math.hypot(n.car.x-397,n.car.z-97.5)<5,end:n=>n.mark(null)},Cr(403.65,87.2,Math.PI,2.9,6,"Park nose first between the silver car and the blue car. If it is crooked, go back and try again. That is normal.",{tw:.55,tl:.9,ta:.16,done:"Parked. Both lines are free."}),ln("Selector to P. You are parked.",n=>n.car.gear=="P",{key:"gearP",also:"brake"})]},{id:"first",name:"First street",sub:"Right turns, left turns, signals",time:"5 min",where:"town",traffic:4,start:n=>{n.place(366,138.3,-Math.PI/2),n.ready(),n.rules.quiet=!1},steps:[Se(["D","E5","E4","R4"],-40,"We leave the lot and take Elm Street. The speed limit is 25. Follow the blue line. Signal about 100 feet before every turn."),Se(["E4","R4","R2:Oak Dr"],-60,"This is Orchard Avenue. Next we turn right onto Oak Drive. Slow down before the turn, not in it."),Se(["R4","R2:Oak Dr","E2","E3"],60,"At the end of Oak Drive there is a stop sign. Stop behind the white line, look left, right, left, then turn right. At the four-way stop turn right again."),Se(["E2","E3","E4","E5"],70,"Straight ahead now. Keep the car in the middle of your lane. Look far down the street.",{after:n=>n.good("That was your first trip through town.")})]},{id:"stops",name:"Four-way stops",sub:"Who goes first?",time:"5 min",where:"town",traffic:14,start:n=>{n.on("E5","E4",30),n.ready()},steps:[Se(["E5","E4","M4"],50,"At a four-way stop, everybody stops. The first car to stop goes first. If two stop together, the car on the right goes first. Turn right at the stop sign."),Se(["E4","M4","N4","N3"],50,"Go straight through the light when it is green. At the next stop sign turn left. Wait until it is your turn."),Se(["N4","N3","N2","M2"],50,"Straight at the light, then left at the stop sign."),Se(["N2","M2","E2","E3"],70,"One more. At Elm Street turn left. Remember: full stop, count one.")]},{id:"lights",name:"Traffic lights",sub:"Left on green, right on red",time:"6 min",where:"town",traffic:16,start:n=>{n.on("M1","M2",26,1),n.ready()},steps:[Se(["M1","M2","M3"],90,"Main Street has two lanes in each direction. Keep right unless you pass or turn left. Yellow means the light is about to turn red: stop if you can do it safely."),Se(["M2","M3","M4","N4"],45,"At Orchard Avenue turn left. Move to the left lane first: mirror, signal, shoulder check. Green does not mean go for you alone. Cars that come straight at you go first."),Se(["M4","N4","N3","M3"],50,"Turn left at the stop sign, then left again at the light onto Depot Avenue."),Se(["N3","M3","M2","E2"],40,"Now turn right onto Main Street. If the light is red you may turn right after a full stop, when the road is clear and no sign forbids it. After that turn left onto Center Avenue.")]},{id:"people",name:"People first",sub:"School zone, crosswalks, school bus",time:"5 min",where:"town",traffic:6,start(n){n.on("N1","M1",24),n.ready();const t=n.people;t.clear(),t.add([[-271,123.6],[-289,123.6]],{wait:.1,when:e=>e.z>70&&e.z<112&&Math.abs(e.x+280)<8}),t.add([[-270,125],[-289.5,124.8]],{wait:.1,i:3,when:e=>e.z>70&&e.z<112&&Math.abs(e.x+280)<8}),t.add([[-271.5,60],[-271.5,20]],{loop:6}),t.add([[-288.4,30],[-288.4,95]],{loop:5,i:4}),t.add([[-149,131],[-149,149.5]],{wait:.1,i:1,near:1,when:e=>Math.abs(e.z-140)<8&&e.x>-205&&e.x<-160}),t.add([[-117,133],[-60,133]],{loop:9,i:2}),t.add([[-40,297.4],[40,297.4]],{loop:4,i:5}),n.putBus(18,288.2,-Math.PI/2)},steps:[Se(["N1","M1","E1"],100,"This is School Street. The limit in the school zone is 20. Children do not always look, so you look for them. Somebody may want to cross at the end."),{say:"Wait for people in the crosswalk until they are all the way across. Then turn left onto Elm Street.",init(n){const t=mi(["M1","E1","E2"]);n.guide.set(t,60)},test:n=>n.guide.done,drive:1},Se(["E1","E2","R2"],80,"Turn right at the four-way stop. Look for people on both sides before you move."),{say:"Turn left onto Oak Drive. If you see a school bus with flashing red lights: stop, on both sides of the road, and wait until the lights go off.",init(n){const t=mi(["E2","R2","R4:Oak Dr"]);n.guide.set(t,232)},test:n=>n.guide.done,drive:1}]},{id:"parallel",name:"Parallel parking",sub:"The part everybody fears",time:"5 min",where:"town",traffic:3,start(n){n.on("E2","E3",22),n.ready();const t=n.world.bays.filter(s=>s.par&&s.e.a.id=="E2"&&s.sd>0),e=t[6];n.pb=e;const i=e.z+.1;n.fix("sedan",t[5].x-.55,i,e.a,"grey"),n.fix("suv",t[7].x+.75,i,e.a,"red"),n.fix("hatch",t[8].x+1.1,i,e.a,"white"),n.fix("sedan",t[4].x-1,i,e.a,"navy")},steps:[{say:"We park between the grey car and the red car on the right. Signal right, drive past the free space and stop next to the red car, about two feet away.",init(n){const t=n.pb;n.mark({x:t.x+7.6,z:142.55,a:Math.PI/2,w:3,l:6.6})},test(n,t,e){const i=n.car,s=n.pb,r=Math.abs(i.x-s.x-7.6)<1.9&&Math.abs(i.z-142.55)<.95;return n.markOk(r),t.h=r&&i.v<.12?(t.h||0)+e:0,t.h>.4},end:n=>n.mark(null)},{say:"Shift to reverse. Turn the wheel all the way to the right and roll back slowly. When you see the whole front of the grey car in your left mirror, turn the wheel to the left.",init(n){const t=n.pb;n.mark({x:t.x+.1,z:t.z+.06,a:t.a,w:2.5,l:7.6,back:1})},test(n,t,e){const i=n.car,s=n.pb,r=Math.abs(i.x-s.x-.1)<1.4&&Math.abs(i.z-s.z-.06)<.42&&Math.abs(Math.atan2(Math.sin(i.a-s.a),Math.cos(i.a-s.a)))<.1;return n.markOk(r),t.h=r&&i.v<.1?(t.h||0)+e:0,t.h>.5},end(n){n.mark(null);const t=(146.1-(n.car.z+n.car.hx))*39.37;n.good("Parked, "+Math.max(1,Math.round(t))+" inches from the curb.")},key:"gearR",also:"brake"},ln("Close enough. Many states want 12 inches or less from the curb. Shift to P.",n=>n.car.gear=="P",{key:"gearP",also:"brake"})]},{id:"country",name:"Country road",sub:"55 mph, curves, railway crossing",time:"6 min",where:"country",traffic:12,start:n=>{n.on("M5","X",1250),n.ready(),n.car.vx=18,n.car.gi=4,sn.next=9999},steps:[Se(["M5","X"],1650,"County Road 12. The limit is 55. Hold a steady speed and keep three seconds behind the car ahead. Double yellow line means no passing."),Se(["M5","X"],2010,"A curve is coming. Yellow signs warn you early. Slow down before the curve, then hold the speed through it."),{say:"A round yellow sign with R R: railway ahead. When the red lights flash and the gates come down, stop before the line and wait.",init(n){n.guide.set(mi(["M5","X"]),2420),sn.next=9999,n.trainAt=2015},test(n){const t=n.rules.at;return n.trainAt&&t&&t.s>n.trainAt&&(sn.next=-1,n.trainAt=0),n.guide.done},end:n=>n.good("Never race a train."),drive:1}]},{id:"interstate",name:"Interstate",sub:"Merge, change lanes, exit",time:"5 min",where:"interstate",traffic:18,start:n=>{n.on("J","W",150),n.ready(),n.car.vx=11,n.car.gi=2},steps:[{say:"We take Interstate 48 East. The ramp is there to build up speed. Look over your left shoulder for a gap.",init(n){n.guide.set(mi(["J","W","HA","HB"]),40)},test:n=>n.guide.done,drive:1},{say:"Good. You are on the interstate, limit 65. Now change to the middle lane: mirror, signal, shoulder check, move.",init(n){n.guide.set(mi(["HA","HB"]),1e3)},test:n=>n.rules.li==1,key:"left",drive:1},{say:"Now go back to the right lane. The left lanes are for passing.",test:n=>n.rules.li==2,key:"right",drive:1},{say:"Exit 9 is ours. Signal, move into the exit lane, and slow down only after you have left the interstate.",init(n){n.guide.set(mi(["HA","HB","X"]),440)},test:n=>n.guide.done,drive:1},{say:"Stop at the end of the ramp. You came down from 65, so 25 feels very slow now. Trust the speedometer, not the feeling.",init(n){n.guide.set(mi(["HB","X"]),462)},test:n=>Uo(n)&&n.rules.front<8&&n.rules.front>-1.2,end:n=>n.good("That was a clean exit."),key:"brake"}]},{id:"storm",name:"Rain at night",sub:"Lights, distance, soft hands",time:"5 min",where:"town",traffic:10,hour:"night",sky:"rain",start:n=>{n.on("M4","M3",30,1),n.ready(),n.lightsOn=!1},steps:[ln("It is dark and it rains. Turn on your headlights before you move. In many states the law says: wipers on, lights on.",n=>n.lightsOn,{key:"lights"}),Se(["M4","M3","M2","M1","J"],140,"A wet road needs about twice the distance to stop. Leave more space, brake earlier, and steer softly."),Se(["M1","J"],760,"River Road has bends and no street lamps. Drive only as fast as you can see. If you cannot stop inside your light, you are too fast.",{slow:1}),Se(["M1","J","N3"],110,"At the stop sign turn right, back to town. If the car ever slides, look where you want to go and steer there gently. No hard brake.")]}],xa={id:"test",name:"Road test",sub:"Everything together",time:"8 min",where:"town",traffic:14,test:1,start:n=>{n.place(366,138.3,-Math.PI/2),n.rules.reset()},steps:[ln("This is your road test. I only give directions now. You need 75 points, and no dangerous mistake. Get the car ready.",n=>n.car.belt&&n.car.on&&n.car.gear=="D",{key:"belt"}),Se(["D","E5","M5","M4"],60,"Leave the lot. Turn right, then left onto Main Street."),Se(["M5","M4","M3","N3"],50,"Turn right onto Depot Avenue at the second light."),Se(["M3","N3","N2","M2"],50,"Turn left at the light, then left again at the stop sign."),Se(["N2","M2","E2","R2"],60,"Go straight, then straight again at the four-way stop."),Se(["E2","R2","R4:Oak Dr","E4"],60,"Turn left onto Oak Drive, then left onto Orchard Avenue."),{say:"Turn right onto Elm Street and drive back to the practice lot.",init(n){n.guide.set(mi(["R4","E4","E5","D"]),52)},test:n=>n.guide.done,drive:1},Cr(354.35,192.2,0,2.95,6.4,"Last task. Park in the marked bay, nose first, and shift to P.",{tw:.62,tl:1.1,ta:.2,done:"Parked."}),ln("Shift to P.",n=>n.car.gear=="P",{key:"gearP",also:"brake"})]},js=[["Practice lot","E5","D",45],["Market","N3","N4",74],["School","N1","M1",110],["Gas station","M5","X",36],["Willow Loop","R2","R4:Willow Loop",260],["Farms, County Rd 12","M5","X",1200],["Exit 9","HB","X",440],["River Road","M1","J",620],["Town center","M2","M3",70]];class Fv{constructor(){this.on=!0,this.voice=!0,this.c=null}start(){if(this.c){this.c.resume&&this.c.resume();return}const t=window.AudioContext||window.webkitAudioContext;if(!t)return;const e=this.c=new t,i=this.m=e.createGain();i.gain.value=this.on?.55:0;const s=e.createDynamicsCompressor();i.connect(s),s.connect(e.destination);const r=e.createBuffer(1,e.sampleRate*2,e.sampleRate),o=r.getChannelData(0);let a=0;for(let v=0;v<o.length;v++){const p=Math.random()*2-1;a=a*.97+p*.03,o[v]=p*.35+a*2.2}this.n=r;const l=v=>{const p=e.createGain();return p.gain.value=v,p},c=(v,p,m=.7)=>{const _=e.createBiquadFilter();return _.type=v,_.frequency.value=p,_.Q.value=m,_},h=this.e={o:[],g:l(0),f:c("lowpass",420,1.1)};[[1,"sawtooth",.3],[2,"triangle",.42],[.5,"sine",.55],[3,"triangle",.1]].forEach(([v,p,m])=>{const _=e.createOscillator();_.type=p,_.frequency.value=25*v;const M=l(m);_.connect(M),M.connect(h.f),_.start(),h.o.push([_,v])});const u=e.createBufferSource();u.buffer=r,u.loop=!0;const f=c("bandpass",160,.8),d=l(.35);u.connect(f),f.connect(d),d.connect(h.f),u.start(),h.bf=f,h.f.connect(h.g),h.g.connect(i);const g=(v,p)=>{const m=e.createBufferSource();return m.buffer=r,m.loop=!0,m.connect(v),v.connect(p),p.connect(i),m.start(),{f:v,g:p}};this.road=g(c("lowpass",300),l(0)),this.wind=g(c("bandpass",700,.5),l(0)),this.rain=g(c("highpass",1800,.4),l(0)),this.scr=g(c("bandpass",900,6),l(0)),this.grav=g(c("bandpass",420,.9),l(0))}set(t){this.on=t,this.m&&this.m.gain.setTargetAtTime(t?.55:0,this.c.currentTime,.05)}run(t,e){if(!this.c)return;const i=this.c.currentTime,s=(l,c,h=.06)=>l.setTargetAtTime(c,i,h),r=t.v,o=Math.max(0,t.rpm),a=o/60*2;for(const[l,c]of this.e.o)s(l.frequency,Math.max(8,a*c*.5+0),.03);s(this.e.f.frequency,220+o*.16+t.thr*900,.05),s(this.e.bf.frequency,80+a*1.6),s(this.e.g.gain,o>200?(.11+t.thr*.2+Math.min(1,o/6500)*.09)*(e.in?.62:1):0,.05),s(this.road.g.gain,Math.min(.5,r*.0125)*(e.in?.8:.6)),s(this.road.f.frequency,130+r*13),s(this.wind.g.gain,Math.min(.3,Math.max(0,r-9)**1.4*.0022)),s(this.wind.f.frequency,420+r*17),s(this.rain.g.gain,e.rain?e.in?.1:.15:0,.3),s(this.scr.g.gain,t.slip>.17&&r>5?Math.min(.32,(t.slip-.17)*1.6):t.abs?.1:0,.03),s(this.scr.f.frequency,760+r*9+Math.sin(i*31)*40),s(this.grav.g.gain,e.off&&r>1?Math.min(.42,.1+r*.02):0,.08)}quiet(){if(this.c)for(const t of[this.e.g,this.road.g,this.wind.g,this.rain.g,this.scr.g,this.grav.g])t.gain.setTargetAtTime(0,this.c.currentTime,.1)}tone(t,e,i=.12,s="sine",r=0,o){if(!this.c)return;const a=this.c,l=a.createOscillator(),c=a.createGain(),h=a.currentTime+r;l.type=s,l.frequency.setValueAtTime(t,h),o&&l.frequency.exponentialRampToValueAtTime(o,h+e),c.gain.setValueAtTime(0,h),c.gain.linearRampToValueAtTime(i,h+.008),c.gain.exponentialRampToValueAtTime(8e-4,h+e),l.connect(c),c.connect(this.m),l.start(h),l.stop(h+e+.05)}burst(t,e,i,s=0){if(!this.c)return;const r=this.c,o=r.createBufferSource(),a=r.createGain(),l=r.createBiquadFilter(),c=r.currentTime+s;o.buffer=this.n,l.type="lowpass",l.frequency.value=i,a.gain.setValueAtTime(e,c),a.gain.exponentialRampToValueAtTime(.001,c+t),o.connect(l),l.connect(a),a.connect(this.m),o.start(c,Math.random()),o.stop(c+t+.05)}tick(t){this.burst(.025,.5,t?3800:2600),this.tone(t?1250:900,.022,.05,"square")}horn(t){if(this.c){if(t&&!this.h){const e=this.c.createGain();e.gain.value=0,e.gain.setTargetAtTime(.2,this.c.currentTime,.012);const i=this.c.createBiquadFilter();i.type="lowpass",i.frequency.value=2300,i.connect(e),e.connect(this.m);const s=[415,522].map(r=>{const o=this.c.createOscillator();return o.type="sawtooth",o.frequency.value=r,o.connect(i),o.start(),o});this.h={g:e,o:s}}else if(!t&&this.h){const e=this.h;this.h=null,e.g.gain.setTargetAtTime(0,this.c.currentTime,.03),setTimeout(()=>e.o.forEach(i=>i.stop()),250)}}}good(){[660,880,1320].forEach((t,e)=>this.tone(t,.22,.09,"sine",e*.07))}bad(){this.tone(300,.18,.12,"triangle",0,220),this.tone(220,.28,.12,"triangle",.14,160)}chime(){this.tone(880,.5,.09),this.tone(698,.6,.08,"sine",.22)}win(){[523,659,784,1047,1319].forEach((t,e)=>this.tone(t,.5,.09,"triangle",e*.11))}click(){this.tone(620,.045,.06,"triangle")}crash(t){const e=Math.min(1,t/9);if(this.burst(.45,.5+.8*e,900+e*2200),this.burst(.18,.9*e+.2,260),e>.5)for(let i=0;i<5;i++)this.tone(1800+Math.random()*2600,.14,.03,"square",.03+Math.random()*.2)}starter(){this.burst(.6,.35,900);for(let t=0;t<5;t++)this.tone(70+t*4,.1,.2,"sawtooth",t*.1);this.burst(.35,.6,420,.52)}belt(){this.burst(.03,.7,3e3),this.burst(.03,.8,4200,.16)}train(){for(const t of[311,370,466,554])this.tone(t,2.2,.07,"sawtooth")}say(t,e){if(!(!this.voice||!this.on||!window.speechSynthesis))try{const i=speechSynthesis;if(e)i.cancel();else if(i.pending)return;const s=new SpeechSynthesisUtterance(t),r=i.getVoices().filter(o=>/en[-_]US/i.test(o.lang));s.voice=r.find(o=>/natural|google us|samantha|aria|jenny/i.test(o.name))||r[0]||null,s.lang="en-US",s.rate=1.02,s.volume=.9,i.speak(s)}catch{}}hush(){try{window.speechSynthesis&&speechSynthesis.cancel()}catch{}}}const St=n=>document.getElementById(n),wf=(n,t="")=>`<svg viewBox="0 0 24 24" ${t}>${n}</svg>`,oc={left:'<path d="M17 21v-8a4 4 0 00-4-4H5M9.500 4.500L5 9l4.500 4.500"/>',right:'<path d="M7 21v-8a4 4 0 014-4h8M14.500 4.500L19 9l-4.500 4.500"/>',straight:'<path d="M12 21V4M7 9l5-5 5 5"/>',merge:'<path d="M8 21V4M4 8l4-4 4 4M18 20c0-5-4-6-9.500-9.500"/>',exit:'<path d="M7 21V4M7 14c0-4 5-4 11-9M12.500 4.500H18.500V10.500"/>',flag:'<path d="M6 21V4M6 5h11l-2.500 4L17 13H6"/>',warn:'<path d="M12 4L2.500 20h19zM12 10v4.500M12 17.300v.2"/>',ok:'<circle cx="12" cy="12" r="9"/><path d="M8 12.300l2.800 2.800L16 9.700"/>',star:'<path d="M12 3l2.700 5.700 6.300.8-4.600 4.300 1.200 6.200L12 17l-5.600 3 1.200-6.200L3 9.500l6.300-.8z"/>',belt:'<circle cx="12" cy="5" r="2.600"/><path d="M6.500 21c0-7 1.500-11 5.500-11s5.500 4 5.500 11M8 20l8.500-8"/>',lamp:'<path d="M12 5c5 0 9 3 9 7s-4 7-9 7zM8 7H3M7 12H2M8 17H3"/>',eng:'<path d="M12 3v8M7 6.500a7.500 7.500 0 1010 0"/>',hb:'<circle cx="12" cy="12" r="6"/><path d="M12 9v3.500M12 15v.1M4.500 5.500a10 10 0 000 13M19.500 5.500a10 10 0 010 13"/>'},as=(n,t)=>wf(oc[n],t),Ef=(n,t=3)=>Array.from({length:t},(e,i)=>wf(oc.star,i<n?'class="f"':"")).join(""),Tf=n=>`<b>${"LANEWISE".split("").map((t,e)=>`<span style="animation-delay:${e*.055}s">${t}</span>`).join("")}</b><u></u><small>${n||"AMERICAN DRIVING SCHOOL"}</small>`,kv={hwy:12,main:14.8,cty:9.4,dep:9.4,riv:9,ramp:7,st:7.8,stp:12.2,res:8.4,drv:7.2};function Af(n,t){const e=n.getContext("2d"),i=n.width,s=n.height,r=t.k,o=t.x,a=t.z;e.setTransform(1,0,0,1,0,0),e.fillStyle="#dbe5d3",e.fillRect(0,0,i,s),e.translate(i/2,s*(t.fy||.5)),t.a!==void 0&&e.rotate(t.a-Math.PI),e.scale(r,r),e.translate(-o,-a);const l=Math.hypot(i,s)/r*.62,c=(f,d)=>Math.abs(f-o)<l&&Math.abs(d-a)<l;e.fillStyle="#e9e4d8",e.fillRect(-290,-62,580,124),e.fillStyle="#c9d6be";for(const f of nc)e.fillStyle="#c4c8c6",e.fillRect(f.x0,f.z0,f.x1-f.x0,f.z1-f.z0);e.lineCap="round",e.lineJoin="round",e.strokeStyle="#8b8f92",e.lineWidth=2.4,e.setLineDash([5,4]),e.beginPath(),e.moveTo(-1500,We.z),e.lineTo(3500,We.z),e.stroke(),e.setLineDash([]),e.strokeStyle="#7d93b5",e.lineWidth=14,e.beginPath(),e.moveTo(-1500,-785),e.lineTo(3500,-785),e.stroke();const h=(t.big?3.2:0)/r;for(const f of[0,1])for(const d of _e){const g=d.line;let v=!1;for(let _=0;_<g.n;_+=6)if(c(g.x[_],g.z[_])){v=!0;break}if(!v)continue;const p=Math.max(kv[d.k],h*(d.k=="hwy"?1.6:1));e.strokeStyle=f?d.k=="hwy"?"#6f8fc4":d.k=="main"||d.k=="cty"?"#fff3c9":"#ffffff":d.k=="hwy"?"#4d6796":"#a7aea6",e.lineWidth=f?p:p+2.4+(t.big?1/r:0),e.beginPath(),e.moveTo(g.x[0],g.z[0]);const m=d.ctrl.length>2?2:g.n-1;for(let _=m;_<g.n;_+=m)e.lineTo(g.x[_],g.z[_]);e.lineTo(g.x[g.n-1],g.z[g.n-1]),e.stroke()}if(t.route){e.strokeStyle="#1467e8",e.lineWidth=Math.max(6.5,4.5/r),e.beginPath();let f=1;t.route.forEach((v,p)=>{const m=v.e.line,_=v.e.len;let M=0,y=_;p==0&&t.from!==void 0&&(M=t.from),p==t.route.length-1&&(y=t.end);const C=v.e.ctrl.length>2?Math.ceil((y-M)/10):1,A={};for(let w=0;w<=C;w++){const N=Vt(M,y,w/C);m.at(v.d>0?N:_-N,A),f?e.moveTo(A.x,A.z):e.lineTo(A.x,A.z),f=0}}),e.stroke();const d=t.route[t.route.length-1],g=d.e.line.at(d.d>0?t.end:d.e.len-t.end);e.fillStyle="#c5202a",e.strokeStyle="#fff",e.lineWidth=2/r,e.beginPath(),e.arc(g.x,g.z,7/r*(t.big?1.1:.8),0,7),e.fill(),e.stroke()}for(const f of Object.values(Le))if(!(!c(f.x,f.z)||r<.5)){if(f.ctl=="light")e.fillStyle="#222",e.fillRect(f.x-2.6,f.z-5.5,5.2,11),[["#e33",-3.4],["#fb0",0],["#2b5",3.4]].forEach(([d,g])=>{e.fillStyle=d,e.beginPath(),e.arc(f.x,f.z+g,1.35,0,7),e.fill()});else if(f.ctl=="all"){e.fillStyle="#c5202a",e.beginPath();for(let d=0;d<8;d++){const g=.3927+d*.7854;e.lineTo(f.x+Math.cos(g)*5,f.z+Math.sin(g)*5)}e.fill()}}for(const f of t.cars||[])c(f.x,f.z)&&(e.save(),e.translate(f.x,f.z),e.rotate(-f.a),e.fillStyle="#4a5560",e.fillRect(-1.2,-2.5,2.4,5),e.restore());if(t.names){e.fillStyle="#38473d",e.textAlign="center",e.textBaseline="middle",e.font=`800 ${13/r}px Overpass,Arial`,e.strokeStyle="#ffffffd0",e.lineWidth=3.5/r;const f=new Set;for(const d of _e){if(f.has(d.name)||d.len*r<60)continue;f.add(d.name);const g=d.line.at(d.len*.5);e.save(),e.translate(g.x,g.z);let v=Math.atan2(g.dz,g.dx);v>1.6&&(v-=Math.PI),v<-1.5&&(v+=Math.PI),e.rotate(v),e.strokeText(d.name,0,-13/r),e.fillText(d.name,0,-13/r),e.restore()}for(const[d,g,v]of t.places||[])e.beginPath(),e.fillStyle="#0b6b3a",e.arc(g,v,5/r,0,7),e.fill()}e.save(),e.translate(t.me.x,t.me.z),e.rotate(Math.PI-t.me.a);const u=t.big?1/r*8:7.5;e.scale(u/7.5*1,u/7.5*1),e.beginPath(),e.moveTo(0,-9),e.lineTo(6.5,8),e.lineTo(0,4.6),e.lineTo(-6.5,8),e.closePath(),e.fillStyle="#1467e8",e.fill(),e.lineWidth=2,e.strokeStyle="#fff",e.stroke(),e.restore()}const Bv=n=>{const t=n*kx;return t<950?Math.max(0,Math.round(t/50)*50)+" ft":(n/1609.34).toFixed(1)+" mi"},Zt={les:{},test:0,car:"sedan",col:"red",q:-1,gear:"auto",voice:!0,line:!0,snd:!0,cam:0,free:{p:"Town center",h:"day",w:"clear",t:10}};try{Object.assign(Zt,JSON.parse(localStorage.getItem("lw_save")||"{}"))}catch{}const Rn=()=>{try{localStorage.setItem("lw_save",JSON.stringify(Zt));const n=Object.values(Zt.les).filter(t=>t>=60).length;String(n)!==localStorage.getItem("lw_done")&&localStorage.setItem("lw_done",n)}catch{}},Cn=matchMedia("(pointer:coarse)").matches,Hv=navigator.hardwareConcurrency||4,fu=navigator.deviceMemory||4,be=Zt.q>=0?Zt.q:Cn?fu>=6?1:0:Hv>=8&&fu>=8?2:1;Cn&&document.body.classList.add("touch");St("blogo").innerHTML=Tf();St("mlogo").innerHTML=Tf("LEARN TO DRIVE ON AMERICAN ROADS");const du=["Look 12 to 15 seconds ahead, not at your own hood.","Red traffic light: a right turn is allowed after a full stop, unless a sign forbids it.","Adjust seat and mirrors before you start the engine.","Double yellow lines: nobody may pass.","At 60 mph a car needs more than 140 feet of braking, plus the time to react.","A flashing red light means the same as a stop sign."];St("tip").textContent=du[Math.floor(Math.random()*du.length)];const xs=()=>new W;let Ee,Ue,ce,cn,Lr,Li,qs,Ul,Me,$e,hn,Hi,ml;const Ht=new Fv;Ht.on=Zt.snd;Ht.voice=Zt.voice;const J=new Ev,H={car:J,sig:{l:!1,r:!1},sigT:0,sigLt:-9,sigRt:-9,lightsOn:!1,horned:!1,now:0,sound:Ht,mode:"menu",les:null,si:0,st:{},bus:null,fixed:[],cones:[],get sky(){return cn},get world(){return Lr},get traffic(){return hn},get people(){return Hi},place(n,t,e){J.reset(n,t,e),Xr()},on(n,t,e,i){const s=ga(n,t)||Bn[0],r=i===void 0?s.n-1:i,o=s.lanes[r].at(e);J.reset(o.x,o.z,Math.atan2(o.dx,o.dz)),this.rules.D=s,Xr()},ready(){J.belt=J.on=!0,J.gear="D",J.rpm=800,this.lightsOn=cn.dim&&!(this.les&&this.les.id=="storm"),H.hold=!0},say(n,t){Cn&&(n=n.replace("Press B.","Tap the belt button.").replace("press the start button","tap the power button")),St("ctx").textContent=n,St("coach").classList.remove("hide"),Ht.say(n,!0)},good(n){Sn("good","ok",n),Ht.good()},mark(n){this.mk=n,Yv(n)},markOk(n){this.mk&&(this.mk.ok=n)},cone(n,t){this.cones.push({x:n,z:t,a:0,hx:.16,hz:.16,cone:1,y:0,vx:0,vz:0,vy:0,t:0,rx:0})},fix(n,t,e,i,s){const r=Ce[n];this.fixed.push({t:n,x:t,z:e,a:i,y:dn(t,e)*0+Jt(t,e)+(e>140&&e<147?0:.02),c:Si[s],l:[0,0,0,0],hx:r.W/2,hz:r.L/2,v:0,fix:1,mv:1})},putBus(n,t,e){const i=Ce.bus;this.bus={t:"bus",x:n,z:t,a:e,y:Jt(n,t),c:Si.yellow,l:[1.5,0,0,1],hx:i.W/2,hz:i.L/2,v:0,fix:1,red:!0,w:0},this.fixed.push(this.bus)},onFault(n,t,e){Sn("bad","warn",t[1]+(e?": "+e:""),this.les&&this.les.test?"":t[2],t[0]),Ht.bad(),!(this.les&&this.les.test)&&n!="crash"&&Ht.say(t[1]+". "+t[2],!0)},onGood(n){this.now-(this.lg||-9)>5&&(this.lg=this.now,Sn("good","ok",n))},onRoad(n){},onReroute(){Sn("","right","New route","No problem. Follow the blue line again.")}};H.rules=new zv(H);H.guide=new Ov(H);window.LW=H;function Sn(n,t,e,i="",s){const r=document.createElement("div");r.className="ts "+n,r.innerHTML=as(t)+"<div><b></b><span></span></div>"+(s?`<em>-${s}</em>`:""),r.querySelector("b").textContent=e,r.querySelector("span").textContent=i;const o=St("toast");for(;o.children.length>1;)o.firstChild.remove();o.append(r),setTimeout(()=>r.remove(),i?5200:2300)}const nn={},le={t:0,b:0,s:0,hb:!1,wh:null,lx:0,ly:0,lt:0,gx:0},ra={KeyW:"gas",ArrowUp:"gas",KeyS:"brk",ArrowDown:"brk",KeyA:"l",ArrowLeft:"l",KeyD:"r",ArrowRight:"r",Space:"hb",KeyV:"back",KeyZ:"lookL",KeyX:"lookR"},Nl={KeyQ:()=>sr("l"),KeyE:()=>sr("r"),KeyL:()=>ac(),KeyB:()=>Rf(),KeyI:()=>Lf(),KeyC:()=>va(),KeyM:()=>Bf(),KeyR:()=>Gv(),Digit1:()=>Yn("P"),Digit2:()=>Yn("R"),Digit3:()=>Yn("N"),Digit4:()=>Yn("D"),KeyJ:()=>{H.haz=!H.haz},KeyN:()=>Pf()};addEventListener("keydown",n=>{if(n.code=="Escape"||n.code=="KeyP"){H.mode=="drive"?_a():St("pau").classList.contains("hide")||Ma();return}H.mode=="drive"&&(["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(n.code)&&n.preventDefault(),Ht.start(),ra[n.code]&&(nn[ra[n.code]]=1),n.code=="KeyH"&&(Ht.horn(!0),H.horned=!0),!n.repeat&&Nl[n.code]&&Nl[n.code]())});addEventListener("keyup",n=>{ra[n.code]&&(nn[ra[n.code]]=0),n.code=="KeyH"&&Ht.horn(!1)});addEventListener("blur",()=>{for(const n in nn)nn[n]=0;le.t=le.b=0,Ht.horn(!1)});function sr(n){const t=H.sig,e=n=="l"?"r":"l";t[n]=!t[n],t[e]=!1,H.haz=!1,H.turned=0,t[n]&&(H.sigT=H.now)}function ac(){H.lightsOn=!H.lightsOn,Ht.click()}function Rf(){J.belt=!J.belt,Ht.belt()}const Cf=()=>le.b>.3||J.brk>.3||nn.brk;function Lf(){if(J.on){J.v<.5&&(J.gear=="P"||J.gear=="N")?(J.on=!1,Ht.click()):Sn("","eng","Stop and shift to P first");return}if(!Cf()){Sn("","eng","Hold the brake, then press Start");return}J.on=!0,J.rpm=1500,Ht.starter()}function Yn(n){if(n!=J.gear){if(!J.on){Sn("","eng","Start the engine first");return}if(J.gear=="P"&&!Cf()&&oa()){Sn("","hb","Hold the brake to leave park");return}if(n=="P"&&J.v>.6||n=="R"&&J.vx>.6||n=="D"&&J.vx<-1){Sn("","hb","Stop the car first");return}J.gear=n,J.gi=0,H.hold=!oa(),Ht.click(),St("tG").textContent=n}}const oa=()=>Zt.gear=="real"||!!(H.les&&H.les.real);function va(){Zt.cam=(Zt.cam+1)%3,Rn(),Xr()}function Pf(){Zt.snd=Ht.on=!Ht.on,Ht.set(Ht.on),Ht.on||Ht.hush(),Rn(),Df()}function Df(){document.querySelector("#bSnd .wv").style.display=Zt.snd?"":"none"}function Gv(){if(J.v>3)return;const n=ec(J.x,J.z,40)[0];if(!n)return;const t=H.rules.D&&H.rules.D.e===n.e?H.rules.D.d:1,e=n.e.line.at(n.s),i=(n.e.one?0:(n.e.n-.5)*n.e.lw)*t,s={on:J.on,belt:J.belt};J.reset(e.x-e.dz*i,e.z+e.dx*i,Math.atan2(e.dx*t,e.dz*t)),Object.assign(J,s),J.gear=s.on?"D":"P",H.hold=!0,Xr()}if(Cn){const n=(r,o,a)=>{const l=St(r);l.addEventListener("pointerdown",c=>{c.preventDefault(),l.setPointerCapture(c.pointerId),Ht.start(),o(c,l)});for(const c of["pointerup","pointercancel"])l.addEventListener(c,h=>a&&a(h,l))},t=(r,o)=>{const a=St(r),l=c=>{const h=a.getBoundingClientRect(),u=Kt((h.bottom-c.clientY)/h.height*1.15+.12,.15,1);le[o]=u,a.firstElementChild.style.height=u*100+"%"};n(r,l,()=>{le[o]=0,a.firstElementChild.style.height=0}),a.addEventListener("pointermove",c=>{a.hasPointerCapture(c.pointerId)&&l(c)})};t("pg","t"),t("pb","b");const e=St("whl");let i=0;const s=r=>{const o=e.getBoundingClientRect();return Math.atan2(r.clientX-o.left-o.width/2,-(r.clientY-o.top-o.height/2))};n("whl",r=>{i=s(r),le.wh=le.wh||0},()=>{le.wh=null}),e.addEventListener("pointermove",r=>{if(le.wh===null)return;let o=s(r)-i;o=Math.atan2(Math.sin(o),Math.cos(o)),i=s(r),le.wh=Kt(le.wh+o,-2.3,2.3)}),n("tL",()=>sr("l")),n("tR",()=>sr("r")),n("tH",()=>{Ht.horn(!0),H.horned=!0},()=>Ht.horn(!1)),n("tB",Rf),n("tS",Lf),n("tN",ac),n("tG",()=>{const r=["P","R","N","D"],o=oa()?r[(r.indexOf(J.gear)+1)%4]:{P:"D",D:J.v<.6?"R":"D",R:"P",N:"D"}[J.gear];Yn(o)})}{let n=null;St("c").addEventListener("pointerdown",e=>{n=[e.clientX,e.clientY],Ht.start()}),addEventListener("pointermove",e=>{!n||H.mode!="drive"||(le.lx=Kt(le.lx-(e.clientX-n[0])*.006,-2.6,2.6),le.ly=Kt(le.ly+(e.clientY-n[1])*.003,-.35,.5),n=[e.clientX,e.clientY],le.lt=1.2)});for(const e of["pointerup","pointercancel"])addEventListener(e,()=>n=null)}document.addEventListener("contextmenu",n=>n.preventDefault());function Vv(){const n=(navigator.getGamepads?navigator.getGamepads():[])[0];if(!n||!n.connected)return null;const t=s=>n.buttons[s]?n.buttons[s].value:0,e=Math.abs(n.axes[0])>.08?n.axes[0]:0,i=(s,r)=>{const o="p"+s;t(s)>.5&&!le[o]?(le[o]=1,r()):t(s)<.4&&(le[o]=0)};return i(4,()=>sr("l")),i(5,()=>sr("r")),i(3,va),i(2,ac),i(12,()=>Yn("D")),i(13,()=>Yn("R")),i(14,()=>Yn("P")),i(9,_a),{s:-Math.sign(e)*e*e,t:t(7),b:t(6),hb:t(0)>.5}}let di=0,Sr=0;function Wv(n){H.auto&&H.auto(H);let t=nn.gas?1:0,e=nn.brk?1:0,i=0,s=!!nn.hb;const r=(nn.l?1:0)-(nn.r?1:0),o=1/(.16+J.v*.024);di=r?(di*r<0?0:di)+r*o*n:di-Math.sign(di)*Math.min(Math.abs(di),o*2.4*n),di=Kt(di,-1,1),i=di,Cn&&(t=Math.max(t,le.t),e=Math.max(e,le.b),le.wh!==null?i=Kt(-le.wh/1.75,-1,1):le.whr=0);const a=Vv();if(a&&(t=Math.max(t,a.t),e=Math.max(e,a.b),a.s&&(i=a.s),s=s||a.hb),!oa()){if(J.on)if(t>.1&&J.gear!="D"&&J.gear!="R"&&J.v<.3&&Yn("D"),J.gear=="D"&&e>.3&&J.v<.12)Sr+=n,Sr>.55&&!(H.stopHold>0)&&!Xv()&&(Yn("R"),Sr=0);else if(J.gear=="R")if(t>.1&&Math.abs(J.vx)<.3)Yn("D");else{const c=t;t=e,e=c}else Sr=e?Sr:0;J.v<.12&&t<.05&&(H.hold=!0),t>.05&&(H.hold=!1),H.hold&&J.v<.25&&(e=Math.max(e,.35))}const l=H.rules;if(!r&&Math.abs(i)<.02&&!Cn&&l.at&&l.D&&!l.box&&!l.lot&&J.vx>5){const c=l.at;let u=Math.atan2(c.dx*l.D.d,c.dz*l.D.d)-J.a;u=Math.atan2(Math.sin(u),Math.cos(u)),Math.abs(u)<.14&&(i=Kt(u*3.2,-.35,.35))}H.auto&&(i=Kt((H.autoS||0)/Math.min(.61,Math.atan(2.88*6.6/Math.max(9,J.v*J.v))+.018),-1,1)),H.inp=[t,e,i,s]}const Xv=()=>{const n=H.rules;return n.at&&n.D&&!n.lot&&!n.box&&(n.front<14&&n.front>-2||H.traffic.cars.some(t=>Math.hypot(t.x-J.x,t.z-J.z)<9))&&!(H.les&&H.stp&&H.stp.key=="gearR")};let ii,_n,Pi;const Go=110;function qv(){Pi=new Ae,Pi.setAttribute("position",new ve(new Float32Array(Go*6),3)),Pi.setAttribute("uv",new ve(new Float32Array(Go*4),2));const n=[];for(let r=0;r<Go-1;r++)n.push(r*2,r*2+2,r*2+1,r*2+1,r*2+2,r*2+3);Pi.setIndex(n);const t=new Ln({transparent:!0,depthWrite:!1,side:ze,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-10,uniforms:{t:Xe.time,len:{value:1}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 u;uniform float t,len;void main(){float a=smoothstep(0.,6.,u.y)*smoothstep(len,len-26.,u.y);float x=abs(u.x-.5)*2.;float e=smoothstep(1.,.86,x);float k=fract((u.y+x*1.1)/4.2-t*1.1);float c=smoothstep(.0,.06,k)*smoothstep(.46,.40,k);vec3 q=mix(vec3(.02,.22,.95),vec3(.45,.78,1.),c);gl_FragColor=vec4(q,(.42+.42*c)*a*e);
#include <colorspace_fragment>
}`});ii=new Pt(Pi,t),ii.frustumCulled=!1,ii.renderOrder=2,Ue.add(ii),_n=new he;const e=new mn({color:3116543,transparent:!0,opacity:.55,depthWrite:!1,side:ze,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-10,toneMapped:!1}),i=new Ln({transparent:!0,depthWrite:!1,side:ze,uniforms:{c:{value:new Wt(.2,.6,1)}},vertexShader:"varying float y;void main(){y=uv.y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying float y;uniform vec3 c;void main(){gl_FragColor=vec4(c,.55*pow(1.-y,2.));}"});_n.userData={bm:e,cm:i};for(let r=0;r<4;r++)_n.add(new Pt(new tn(1,1).rotateX(-Math.PI/2),e));for(let r=0;r<4;r++)_n.add(new Pt(new tn(1,1),i));const s=new of;s.moveTo(-.35,-1),s.lineTo(-.35,.1),s.lineTo(-.8,.1),s.lineTo(0,1.1),s.lineTo(.8,.1),s.lineTo(.35,.1),s.lineTo(.35,-1),_n.add(new Pt(new $l(s).rotateX(Math.PI/2),e)),_n.visible=!1,_n.renderOrder=2,Ue.add(_n)}function Yv(n){if(!_n||(_n.visible=!!n,!n))return;const t=Jt(n.x,n.z)+.06;_n.position.set(n.x,t,n.z),_n.rotation.y=n.a;const e=n.w,i=n.l,s=.14,r=_n.children;r[0].scale.set(e,1,s),r[0].position.z=i/2,r[1].scale.set(e,1,s),r[1].position.z=-i/2,r[2].scale.set(s,1,i),r[2].position.x=e/2,r[3].scale.set(s,1,i),r[3].position.x=-e/2;const o=.9;for(const[a,l,c,h,u]of[[4,0,i/2,0,e],[5,0,-i/2,0,e],[6,e/2,0,Math.PI/2,i],[7,-e/2,0,Math.PI/2,i]])r[a].position.set(l,o/2,c),r[a].rotation.y=h,r[a].scale.set(u,o,1);r[8].rotation.y=n.back?Math.PI:0,r[8].scale.setScalar(.8)}let Di;function Zv(){const n=[[.21,0],[.21,.035],[.145,.04],[.105,.24],[.095,.245],[.07,.42],[.062,.425],[.028,.68],[0,.69]].map(i=>new Nt(...i)),t=new Yr(n,18),e=[];for(let i=0;i<t.attributes.position.count;i++){const s=t.attributes.position.getY(i);e.push(...s>.235&&s<.43?[.85,.85,.82]:[.85,.13,.015])}t.setAttribute("color",new se(e,3)),Di=new ni(t,xe({vertexColors:!0,roughness:.6}),40),Di.castShadow=!0,Di.count=0,Di.frustumCulled=!1,Ue.add(Di)}const Kv=new fe,jv=new Kn,Wr=new lr,Vo=xs(),$v=new W(1,1,1);function Jv(n){let t=0;for(const e of H.cones)e.t>0&&(e.t+=n,e.x+=e.vx*n,e.z+=e.vz*n,e.vy-=9.8*n,e.y+=e.vy*n,e.y<.14&&(e.y=.14,e.vy*=-.35,e.vx*=.9,e.vz*=.9),e.rx=Math.min(1.5,e.rx+n*7)),Wr.set(e.rx,e.dir||0,0,"YXZ"),Di.setMatrixAt(t++,Kv.compose(Vo.set(e.x,Jt(e.x,e.z)+.02+e.y,e.z),jv.setFromEuler(Wr),$v));Di.count=t,Di.instanceMatrix.needsUpdate=!0}let ei;function Qv(){const n=be>1?1500:be?900:450,t=[],e=[];for(let r=0;r<n;r++){const o=Math.random(),a=Math.random(),l=Math.random();for(const c of[0,1])t.push(o,a,l),e.push(c)}const i=new Ae;i.setAttribute("position",new se(t,3)),i.setAttribute("e",new se(e,1));const s=new Ln({transparent:!0,depthWrite:!1,uniforms:{t:Xe.time,c:{value:xs()},v:{value:xs()},nt:Xe.night},vertexShader:"attribute float e;uniform float t;uniform vec3 c,v;varying float a;void main(){vec3 s=vec3(30.,14.,30.);vec3 d=vec3(-v.x*.0,-15.,-v.z*.0);vec3 p=position*s+d*t;p=mod(p-c,s)+c-s*.5;p+=e*vec3(.0,.42,.0)+e*v*.016;a=.34*(1.-e*.7);vec4 q=viewMatrix*vec4(p,1.);if(-q.z<1.2)a=0.;gl_Position=projectionMatrix*q;}",fragmentShader:"varying float a;uniform float nt;void main(){gl_FragColor=vec4(mix(vec3(.75,.80,.86),vec3(.45,.5,.58),nt),a);}"});ei=new Qu(i,s),ei.frustumCulled=!1,ei.visible=!1,ei.renderOrder=6,Ue.add(ei)}let ls,Wo,zl,If,Ol=[];function t_(){const n=be>1?1024:be?768:512;ls=new yi(n,n/4,{samples:be>1?2:0}),ls.texture.wrapS=On,Wo=new Mn(34,4,.6,be?300:170),zl=new da,If=new ua(0,1,1,0,-1,1);for(const[i,s]of[[0,.32],[.68,1]]){const r=new Ln({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{t:{value:ls.texture},r:{value:new Nt(i,s)},ar:{value:1.5}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 u;uniform sampler2D t;uniform vec2 r;uniform float ar;void main(){vec2 p=(u-.5)*vec2(ar,1.);vec2 q=abs(p)-vec2(ar*.5-.2,.3);float d=length(max(q,0.))+min(max(q.x,q.y),0.)-.2;float a=smoothstep(.012,-.012,d);vec3 c=texture2D(t,vec2(1.-mix(r.x,r.y,u.x),.12+u.y*.80)).rgb;c=mix(c*1.05,vec3(.03,.035,.04),smoothstep(-.055,-.035,d));gl_FragColor=vec4(c,a);
#include <colorspace_fragment>
}`}),o=new Pt(new tn(1,1),r);zl.add(o),Ol.push(o)}const t=$e.mir.geometry,e=t.attributes.uv;for(let i=0;i<e.count;i++)e.setXY(i,Vt(.31,.69,e.getX(i)),Vt(.16,.92,e.getY(i)));$e.mir.material.map=ls.texture,$e.mir.material.needsUpdate=!0,$e.mir.rotation.y=Math.PI,Uf()}function Uf(){if(!Ol.length)return;const n=innerWidth,t=innerHeight,e=Math.min(120,t*.19),i=e*1.55,s=t*(Cn?.5:.36);Ol.forEach((r,o)=>{r.visible=!(Cn&&t<520),r.scale.set(i/n,e/t,1),r.position.set((o?n-i/2-14:i/2+14)/n,s/t,0),r.material.uniforms.ar.value=1.55})}const qt={p:xs(),t:xs(),y:0,yv:0,f:58,sh:0,d:0,nx:1e9,nz:0,snap:!0,lk:0};function Xr(){qt.snap=!0}const $n=xs(),gl=xs(),Nf=new W(0,1,0),Yt={x:0,y:0,z:0,a:0};function lc(n,t){const e=J;Me.S;const i=Bi()==1;Me.g.visible=!0,Math.sin(Yt.a),Math.cos(Yt.a);let s=(nn.back?Math.PI:0)+(nn.lookL?1.15:0)-(nn.lookR?1.15:0);le.lt>0?le.lt-=n:(le.lx+=-le.lx*Math.min(1,n*3),le.ly+=-le.ly*Math.min(1,n*3)),!nn.back&&e.gear=="R",qt.lk+=(s-qt.lk)*Math.min(1,n*(i?9:7)),Math.abs(s)<.01&&qt.lk<.001&&(qt.lk=0);const r=qt.lk+le.lx,o=Bi();if(o==1){Me.g.updateMatrixWorld();const g=$e.E,v=Kt(e.sw,-1,1);$n.set(g[0]-r*0+Kt(r,-1,1)*.04,g[1]+e.hy*.4,g[2]+Kt(-e.ax*.004,-.03,.04)+Math.abs(r)*.05),Me.body.localToWorld($n),ce.position.copy($n);const p=Yt.a+r+v*.2*si(16,2,e.v)+Kt(e.r*.12,-.1,.1);Wr.set(-.095-le.ly+(J.pitch-J.gp)*-.55*-1*0,0,0),ce.rotation.set(-.085-le.ly+J.gp*.9,p+Math.PI,-(J.roll*.35+J.gr*.8),"YXZ"),qt.f=Vt(qt.f,innerWidth<innerHeight?84:64,Math.min(1,n*5)),qt.snap=!0;return}const a=o==2,l=e.vx,c=a?1:6.5+Math.min(1.5,Math.abs(l)*.035),h=2.35,u=Yt.a+0;qt.snap&&(qt.y=u,qt.yv=0,qt.py=Yt.y,qt.ac=0,qt.snap=!1,qt.f=58);let f=u-qt.y;f=Math.atan2(Math.sin(f),Math.cos(f));const d=Vt(3.4,5.6,si(0,14,Math.abs(l)));if(qt.yv+=(f*d*d-qt.yv*2*d)*n,qt.y+=qt.yv*n,qt.py+=(Yt.y-qt.py)*Math.min(1,n*7),qt.ac+=(e.ax-qt.ac)*Math.min(1,n*2.6),a)$n.set(Yt.x-Math.sin(qt.y)*5.5,qt.py+11.5,Yt.z-Math.cos(qt.y)*5.5),gl.set(Yt.x+Math.sin(qt.y)*1.5,qt.py,Yt.z+Math.cos(qt.y)*1.5);else{const g=qt.y+r,v=c+Kt(qt.ac*.11,-.55,.65);$n.set(Yt.x-Math.sin(g)*v,qt.py+h+le.ly*3,Yt.z-Math.cos(g)*v);const p=dn($n.x,$n.z)+.5;$n.y<p&&($n.y=p),gl.set(Yt.x+Math.sin(g)*2.6,qt.py+1.18,Yt.z+Math.cos(g)*2.6)}if(ce.position.copy($n),ce.up.copy(Nf),ce.lookAt(gl),qt.f+=((a?56:56+Math.min(13,Math.abs(l)*.36))+(innerWidth<innerHeight?14:0)-qt.f)*Math.min(1,n*3),qt.sh>0){qt.sh-=n;const g=qt.sh*.16;ce.position.x+=(Math.random()-.5)*g,ce.position.y+=(Math.random()-.5)*g}}const Bi=()=>H.les&&H.les.view=="in"&&!H.camSet?1:Zt.cam;let vs=[];const br=[];function Nr(){const n=Me.g;Wr.set(J.pitch*0-J.gp,Yt.a,J.gr,"YXZ"),n.quaternion.setFromEuler(Wr),n.position.set(Yt.x,Yt.y+J.hy*0,Yt.z),Me.body.rotation.set(J.pitch,0,J.roll),Me.body.position.y=J.hy;const t=H.now*1.45%1<.52,e=(H.sig.l||H.haz)&&t,i=(H.sig.r||H.haz)&&t;(H.sig.l||H.sig.r||H.haz)&&t!=H.bl&&Ht.tick(t),H.bl=t,Me.lights((J.brk>.03||H.hold&&J.v<.2&&J.on?1.6:0)+(H.lightsOn?.42:0),e?1:0,i?1:0,H.lightsOn?1:0);for(const r of Me.wheels){const o=r.z>0;r.st.rotation.y=o?J.steer*(r.x>0?1.04:.96):0,r.sp.rotation.x=J.spin}const s=Bi()==1;if(Me.paint.visible=Me.rest.visible=Me.glass.visible=Me.seat.visible=Me.door.visible=!s,Me.cage.visible=!0,Me.door.visible=!0,$e.g.visible=s,s&&($e.pose(J,{l:H.sig.l,r:H.sig.r}),$e.dim(cn.night?.42:1),$e.dials(J,{l:e,r:i,lights:H.lightsOn,lim:H.rules.lim})),cs.intensity=H.lightsOn?cn.night?620:60:0,H.lightsOn){const r=Math.sin(Yt.a),o=Math.cos(Yt.a);cs.position.set(Yt.x+r*2.2,Yt.y+.75,Yt.z+o*2.2),cs.target.position.set(Yt.x+r*22,Yt.y-.05+Math.tan(J.gp)*20,Yt.z+o*22),cs.target.updateMatrixWorld()}return{l:e,r:i}}let cs,Xo=0,pu=0,es=1,No=16;function zf(n){Xo++;const t=Yt.x,e=Yt.z;qs.update(ce.position.x,ce.position.z),br.length=0;for(const s of hn.cars)s.pp=s.pitch,s.pitch=s.pp+(s.pt||0),br.push(s);for(const s of H.fixed)br.push(s);for(const s of vs)Math.abs(s.x-t)<230&&Math.abs(s.z-e)<230&&!s.off&&br.push(s);{const s=ce.matrixWorld.elements,r=Bi()==1&&H.mode!="menu"?0:1;Ul.draw(br,ce.position.x,ce.position.z,-s[8]*r,-s[10]*r)}(Xo%20==1||Math.hypot(ce.position.x-qt.nx,ce.position.z-qt.nz)>60)&&(qt.nx=ce.position.x,qt.nz=ce.position.z,Li.near(ce.position.x,ce.position.z,be>1?560:be?430:330));for(const s of hn.cars)s.pitch=s.pp;cn.follow(t,Yt.y,e,-Math.sin(ce.rotation.y),-Math.cos(ce.rotation.y)),ce.fov=qt.f,ce.near=Bi()==1&&H.mode!="menu"?.06:.25,ce.updateProjectionMatrix(),ei.visible=cn.rain,cn.rain&&(ei.material.uniforms.c.value.copy(ce.position),ei.material.uniforms.v.value.set(Math.sin(J.a)*J.vx,0,Math.cos(J.a)*J.vx));const i=Bi()==1&&H.mode!="menu";if(i&&Xo%(be>1?2:3)==0){const s=Yt.a;Wo.position.set(t-Math.sin(s)*.2,Yt.y+1.35,e-Math.cos(s)*.2),Wo.rotation.set(-.07,s,0,"YXZ"),Me.g.visible=!1;const r=Ee.shadowMap.autoUpdate;Ee.shadowMap.autoUpdate=!1,ei.visible=!1,ii.visible=!1,qs.g.children[5],Ee.setRenderTarget(ls),Ee.render(Ue,Wo),Ee.setRenderTarget(null),Ee.shadowMap.autoUpdate=r,Me.g.visible=!0,ei.visible=cn.rain,ii.visible=H.rb}if(Ee.render(Ue,ce),i&&H.mode!="rep"){Ee.autoClear=!1;const s=Ee.shadowMap.autoUpdate;Ee.shadowMap.autoUpdate=!1,Ee.render(zl,If),Ee.shadowMap.autoUpdate=s,Ee.autoClear=!0}}const Of=St("mm");let Fl=0,ms=null;const e_=[...St("grs").children];St("lmp").innerHTML=as("belt")+as("eng")+as("lamp")+as("hb");const wr=[...St("lmp").children],Ve=(n,t,e)=>{n["_"+t]!==e&&(n["_"+t]=e,n.classList.toggle(t,e))},Er=(n,t)=>{n._t!==t&&(n._t=t,n.textContent=t)};function Ff(n){const t=H.rules,e=Math.round(J.v*Vr);Er(St("spn"),e),Ve(St("spn"),"r",!!t.lim&&e>t.lim+4),"PRND".split("").forEach((o,a)=>Ve(e_[a],"on",J.gear==o)),Ve(St("aL"),"o",!!n.l),Ve(St("aR"),"o",!!n.r),Ve(St("lim"),"hide",!t.lim),t.lim&&Er(St("lin"),t.lim),Ve(St("lim"),"sc",t.lim==20),Ve(wr[0],"w",!J.belt),Ve(wr[1],"o",J.on),Ve(wr[2],"o",H.lightsOn),Ve(wr[2],"a",cn.dim&&!H.lightsOn),Ve(wr[3],"w",!!J.hb||J.gear=="P"),Cn&&(Ve(St("tL"),"lit",H.sig.l),Ve(St("tR"),"lit",H.sig.r),Ve(St("tB"),"lit",J.belt),Ve(St("tS"),"lit",J.on),Ve(St("tN"),"lit",H.lightsOn),Er(St("tG"),J.gear),St("whs").style.transform=`rotate(${-J.sw*105}deg)`);const i=H.guide.next,s=H.guide;let r=!1;if(s.r&&H.mode=="drive"){let o,a,l;i&&i.d<1200?(o=i.exit?"exit":i.merge?"merge":i.t<0?"left":i.t>0?"right":"straight",a=i.d,l=i.exit?"Exit 9":i.merge?"Merge onto I-48 East":i.to.e.name):s.left<1e8?(o="flag",a=s.left,l=H.les?"Next instruction":"You are almost there"):(o="straight",a=i?i.d:s.total,l=(t.D||s.r[0]).e.name),r=!0;const c=St("turn");Ve(c,"now",!!i&&i.d<95),c._k!==o&&(c._k=o,St("tic").innerHTML=oc[o]),Er(St("tdi"),Bv(a)),Er(St("tna"),l)}if(Ve(St("turn"),"hide",!r),Ve(St("gau"),"inn",Bi()==1),Fl<=0){Fl=.1;const o={x:Yt.x,z:Yt.z,a:Yt.a,k:J.v>17?1.05:1.9,fy:.66,me:Yt,cars:hn.cars.concat(H.fixed),route:s.r?s.r.slice(s.i):null,end:s.end};s.r&&t.at&&t.D&&t.at.e===t.D.e&&s.r[s.i]===t.D&&(o.from=t.D.d>0?t.at.s:t.D.e.len-t.at.s),Af(Of,o),ms&&(ms.needsUpdate=!0);const a=s.r&&Zt.line&&!(H.les&&H.les.test);if(H.rb=a,ii.visible=a,a){const l=s.line(130),c=Math.min(Go,l.length);if(c>2){const h=new Zr(l.slice(0,c)),u=Pi.attributes.position,f=Pi.attributes.uv;for(let d=0;d<c;d++)for(const g of[0,1]){const v=g?-.62:.62,p=h.x[d]-h.dz[d]*v,m=h.z[d]+h.dx[d]*v;u.setXYZ(d*2+g,p,Jt(p,m)+.045,m),f.setXY(d*2+g,g,h.s[d])}u.needsUpdate=f.needsUpdate=!0,Pi.setDrawRange(0,(c-1)*6),ii.material.uniforms.len.value=h.len}else ii.visible=!1}}}const n_=Cn?{belt:"belt button",start:"power button",left:"left arrow",right:"right arrow",lights:"lamp button",horn:"horn button",gearD:"gear button until D",gearR:"gear button until R",gearP:"gear button until P",brake:"BRAKE",gas:"GAS",none:"hands off the pedals"}:{belt:"B",start:"I",left:"Q",right:"E",lights:"L",horn:"H",gearD:"4",gearR:"2",gearP:"1",brake:"S",gas:"W",none:"no pedals"},mu={belt:"tB",start:"tS",left:"tL",right:"tR",lights:"tN",horn:"tH",gearD:"tG",gearR:"tG",gearP:"tG",brake:"pb",gas:"pg"};function i_(n){const t=St("cky");if(t.innerHTML="",document.querySelectorAll(".need").forEach(s=>s.classList.remove("need")),!n.key)return;const e=(s,r)=>{const o=document.createElement("kbd");o.textContent=n_[s],t.append(o),Cn&&mu[s]&&St(mu[s]).classList.add("need")};if(n.also){e(n.also);const s=document.createElement("span");s.textContent=Cn?"hold, and":"hold, then",t.append(s)}e(n.key);const i={belt:"seat belt",start:"start engine",left:"left signal",right:"right signal",lights:"headlights",horn:"horn",gearD:"drive",gearR:"reverse",gearP:"park",brake:"brake",gas:"gas",none:""}[n.key];if(!Cn&&i){const s=document.createElement("span");s.textContent=i,t.append(s)}}function cc(n,t,e){cn.k!==n+t&&(cn.k=n+t,cn.set(n,t),Li.night(cn.night?1:n=="evening"?.35:0),Ue.traverse(i=>{i.isMesh&&i.material&&i.material.isMeshStandardMaterial&&(i.material.userData.e0===void 0&&(i.material.userData.e0=i.material.envMapIntensity),i.material.envMapIntensity=i.material.userData.e0*gf.value/.7)})),hn.clear(),hn.want=e,hn.lit=cn.dim}function hc(){H.fixed.length=0,H.cones.length=0,H.bus=null,Hi.clear(),H.mark(null),H.guide.clear(),H.sig.l=H.sig.r=H.haz=!1,H.horned=!1,H.gates=null,sn.next=20+Math.random()*30,sn.on=!1,sn.g.visible=!1;for(const n of vs)n.off=!1;H.lightsOn=!1,hn.fix=[],St("toast").innerHTML="",H.camSet=!1,H.trainAt=0}function ys(n){if(jr(),hc(),H.les=n,H.rules.reset(),cc(n.hour||"day",n.sky||"clear",n.traffic||0),n.id=="parallel")for(const t of vs)t.par&&t.x>-140&&t.x<0&&t.z>140&&(t.off=!0);if(n.start(H),H.si=-1,H.mode="drive",St("hud").classList.remove("hide"),St("cpg").innerHTML=n.steps.map(()=>"<i></i>").join(""),n.traffic)for(let t=0;t<n.traffic;t++)hn.spawn(J,1);ya(),uc(),H.t0=H.now,Ht.start(),vs.forEach(t=>{}),hn.fix=s_()}const s_=()=>H.fixed;function uc(){const n=H.les,t=n.steps[H.si];t&&t.end&&t.end(H,H.st),t&&t.after&&t.after(H),H.si++;const e=n.steps[H.si];if([...St("cpg").children].forEach((i,s)=>{i.className=s<H.si?"d":s==H.si?"n":""}),!e){fc();return}H.st={t:0},H.stp=e,H.guide.clear(),H.guide.done=!1,e.init&&e.init(H,H.st),e.say&&H.say(e.say,e.loud),i_(e),H.rules.allowSlow=0,H.slowOk=!!e.slow}function fc(){const n=H.les,t=H.rules,e=t.score,i=n.test&&(e<75||t.crit>0);H.mode="rep",Ht.quiet(),Ht.horn(!1),St("hud").classList.add("hide");const s=n.test?i?0:e>=95?3:e>=85?2:1:e>=95?3:e>=80?2:e>=60?1:0,r=s>0;n.test?r&&(Zt.test=Math.max(Zt.test,e)):Zt.les[n.id]=Math.max(Zt.les[n.id]||0,e),Rn(),St("rT").textContent=n.test?r?"You passed the road test!":"Not passed yet":r?"Lesson complete":"Let us do that one again",St("rN").textContent=e,St("rS").innerHTML=Ef(s),St("rL").textContent=n.test&&!r?t.crit?"A dangerous mistake ends every real road test.":"You need 75 points.":n.name;const o=St("rF");o.innerHTML="";const a={};for(const u of t.log)(a[u.k]=a[u.k]||{n:0,x:u.x}).n++;const l=Object.keys(a);l.length||(o.innerHTML=`<div>${as("ok",'style="color:#37e27d"')}<p><b>No mistakes</b><span>Calm, clean driving.</span></p><em></em></div>`);for(const u of l){const f=Jn[u],d=document.createElement("div");d.innerHTML=as("warn")+`<p><b></b><span></span></p><em>-${f[0]*a[u].n}</em>`,d.querySelector("b").textContent=f[1]+(a[u].n>1?" ("+a[u].n+" times)":"")+(a[u].x?": "+a[u].x:""),d.querySelector("span").textContent=f[2],o.append(d)}const c=ki.indexOf(n),h=ki[c+1];St("rG").textContent=n.test?r?"Free drive":"Lessons":h?"Next: "+h.name:"Road test",St("rG").onclick=()=>n.test?bi(r?"fre":"les"):ys(h||xa),St("rG").classList.toggle("alt",!r),St("rA").classList.toggle("alt",r),_s("rep"),r?Ht.win():Ht.bad(),Ht.say(r?n.test?"Congratulations. You passed.":"Well done.":"No problem. Everybody needs practice. Try it again.",!0);try{parent!==window&&parent.postMessage({dw:"round"},"*")}catch{}window.DWReward&&(DWReward.clear(),l.length&&!H.forgiven&&DWReward.offer({at:St("rA"),label:"Erase my worst mistake",note:"Watch a short video ad and one kind of mistake is taken off this result. One time per drive.",give(){if(H.mode!="rep")return;H.forgiven=!0;let u=null;for(const f of l)(!u||(Jn[f][3]||0)*99+Jn[f][0]*a[f].n>(Jn[u][3]||0)*99+Jn[u][0]*a[u].n)&&(u=f);t.log=t.log.filter(f=>f.k!=u),t.crit=t.log.filter(f=>Jn[f.k][3]).length,t.score=Math.max(0,100-t.log.reduce((f,d)=>f+Jn[d.k][0],0)),fc()}}))}function dc(){jr(),hc(),H.les=null,H.stp=null,H.rules.reset();const n=Zt.free;cc(n.h,n.w,n.t);const t=js.find(o=>o[0]==n.p)||js[8],e=kl(t),i=e.n-1,s=Kt(t[3]-e.s0,4,e.lanes[i].len-12),r=e.lanes[i].at(s);J.reset(r.x,r.z,Math.atan2(r.dx,r.dz)),H.rules.D=e,H.ready(),H.mode="drive",St("hud").classList.remove("hide");for(let o=0;o<n.t;o++)hn.spawn(J,1);r_(),St("cpg").innerHTML="",H.say("Go where you like. Press the map to choose a destination. I still watch the rules."),St("cky").innerHTML="",ya(),Xr(),Ht.start(),setTimeout(()=>{H.les||St("coach").classList.add("hide")},9e3)}const kl=n=>{const[t,e]=n[2].split(":");return ga(n[1],t,e)};function r_(){[[[-248,10],[-172,10]],[[-120,-10],[-30,-10]],[[20,10],[118,10]],[[160,-10],[260,-10]],[[-149.3,12],[-149.3,-12]],[[9.4,-11.5],[9.4,11.5]],[[130.7,12],[130.7,-12]],[[-118,133.3],[-40,133.3]],[[40,147],[118,147]],[[-60,284],[60,284]]].forEach((t,e)=>{const i=e>3&&e<7;Hi.add(t,{loop:i?9:4,i:e,wait:i?2:.1,when:i?()=>{const s=Le[e==4?"M2":e==5?"M3":"M4"],r=s.legs.find(o=>Math.abs(o.dz)>.7);return vi(s,r)=="g"&&vi(s,r,7)=="g"||vi(s,r,3)=="g"&&vi(s,r,-1)!="g"}:null})})}function _a(){if(H.mode=="drive"){H.mode="pause",Ht.quiet(),Ht.horn(!1),Ht.hush(),_s("pau");for(const n in nn)nn[n]=0}}function Ma(){jr(),H.mode="drive",St("hud").classList.remove("hide"),zr=performance.now()}function Kr(){jr(),H.mode="menu",Ht.quiet(),Ht.hush(),St("hud").classList.add("hide"),hc(),H.les=null,cc("day","clear",8);const n=ga("M2","M3").lanes[1].at(52);J.reset(n.x,n.z,Math.atan2(n.dx,n.dz)),J.on=!0;for(let t=0;t<8;t++)hn.spawn(J,1);ya(),kf(),_s("menu"),window.DWReward&&DWReward.clear()}function kf(){const n=ki.findIndex(i=>!(Zt.les[i.id]>=60)),t=n<0?null:ki[n];St("mGoT").textContent=t?`${n?"Lesson":"Start lesson"} ${n+1}: ${t.name}`:Zt.test?"Take the road test again":"Take the road test",St("mGoS").textContent=t?t.sub:"Everything you learned, 8 minutes",St("mGo").onclick=()=>ys(t||xa);const e=ki.filter(i=>Zt.les[i.id]>=60).length;St("mLeS").textContent=e?`${e} of 12 done`:"12 lessons"}const o_=["menu","les","car","fre","set","mapS","pau","rep"];let qr="menu";function jr(){o_.forEach(n=>St(n).classList.add("hide"))}function _s(n){jr(),St(n).classList.remove("hide")}function bi(n){qr=H.mode=="pause"?"pau":"menu",n!="mapS"&&H.mode=="rep"&&(Kr(),qr="menu"),({les:a_,car:l_,fre:c_,set:h_,mapS:Hf}[n]||(()=>{}))(),_s(n)}document.querySelectorAll(".bk").forEach(n=>n.onclick=()=>{Ht.click(),H.carV=!1,qr=="drive"?Ma():qr=="menu"?(kf(),_s("menu")):_s("pau")});St("mLe").onclick=()=>bi("les");St("mTe").onclick=()=>ys(xa);St("mFr").onclick=()=>bi("fre");St("mCa").onclick=()=>bi("car");St("mSe").onclick=()=>bi("set");St("pR").onclick=Ma;St("pS").onclick=()=>bi("set");St("pX").onclick=Kr;St("pA").onclick=()=>H.les?ys(H.les):dc();St("pM").onclick=()=>bi("mapS");St("rA").onclick=()=>{H.forgiven=!1,ys(H.les)};St("rM").onclick=Kr;St("bPau").onclick=_a;St("bCam").onclick=()=>{H.camSet=!0,va()};Nl.KeyC=()=>{!H.camSet&&H.les&&H.les.view=="in"&&(Zt.cam=1),H.camSet=!0,va()};St("bSnd").onclick=()=>{Ht.start(),Pf()};St("map").style.pointerEvents="auto";St("map").onclick=()=>Bf();function Bf(){H.mode=="drive"&&(H.mode="pause",Ht.quiet(),qr="drive",Hf(),_s("mapS"))}function a_(){const n=St("lgr");n.innerHTML="";const t=ki.findIndex(e=>!(Zt.les[e.id]>=60));ki.forEach((e,i)=>{const s=document.createElement("button");s.className="lc"+(i==t?" nx":"");const r=Zt.les[e.id]||0;s.innerHTML=`<i><em>${i+1}</em></i><b>${e.name}</b><span>${e.sub}</span><div class="st">${Ef(r>=95?3:r>=80?2:r>=60?1:0)}<span style="margin:0 0 0 6px">${e.time}</span></div>`,s.onclick=()=>{H.forgiven=!1,ys(e)},n.append(s)})}function Zn(n,t,e,i,s){const r=St(n);r.innerHTML="";for(const[o,a,l]of t){const c=document.createElement("button");s&&(c.className=s),c.classList.toggle("on",o===e),l?c.style.background=l:c.textContent=a,c.setAttribute("aria-label",a),c.onclick=()=>{Ht.start(),Ht.click(),r.querySelectorAll("button").forEach(h=>h.classList.toggle("on",h===c)),i(o)},r.append(c)}}function l_(){H.carV=!0,Zn("cSh",[["sedan","Sedan"],["suv","SUV"],["hatch","Hatchback"]],Zt.car,n=>{Zt.car=n,Rn(),Wf()}),Zn("cCo",Object.entries(Si).map(([n,t])=>[n,n,`rgb(${t.map(e=>Math.round(255*Math.pow(e,.45))).join()})`]),Zt.col,n=>{Zt.col=n,Rn(),Me.color=Si[n]},"sw")}function c_(){const n=Zt.free;Zn("fPl",js.map(t=>[t[0],t[0]]),n.p,t=>{n.p=t,Rn()}),Zn("fHo",Object.entries(mf).map(([t,e])=>[t,e.name]),n.h,t=>{n.h=t,Rn()}),Zn("fWe",[["clear","Clear"],["rain","Rain"],["fog","Fog"]],n.w,t=>{n.w=t,Rn()}),Zn("fTr",[[0,"Empty roads"],[6,"Light"],[14,"Normal"],[be?24:18,"Busy"]],n.t,t=>{n.t=t,Rn()}),St("fGo").onclick=dc}function h_(){Zn("sQ",[[-1,"Automatic"],[0,"Low"],[1,"Medium"],[2,"High"]],Zt.q,n=>{Zt.q=n,Rn(),Sn("","ok","Saved"),setTimeout(()=>location.reload(),350)}),Zn("sG",[["auto","Easy: pedals choose D and R"],["real","Real: I shift P R N D myself"]],Zt.gear,n=>{Zt.gear=n,Rn()}),Zn("sV",[[!0,"On"],[!1,"Off"]],Zt.voice,n=>{Zt.voice=Ht.voice=n,n||Ht.hush(),Rn()}),Zn("sL",[[!0,"Show"],[!1,"Hide"]],Zt.line,n=>{Zt.line=n,Rn()}),St("kt").innerHTML=[["Gas","W / Up"],["Brake","S / Down"],["Steer","A D / Left Right"],["Parking brake","Space"],["Left / right signal","Q / E"],["Hazard lights","J"],["Headlights","L"],["Horn","H"],["Seat belt","B"],["Start / stop engine","I"],["Gears P R N D","1 2 3 4"],["Change view","C"],["Look left / right / back","Z / X / V"],["Look around","Drag the mouse"],["Map","M"],["Back to the road","R"],["Pause","P / Esc"]].map(n=>`<div><span>${n[0]}</span><kbd>${n[1]}</kbd></div>`).join(""),St("crd").textContent="Made by Duskway. Car shape based on Car Concept by Eric Chadwick, Darmstadt Graphics Group (CC BY 4.0), changed. Trees by LOLIPOP (CC BY 4.0), changed. Surfaces from Poly Haven and ambientCG (CC0). Full list: credits.txt"}let Qe=null;function Hf(){const n=St("bm"),t=js.map(s=>{const r=kl(s),o=r.e.line.at(r.d>0?s[3]:r.e.len-s[3]);return[s[0],o.x,o.z]}),e=()=>{const s=n.getBoundingClientRect(),r=Math.min(2,devicePixelRatio);n.width=s.width*r,n.height=s.height*r,Qe.d=r,Af(n,{x:Qe.x,z:Qe.z,k:Qe.k*r,me:Yt,big:1,names:1,places:t,route:H.guide.r?H.guide.r.slice(H.guide.i):null,end:H.guide.end})};Qe={x:Yt.x,z:Yt.z,k:.62},Zn("mPl",js.map(s=>[s[0],s[0]]),null,s=>{const r=js.find(o=>o[0]==s);gu(kl(r),r[3])}),requestAnimationFrame(e);let i=null;n.onpointerdown=s=>{i=[s.clientX,s.clientY,0]},n.onpointermove=s=>{if(!i)return;const r=s.clientX-i[0],o=s.clientY-i[1];i[2]+=Math.abs(r)+Math.abs(o),Qe.x-=r/Qe.k,Qe.z-=o/Qe.k,i[0]=s.clientX,i[1]=s.clientY,e()},n.onpointerup=s=>{if(i&&i[2]<8){const r=n.getBoundingClientRect(),o=Qe.x+(s.clientX-r.left-r.width/2)/Qe.k,a=Qe.z+(s.clientY-r.top-r.height/2)/Qe.k,l=ec(o,a,40)[0];if(l){const c=l.e.one||l.lat>0?1:-1,h=Bn.find(u=>u.e===l.e&&u.d==c);gu(h,c>0?l.s:l.e.len-l.s)}}i=null},n.onwheel=s=>{s.preventDefault(),Qe.k=Kt(Qe.k*(s.deltaY>0?.85:1.18),.12,3),e()},n.ondblclick=()=>{Qe.k=Kt(Qe.k*1.6,.12,3),e()}}function gu(n,t){if(H.les){Sn("","flag","Finish the lesson first","In free drive you can go anywhere.");return}if(t=Kt(t,n.s0+6,n.e.len-n.s1-2),!H.guide.to(n,t)){Sn("","warn","No road leads there from here");return}Ma(),H.say("Route set. Follow the blue line."),St("cky").innerHTML="",setTimeout(()=>{H.les||St("coach").classList.add("hide")},4500)}function ya(){J.px=J.x,J.pz=J.z,J.pa=J.a,Yt.x=J.x,Yt.y=J.y,Yt.z=J.z,Yt.a=J.a,Bs=0}let Bs=0,zr=0;const aa={x:0,z:0,a:0,v:0,hx:.9,hz:2.3,me:1};function Gf(n){H.now+=n,Fl-=n,Wv(n),Bs+=n;const t=1/120;let e=0;for(;Bs>=t&&e++<14;)Bs-=t,J.step(t,...H.inp,Xe.wet.value);e>=14&&(Bs=0),J.settle(n);const i=Cv(J,u_());if(i){if(H.lastHit=[i.v.toFixed(1),i.s.t||"solid",i.s.x|0,i.s.z|0,i.s.v||0,i.s.cn?1:0].join("|"),i.s.cone){if(!i.s.t){i.s.t=.01,i.s.dir=J.a;const o=Math.max(2,J.v);i.s.vx=Math.sin(J.a)*o*.7+(Math.random()-.5),i.s.vz=Math.cos(J.a)*o*.7+(Math.random()-.5),i.s.vy=2.2,Ht.burst(.08,.4,900),H.rules.fault("cone")}}else if(i.v>.5&&H.now-(H.hitT||-9)>.6&&(H.hitT=H.now,Ht.crash(i.v),qt.sh=Math.min(.5,i.v*.06),i.v>.9)){const o=i.s,a=o.ai&&(o.x-J.x)*Math.sin(J.a)+(o.z-J.z)*Math.cos(J.a)<-1.5&&(o.v||0)>J.v+.5;o.ai&&(a||J.v<2.2&&(o.v||0)>J.v+.6)?Sn("","warn","The other driver hit you","You are not to blame. No points are taken."):H.rules.fault("crash"),i.s.ai&&(i.s.v=0,i.s.w=0,i.s.hitP=1)}}const s=Bs/t;Yt.x=Vt(J.px,J.x,1),Yt.x=J.px+(J.x-J.px)*s,Yt.z=J.pz+(J.z-J.pz)*s,Yt.a=J.pa+(J.a-J.pa)*s,Yt.y=J.y,Object.assign(aa,{x:J.x,z:J.z,a:J.a,v:J.vx,hx:J.hx,hz:J.hz,wait:J.wait,waitT:J.waitT}),hn.step(n,aa,Hi),Hi.step(n,J),Dv(n,J,Li.gates),sn.g.visible&&!H.tr&&Math.hypot(J.x-sn.at,J.z+420)<400&&(H.tr=1,Ht.train()),sn.g.visible||(H.tr=0),H.rules.step(n),H.guide.step(n),Jv(n);const r=H.sig;if(r.l||r.r){r.l?H.sigLt=H.now:H.sigRt=H.now;const o=r.l?J.sw:-J.sw;o>.24?H.turned=1:H.turned&&o<.05&&(r.l=r.r=!1,H.turned=0,Ht.click())}if(H.bus&&H.bus.red){Math.hypot(J.x-H.bus.x,J.z-H.bus.z)<34&&J.v<.2&&(H.bus.w+=n),H.bus.w>5.5&&(H.bus.red=!1,H.good("The lights are off. Now you may go.")),H.bus.l[1]=H.bus.l[2]=0,H.busF.visible=!0;const a=Math.floor(H.now*2.2)&1;H.busF.children.forEach((l,c)=>l.material.color.setRGB(...(c&1)==a?[4,.15,.08]:[.12,.01,.01]))}else H.busF.visible=!!H.bus;if(H.bus&&H.busF.visible&&(H.busF.position.set(H.bus.x,H.bus.y,H.bus.z),H.busF.rotation.y=H.bus.a,H.bus.red||H.busF.children.forEach(o=>o.material.color.setRGB(.12,.01,.01))),J.x>3330||J.x<-1450||J.x>2960&&J.z>-650){const o=J.z<-700;Sn("","flag",o?"You missed your exit":"This road leaves Maple Hollow",o?"On the interstate never stop or back up. Take the next exit and come back.":"We turn around here."),o?H.on("HA","HB",60,2):H.on("X","M5",60),Object.assign(J,{on:!0,belt:!0,gear:"D",vx:o?26:12,gi:o?5:3}),ya()}if(H.les&&H.stp?(H.st.t+=n,H.stp.test(H,H.st,n)&&uc()):!H.les&&H.guide.done&&H.guide.r&&(H.guide.clear(),H.guide.done=!1,H.good("You have arrived.")),H.mk){const o=_n.userData,a=H.mk.ok;o.bm.color.set(a?3400317:3116543),o.cm.uniforms.c.value.set(a?3400317:3116543)}}const Ji=[];function u_(){Ji.length=0;for(const n of hn.cars)Ji.push(n);for(const n of H.fixed)Ji.push(n);for(const n of vs)!n.off&&Math.abs(n.x-J.x)<9&&Math.abs(n.z-J.z)<9&&Ji.push(n);for(const n of H.cones)n.t||Ji.push(n);for(const n of Hi.list)Math.abs(n.x-J.x)<6&&Math.abs(n.z-J.z)<6&&Ji.push(n);return Ji}Jn.cone=[3,"You touched a cone","Drive slower and look at the gap, not at the cone."];function Vf(n){requestAnimationFrame(Vf);let t=Math.min(.05,(n-zr)/1e3||.016);const e=n-zr;if(zr=n,!H.stopLoop){if(Xe.time.value+=t,H.mode=="drive"){Gf(t);const i=Nr();lc(t),Ff(i),Ht.run(J,{in:Bi()==1,rain:cn.rain,off:H.rules.at&&Math.abs(H.rules.at.lat)>H.rules.at.e.hw+.2&&!H.rules.lot&&!H.rules.box})}else if(H.mode=="menu"){Object.assign(aa,{x:J.x,z:J.z,a:J.a,v:0}),hn.step(t,aa,null),H.now+=t;const i=H.now*.09,s=H.carV,r=s?H.now*.22:.65+Math.sin(i)*.42,o=s?6.2:6.6,a=s?1.7:1.25+Math.sin(i*.7)*.25,l=s?0:innerWidth>innerHeight?1.6:0;ce.position.set(J.x+Math.sin(J.a+r)*o,J.y+a,J.z+Math.cos(J.a+r)*o),Vo.set(Math.cos(J.a+r),0,-Math.sin(J.a+r)),ce.up.copy(Nf),ce.lookAt(J.x-Vo.x*-l*-1,J.y+(innerWidth<innerHeight?s?.1:-.9:.72),J.z-Vo.z*-l*-1),qt.f=innerWidth<innerHeight?62:42;const c=Zt.cam;Zt.cam=0,Nr(),Zt.cam=c,Zt.camN=0,ii.visible=!1}else H.mode=="rep"&&Nr();if(zf(),e<200&&(No+=(e-No)*.04,H.mode=="drive"&&Xo%45==0&&!document.hidden)){const i=be?.62:.5;No>24&&es>i?(es=Math.max(i,es-.1),la()):No<17.4&&es<1&&pu++>8&&(pu=0,es=Math.min(1,es+.06),la())}}}const f_=Math.min(devicePixelRatio||1,be>1?2:be?1.5:1.1);function la(){Ee.setPixelRatio(f_*es),Ee.setSize(innerWidth,innerHeight,!1),ce.aspect=innerWidth/innerHeight,ce.updateProjectionMatrix(),Uf()}function Wf(){if(Me&&Ue.remove(Me.g),Me=dv(Zt.car,be),Me.color=Si[Zt.col],J.set(Zt.car),$e=Nv(Zt.car),Me.body.add($e.g),$e.g.visible=!1,Ue.add(Me.g),ms&&$e.setMap(ms),ls){const n=$e.mir.geometry,t=n.attributes.uv;for(let e=0;e<t.count;e++)t.setXY(e,Vt(.31,.69,t.getX(e)),Vt(.16,.92,t.getY(e)));$e.mir.material.map=ls.texture,$e.mir.material.needsUpdate=!0}}async function d_(){const n=l=>{St("bf").style.width=Math.round(l*100)+"%"};n(.04),Ee=new $u({canvas:St("c"),antialias:be>0,powerPreference:"high-performance"}),Ee.toneMapping=Mu,Ee.shadowMap.enabled=be>0,Ee.shadowMap.type=vu,Ue=new da,ce=new Mn(58,1,.2,3600),ce.rotation.order="YXZ";const t=setInterval(()=>n(.05+qx.p*.62),120);await Promise.all([document.fonts.load("800 20px Overpass"),document.fonts.load("900 20px Overpass"),document.fonts.load("600 20px Overpass")]),await Promise.all([Yx(be>1?12:be?6:3),fv(),hv()]),clearInterval(t),n(.7);const e=()=>new Promise(l=>setTimeout(l,20));await e(),ml=jx(),Lr=Qx(ml),Ue.add(Lr.g),n(.78),await e(),Li=av(ml,Lr,be),Ue.add(Li.g),n(.86),await e(),qs=uv(Li.built,Li.shrubs,be),Ue.add(qs.g),qs.init(Ee),n(.9),await e(),Tv(),_v(),Ul=new Mv(be?56:40,be>0),Ue.add(Ul.g),cn=ev(Ee,Ue,be>0?be:-1),hn=new Lv(10),Hi=new Iv,Ue.add(Hi.g),Ue.add(Pv()),cs=new Nx(16773590,0,150,.56,.9,1.25),Ue.add(cs,cs.target);const i=H.busF=new he;for(const l of[-5.12,3.72])for(const c of[-1,1]){const h=new Pt(new Fi(.13,12,8),new mn({toneMapped:!1}));h.position.set(c*.98,2.72,l),i.add(h)}i.visible=!1,Ue.add(i);const s=ur(12),r=Object.keys(Si).filter(l=>l!="yellow"&&l!="orange"),o=["sedan","suv","suv","hatch","pickup","sedan","van"],a=(l,c,h,u,f)=>{const d=o[Math.floor(s()*o.length)],g=Ce[d];vs.push({t:d,x:l,z:c,a:h,y:u,c:Si[r[Math.floor(s()*r.length)]],l:[0,0,0,0],hx:g.W/2,hz:g.L/2,v:0,fix:1,par:f})};for(const l of Lr.bays)l.x>340||s()<(l.par?.42:.5)&&a(l.x+(s()-.5)*.4,l.z+(l.par?Math.sign(l.sd)*.1:(s()-.5)*.3),l.a+(l.par?0:s()<.3?Math.PI:0)+(s()-.5)*.03,Jt(l.x,l.z)+(l.par?0:.02),l.par);for(const l of Li.parked)a(l.x,l.z,l.a,l.y);ms=new Zl(Of),ms.colorSpace=Ne,Wf(),$e.setMap(ms),qv(),Zv(),Qv(),t_(),la(),addEventListener("resize",la),Df(),n(.95),await e(),Kr(),lc(.016),Nr(),qs.update(J.x,J.z,!0),Ee.compile(Ue,ce),zr=performance.now(),requestAnimationFrame(Vf),await new Promise(l=>setTimeout(l,250)),n(1),await new Promise(l=>setTimeout(l,250)),St("boot").classList.add("out"),setTimeout(()=>St("boot").remove(),600),H.ok=!0}document.addEventListener("visibilitychange",()=>{document.hidden&&(_a(),Ht.quiet())});Object.assign(H,{train:sn,begin:ys,LESSONS:ki,TEST:xa,freeDrive:dc,tick:Gf,K:nn,I:le,SV:Zt,pose:Yt,camera:lc,showCar:Nr,picture:zf,hud:Ff,C:qt,toMenu:Kr,next:uc,open:bi,finish:fc,get cab(){return $e},get pc(){return Me},get parked(){return vs},R:()=>Ee,scene:()=>Ue,cam:()=>ce,dirs:Bn,nodes:Le,edges:_e,H:Jt,light:vi,legOf:rc});d_().catch(n=>{console.error(n),St("tip").textContent="The game could not start: "+n.message+". Try another browser or a newer device."});
