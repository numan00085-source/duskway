/**
 * @license
 * Copyright 2010-2023 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Lc="160";const al="attached",rf="detached";const Nn="",Ie="srgb",Ai="srgb-linear",Pc="display-p3",Yo="display-p3-linear",Fo="linear",Ce="srgb",Uo="rec709",zo="p3";const cl="300 es";class Zs{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const hn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],la=Math.PI/180,cc=180/Math.PI;function ps(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(hn[i&255]+hn[i>>8&255]+hn[i>>16&255]+hn[i>>24&255]+"-"+hn[t&255]+hn[t>>8&255]+"-"+hn[t>>16&15|64]+hn[t>>24&255]+"-"+hn[e&63|128]+hn[e>>8&255]+"-"+hn[e>>16&255]+hn[e>>24&255]+hn[n&255]+hn[n>>8&255]+hn[n>>16&255]+hn[n>>24&255]).toLowerCase()}function rn(i,t,e){return Math.max(t,Math.min(e,i))}function of(i,t){return(i%t+t)%t}function ha(i,t,e){return(1-e)*i+e*t}function ll(i){return(i&i-1)===0&&i!==0}function lc(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function ir(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Sn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}class _t{constructor(t=0,e=0){_t.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(rn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class se{constructor(t,e,n,s,r,o,a,l,c){se.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],m=n[5],g=n[8],v=s[0],p=s[3],d=s[6],_=s[1],x=s[4],M=s[7],y=s[2],S=s[5],w=s[8];return r[0]=o*v+a*_+l*y,r[3]=o*p+a*x+l*S,r[6]=o*d+a*M+l*w,r[1]=c*v+h*_+u*y,r[4]=c*p+h*x+u*S,r[7]=c*d+h*M+u*w,r[2]=f*v+m*_+g*y,r[5]=f*p+m*x+g*S,r[8]=f*d+m*M+g*w,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,f=a*l-h*r,m=c*r-o*l,g=e*u+n*f+s*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=u*v,t[1]=(s*c-h*n)*v,t[2]=(a*n-s*o)*v,t[3]=f*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-a*e)*v,t[6]=m*v,t[7]=(n*l-c*e)*v,t[8]=(o*e-n*r)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(ua.makeScale(t,e)),this}rotate(t){return this.premultiply(ua.makeRotation(-t)),this}translate(t,e){return this.premultiply(ua.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const ua=new se;function qh(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Io(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function af(){const i=Io("canvas");return i.style.display="block",i}const hl={};function vr(i){i in hl||(hl[i]=!0,console.warn(i))}const ul=new se().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),fl=new se().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Nr={[Ai]:{transfer:Fo,primaries:Uo,toReference:i=>i,fromReference:i=>i},[Ie]:{transfer:Ce,primaries:Uo,toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[Yo]:{transfer:Fo,primaries:zo,toReference:i=>i.applyMatrix3(fl),fromReference:i=>i.applyMatrix3(ul)},[Pc]:{transfer:Ce,primaries:zo,toReference:i=>i.convertSRGBToLinear().applyMatrix3(fl),fromReference:i=>i.applyMatrix3(ul).convertLinearToSRGB()}},cf=new Set([Ai,Yo]),ye={enabled:!0,_workingColorSpace:Ai,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!cf.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,t,e){if(this.enabled===!1||t===e||!t||!e)return i;const n=Nr[t].toReference,s=Nr[e].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,t){return this.convert(i,this._workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this._workingColorSpace)},getPrimaries:function(i){return Nr[i].primaries},getTransfer:function(i){return i===Nn?Fo:Nr[i].transfer}};function Hs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function fa(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let xs;class Xh{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{xs===void 0&&(xs=Io("canvas")),xs.width=t.width,xs.height=t.height;const n=xs.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=xs}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Io("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Hs(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Hs(e[n]/255)*255):e[n]=Hs(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let lf=0;class Yh{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:lf++}),this.uuid=ps(),this.data=t,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(da(s[o].image)):r.push(da(s[o]))}else r=da(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function da(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Xh.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let hf=0;class dn extends Zs{constructor(t=dn.DEFAULT_IMAGE,e=dn.DEFAULT_MAPPING,n=1001,s=1001,r=1006,o=1008,a=1023,l=1009,c=dn.DEFAULT_ANISOTROPY,h=Nn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:hf++}),this.uuid=ps(),this.name="",this.source=new Yh(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new _t(0,0),this.repeat=new _t(1,1),this.center=new _t(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new se,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(vr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===3001?Ie:Nn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==300)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case 1e3:t.x=t.x-Math.floor(t.x);break;case 1001:t.x=t.x<0?0:1;break;case 1002:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case 1e3:t.y=t.y-Math.floor(t.y);break;case 1001:t.y=t.y<0?0:1;break;case 1002:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return vr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===Ie?3001:3e3}set encoding(t){vr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=t===3001?Ie:Nn}}dn.DEFAULT_IMAGE=null;dn.DEFAULT_MAPPING=300;dn.DEFAULT_ANISOTROPY=1;class Ee{constructor(t=0,e=0,n=0,s=1){Ee.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],m=l[5],g=l[9],v=l[2],p=l[6],d=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(g+p)<.1&&Math.abs(c+m+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const x=(c+1)/2,M=(m+1)/2,y=(d+1)/2,S=(h+f)/4,w=(u+v)/4,T=(g+p)/4;return x>M&&x>y?x<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(x),s=S/n,r=w/n):M>y?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=S/s,r=T/s):y<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(y),n=w/r,s=T/r),this.set(n,s,r,e),this}let _=Math.sqrt((p-g)*(p-g)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(p-g)/_,this.y=(u-v)/_,this.z=(f-h)/_,this.w=Math.acos((c+m+d-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class uf extends Zs{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Ee(0,0,t,e),this.scissorTest=!1,this.viewport=new Ee(0,0,t,e);const s={width:t,height:e,depth:1};n.encoding!==void 0&&(vr("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===3001?Ie:Nn),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new dn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(t,e,n=1){(this.width!==t||this.height!==e||this.depth!==n)&&(this.width=t,this.height=e,this.depth=n,this.texture.image.width=t,this.texture.image.height=e,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.texture=t.texture.clone(),this.texture.isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Yh(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Qn extends uf{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Dc extends dn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ff extends dn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Me{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3];const f=r[o+0],m=r[o+1],g=r[o+2],v=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=m,t[e+2]=g,t[e+3]=v;return}if(u!==v||l!==f||c!==m||h!==g){let p=1-a;const d=l*f+c*m+h*g+u*v,_=d>=0?1:-1,x=1-d*d;if(x>Number.EPSILON){const y=Math.sqrt(x),S=Math.atan2(y,d*_);p=Math.sin(p*S)/y,a=Math.sin(a*S)/y}const M=a*_;if(l=l*p+f*M,c=c*p+m*M,h=h*p+g*M,u=u*p+v*M,p===1-a){const y=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=y,c*=y,h*=y,u*=y}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){const a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],f=r[o+1],m=r[o+2],g=r[o+3];return t[e]=a*g+h*u+l*m-c*f,t[e+1]=l*g+h*f+c*u-a*m,t[e+2]=c*g+h*m+a*f-l*u,t[e+3]=h*g-a*u-l*f-c*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),f=l(n/2),m=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*m*g,this._y=c*m*u-f*h*g,this._z=c*h*g+f*m*u,this._w=c*h*u-f*m*g;break;case"YXZ":this._x=f*h*u+c*m*g,this._y=c*m*u-f*h*g,this._z=c*h*g-f*m*u,this._w=c*h*u+f*m*g;break;case"ZXY":this._x=f*h*u-c*m*g,this._y=c*m*u+f*h*g,this._z=c*h*g+f*m*u,this._w=c*h*u-f*m*g;break;case"ZYX":this._x=f*h*u-c*m*g,this._y=c*m*u+f*h*g,this._z=c*h*g-f*m*u,this._w=c*h*u+f*m*g;break;case"YZX":this._x=f*h*u+c*m*g,this._y=c*m*u+f*h*g,this._z=c*h*g-f*m*u,this._w=c*h*u-f*m*g;break;case"XZY":this._x=f*h*u-c*m*g,this._y=c*m*u-f*h*g,this._z=c*h*g+f*m*u,this._w=c*h*u+f*m*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){const m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(h-l)*m,this._y=(r-c)*m,this._z=(o-s)*m}else if(n>a&&n>u){const m=2*Math.sqrt(1+n-a-u);this._w=(h-l)/m,this._x=.25*m,this._y=(s+o)/m,this._z=(r+c)/m}else if(a>u){const m=2*Math.sqrt(1+a-n-u);this._w=(r-c)/m,this._x=(s+o)/m,this._y=.25*m,this._z=(l+h)/m}else{const m=2*Math.sqrt(1+u-n-a);this._w=(o-s)/m,this._x=(r+c)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(rn(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const m=1-e;return this._w=m*o+e*this._w,this._x=m*n+e*this._x,this._y=m*s+e*this._y,this._z=m*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=Math.random(),e=Math.sqrt(1-t),n=Math.sqrt(t),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(e*Math.cos(s),n*Math.sin(r),n*Math.cos(r),e*Math.sin(s))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class C{constructor(t=0,e=0,n=0){C.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(dl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(dl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return pa.copy(this).projectOnVector(t),this.sub(pa)}reflect(t){return this.sub(pa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(rn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=(Math.random()-.5)*2,e=Math.random()*Math.PI*2,n=Math.sqrt(1-t**2);return this.x=n*Math.cos(e),this.y=n*Math.sin(e),this.z=t,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const pa=new C,dl=new Me;class Wi{constructor(t=new C(1/0,1/0,1/0),e=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(qn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(qn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=qn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,qn):qn.fromBufferAttribute(r,o),qn.applyMatrix4(t.matrixWorld),this.expandByPoint(qn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Or.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Or.copy(n.boundingBox)),Or.applyMatrix4(t.matrixWorld),this.union(Or)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,qn),qn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(sr),Br.subVectors(this.max,sr),_s.subVectors(t.a,sr),Ms.subVectors(t.b,sr),ys.subVectors(t.c,sr),Ci.subVectors(Ms,_s),Li.subVectors(ys,Ms),Yi.subVectors(_s,ys);let e=[0,-Ci.z,Ci.y,0,-Li.z,Li.y,0,-Yi.z,Yi.y,Ci.z,0,-Ci.x,Li.z,0,-Li.x,Yi.z,0,-Yi.x,-Ci.y,Ci.x,0,-Li.y,Li.x,0,-Yi.y,Yi.x,0];return!ma(e,_s,Ms,ys,Br)||(e=[1,0,0,0,1,0,0,0,1],!ma(e,_s,Ms,ys,Br))?!1:(kr.crossVectors(Ci,Li),e=[kr.x,kr.y,kr.z],ma(e,_s,Ms,ys,Br))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,qn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(qn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(gi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),gi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),gi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),gi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),gi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),gi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),gi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),gi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(gi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const gi=[new C,new C,new C,new C,new C,new C,new C,new C],qn=new C,Or=new Wi,_s=new C,Ms=new C,ys=new C,Ci=new C,Li=new C,Yi=new C,sr=new C,Br=new C,kr=new C,$i=new C;function ma(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){$i.fromArray(i,r);const a=s.x*Math.abs($i.x)+s.y*Math.abs($i.y)+s.z*Math.abs($i.z),l=t.dot($i),c=e.dot($i),h=n.dot($i);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const df=new Wi,rr=new C,ga=new C;class Ri{constructor(t=new C,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):df.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;rr.subVectors(t,this.center);const e=rr.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(rr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ga.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(rr.copy(t.center).add(ga)),this.expandByPoint(rr.copy(t.center).sub(ga))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const vi=new C,va=new C,Gr=new C,Pi=new C,xa=new C,Hr=new C,_a=new C;class Fc{constructor(t=new C,e=new C(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,vi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=vi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(vi.copy(this.origin).addScaledVector(this.direction,e),vi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){va.copy(t).add(e).multiplyScalar(.5),Gr.copy(e).sub(t).normalize(),Pi.copy(this.origin).sub(va);const r=t.distanceTo(e)*.5,o=-this.direction.dot(Gr),a=Pi.dot(this.direction),l=-Pi.dot(Gr),c=Pi.lengthSq(),h=Math.abs(1-o*o);let u,f,m,g;if(h>0)if(u=o*l-a,f=o*a-l,g=r*h,u>=0)if(f>=-g)if(f<=g){const v=1/h;u*=v,f*=v,m=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),m=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),m=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),m=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),m=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),m=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),m=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(va).addScaledVector(Gr,f),m}intersectSphere(t,e){vi.subVectors(t.center,this.origin);const n=vi.dot(this.direction),s=vi.dot(vi)-n*n,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,vi)!==null}intersectTriangle(t,e,n,s,r){xa.subVectors(e,t),Hr.subVectors(n,t),_a.crossVectors(xa,Hr);let o=this.direction.dot(_a),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Pi.subVectors(this.origin,t);const l=a*this.direction.dot(Hr.crossVectors(Pi,Hr));if(l<0)return null;const c=a*this.direction.dot(xa.cross(Pi));if(c<0||l+c>o)return null;const h=-a*Pi.dot(_a);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ot{constructor(t,e,n,s,r,o,a,l,c,h,u,f,m,g,v,p){Ot.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,u,f,m,g,v,p)}set(t,e,n,s,r,o,a,l,c,h,u,f,m,g,v,p){const d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=l,d[2]=c,d[6]=h,d[10]=u,d[14]=f,d[3]=m,d[7]=g,d[11]=v,d[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ot().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/bs.setFromMatrixColumn(t,0).length(),r=1/bs.setFromMatrixColumn(t,1).length(),o=1/bs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const f=o*h,m=o*u,g=a*h,v=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=m+g*c,e[5]=f-v*c,e[9]=-a*l,e[2]=v-f*c,e[6]=g+m*c,e[10]=o*l}else if(t.order==="YXZ"){const f=l*h,m=l*u,g=c*h,v=c*u;e[0]=f+v*a,e[4]=g*a-m,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=m*a-g,e[6]=v+f*a,e[10]=o*l}else if(t.order==="ZXY"){const f=l*h,m=l*u,g=c*h,v=c*u;e[0]=f-v*a,e[4]=-o*u,e[8]=g+m*a,e[1]=m+g*a,e[5]=o*h,e[9]=v-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const f=o*h,m=o*u,g=a*h,v=a*u;e[0]=l*h,e[4]=g*c-m,e[8]=f*c+v,e[1]=l*u,e[5]=v*c+f,e[9]=m*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const f=o*l,m=o*c,g=a*l,v=a*c;e[0]=l*h,e[4]=v-f*u,e[8]=g*u+m,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=m*u+g,e[10]=f-v*u}else if(t.order==="XZY"){const f=o*l,m=o*c,g=a*l,v=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+v,e[5]=o*h,e[9]=m*u-g,e[2]=g*u-m,e[6]=a*h,e[10]=v*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(pf,t,mf)}lookAt(t,e,n){const s=this.elements;return Dn.subVectors(t,e),Dn.lengthSq()===0&&(Dn.z=1),Dn.normalize(),Di.crossVectors(n,Dn),Di.lengthSq()===0&&(Math.abs(n.z)===1?Dn.x+=1e-4:Dn.z+=1e-4,Dn.normalize(),Di.crossVectors(n,Dn)),Di.normalize(),Vr.crossVectors(Dn,Di),s[0]=Di.x,s[4]=Vr.x,s[8]=Dn.x,s[1]=Di.y,s[5]=Vr.y,s[9]=Dn.y,s[2]=Di.z,s[6]=Vr.z,s[10]=Dn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],m=n[13],g=n[2],v=n[6],p=n[10],d=n[14],_=n[3],x=n[7],M=n[11],y=n[15],S=s[0],w=s[4],T=s[8],b=s[12],E=s[1],P=s[5],B=s[9],Y=s[13],U=s[2],D=s[6],F=s[10],I=s[14],H=s[3],N=s[7],$=s[11],k=s[15];return r[0]=o*S+a*E+l*U+c*H,r[4]=o*w+a*P+l*D+c*N,r[8]=o*T+a*B+l*F+c*$,r[12]=o*b+a*Y+l*I+c*k,r[1]=h*S+u*E+f*U+m*H,r[5]=h*w+u*P+f*D+m*N,r[9]=h*T+u*B+f*F+m*$,r[13]=h*b+u*Y+f*I+m*k,r[2]=g*S+v*E+p*U+d*H,r[6]=g*w+v*P+p*D+d*N,r[10]=g*T+v*B+p*F+d*$,r[14]=g*b+v*Y+p*I+d*k,r[3]=_*S+x*E+M*U+y*H,r[7]=_*w+x*P+M*D+y*N,r[11]=_*T+x*B+M*F+y*$,r[15]=_*b+x*Y+M*I+y*k,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],m=t[14],g=t[3],v=t[7],p=t[11],d=t[15];return g*(+r*l*u-s*c*u-r*a*f+n*c*f+s*a*m-n*l*m)+v*(+e*l*m-e*c*f+r*o*f-s*o*m+s*c*h-r*l*h)+p*(+e*c*u-e*a*m-r*o*u+n*o*m+r*a*h-n*c*h)+d*(-s*a*h-e*l*u+e*a*f+s*o*u-n*o*f+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],m=t[11],g=t[12],v=t[13],p=t[14],d=t[15],_=u*p*c-v*f*c+v*l*m-a*p*m-u*l*d+a*f*d,x=g*f*c-h*p*c-g*l*m+o*p*m+h*l*d-o*f*d,M=h*v*c-g*u*c+g*a*m-o*v*m-h*a*d+o*u*d,y=g*u*l-h*v*l-g*a*f+o*v*f+h*a*p-o*u*p,S=e*_+n*x+s*M+r*y;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const w=1/S;return t[0]=_*w,t[1]=(v*f*r-u*p*r-v*s*m+n*p*m+u*s*d-n*f*d)*w,t[2]=(a*p*r-v*l*r+v*s*c-n*p*c-a*s*d+n*l*d)*w,t[3]=(u*l*r-a*f*r-u*s*c+n*f*c+a*s*m-n*l*m)*w,t[4]=x*w,t[5]=(h*p*r-g*f*r+g*s*m-e*p*m-h*s*d+e*f*d)*w,t[6]=(g*l*r-o*p*r-g*s*c+e*p*c+o*s*d-e*l*d)*w,t[7]=(o*f*r-h*l*r+h*s*c-e*f*c-o*s*m+e*l*m)*w,t[8]=M*w,t[9]=(g*u*r-h*v*r-g*n*m+e*v*m+h*n*d-e*u*d)*w,t[10]=(o*v*r-g*a*r+g*n*c-e*v*c-o*n*d+e*a*d)*w,t[11]=(h*a*r-o*u*r-h*n*c+e*u*c+o*n*m-e*a*m)*w,t[12]=y*w,t[13]=(h*v*s-g*u*s+g*n*f-e*v*f-h*n*p+e*u*p)*w,t[14]=(g*a*s-o*v*s-g*n*l+e*v*l+o*n*p-e*a*p)*w,t[15]=(o*u*s-h*a*s+h*n*l-e*u*l-o*n*f+e*a*f)*w,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,f=r*c,m=r*h,g=r*u,v=o*h,p=o*u,d=a*u,_=l*c,x=l*h,M=l*u,y=n.x,S=n.y,w=n.z;return s[0]=(1-(v+d))*y,s[1]=(m+M)*y,s[2]=(g-x)*y,s[3]=0,s[4]=(m-M)*S,s[5]=(1-(f+d))*S,s[6]=(p+_)*S,s[7]=0,s[8]=(g+x)*w,s[9]=(p-_)*w,s[10]=(1-(f+v))*w,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=bs.set(s[0],s[1],s[2]).length();const o=bs.set(s[4],s[5],s[6]).length(),a=bs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Xn.copy(this);const c=1/r,h=1/o,u=1/a;return Xn.elements[0]*=c,Xn.elements[1]*=c,Xn.elements[2]*=c,Xn.elements[4]*=h,Xn.elements[5]*=h,Xn.elements[6]*=h,Xn.elements[8]*=u,Xn.elements[9]*=u,Xn.elements[10]*=u,e.setFromRotationMatrix(Xn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=2e3){const l=this.elements,c=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s);let m,g;if(a===2e3)m=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===2001)m=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=2e3){const l=this.elements,c=1/(e-t),h=1/(n-s),u=1/(o-r),f=(e+t)*c,m=(n+s)*h;let g,v;if(a===2e3)g=(o+r)*u,v=-2*u;else if(a===2001)g=r*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-m,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const bs=new C,Xn=new Ot,pf=new C(0,0,0),mf=new C(1,1,1),Di=new C,Vr=new C,Dn=new C,pl=new Ot,ml=new Me;class bn{constructor(t=0,e=0,n=0,s=bn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(rn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-rn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(rn(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,m),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-rn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(rn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-rn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return pl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(pl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ml.setFromEuler(this),this.setFromQuaternion(ml,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}bn.DEFAULT_ORDER="XYZ";class $h{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let gf=0;const gl=new C,Ss=new Me,xi=new Ot,Wr=new C,or=new C,vf=new C,xf=new Me,vl=new C(1,0,0),xl=new C(0,1,0),_l=new C(0,0,1),_f={type:"added"},Mf={type:"removed"};class $e extends Zs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:gf++}),this.uuid=ps(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=$e.DEFAULT_UP.clone();const t=new C,e=new bn,n=new Me,s=new C(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ot},normalMatrix:{value:new se}}),this.matrix=new Ot,this.matrixWorld=new Ot,this.matrixAutoUpdate=$e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=$e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new $h,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ss.setFromAxisAngle(t,e),this.quaternion.multiply(Ss),this}rotateOnWorldAxis(t,e){return Ss.setFromAxisAngle(t,e),this.quaternion.premultiply(Ss),this}rotateX(t){return this.rotateOnAxis(vl,t)}rotateY(t){return this.rotateOnAxis(xl,t)}rotateZ(t){return this.rotateOnAxis(_l,t)}translateOnAxis(t,e){return gl.copy(t).applyQuaternion(this.quaternion),this.position.add(gl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(vl,t)}translateY(t){return this.translateOnAxis(xl,t)}translateZ(t){return this.translateOnAxis(_l,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(xi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Wr.copy(t):Wr.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),or.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?xi.lookAt(or,Wr,this.up):xi.lookAt(Wr,or,this.up),this.quaternion.setFromRotationMatrix(xi),s&&(xi.extractRotation(s.matrixWorld),Ss.setFromRotationMatrix(xi),this.quaternion.premultiply(Ss.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(_f)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Mf)),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),xi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),xi.multiply(t.parent.matrixWorld)),t.applyMatrix4(xi),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(or,t,vf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(or,xf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++){const r=e[n];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++){const a=s[r];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),m=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),m.length>0&&(n.animations=m),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}$e.DEFAULT_UP=new C(0,1,0);$e.DEFAULT_MATRIX_AUTO_UPDATE=!0;$e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Yn=new C,_i=new C,Ma=new C,Mi=new C,ws=new C,Es=new C,Ml=new C,ya=new C,ba=new C,Sa=new C;let qr=!1;class jn{constructor(t=new C,e=new C,n=new C){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Yn.subVectors(t,e),s.cross(Yn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Yn.subVectors(s,e),_i.subVectors(n,e),Ma.subVectors(t,e);const o=Yn.dot(Yn),a=Yn.dot(_i),l=Yn.dot(Ma),c=_i.dot(_i),h=_i.dot(Ma),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;const f=1/u,m=(c*l-a*h)*f,g=(o*h-a*l)*f;return r.set(1-m-g,g,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Mi)===null?!1:Mi.x>=0&&Mi.y>=0&&Mi.x+Mi.y<=1}static getUV(t,e,n,s,r,o,a,l){return qr===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),qr=!0),this.getInterpolation(t,e,n,s,r,o,a,l)}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Mi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Mi.x),l.addScaledVector(o,Mi.y),l.addScaledVector(a,Mi.z),l)}static isFrontFacing(t,e,n,s){return Yn.subVectors(n,e),_i.subVectors(t,e),Yn.cross(_i).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Yn.subVectors(this.c,this.b),_i.subVectors(this.a,this.b),Yn.cross(_i).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return jn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return jn.getBarycoord(t,this.a,this.b,this.c,e)}getUV(t,e,n,s,r){return qr===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),qr=!0),jn.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}getInterpolation(t,e,n,s,r){return jn.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return jn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return jn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let o,a;ws.subVectors(s,n),Es.subVectors(r,n),ya.subVectors(t,n);const l=ws.dot(ya),c=Es.dot(ya);if(l<=0&&c<=0)return e.copy(n);ba.subVectors(t,s);const h=ws.dot(ba),u=Es.dot(ba);if(h>=0&&u<=h)return e.copy(s);const f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(ws,o);Sa.subVectors(t,r);const m=ws.dot(Sa),g=Es.dot(Sa);if(g>=0&&m<=g)return e.copy(r);const v=m*c-l*g;if(v<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(Es,a);const p=h*g-m*u;if(p<=0&&u-h>=0&&m-g>=0)return Ml.subVectors(r,s),a=(u-h)/(u-h+(m-g)),e.copy(s).addScaledVector(Ml,a);const d=1/(p+v+f);return o=v*d,a=f*d,e.copy(n).addScaledVector(ws,o).addScaledVector(Es,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const jh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Fi={h:0,s:0,l:0},Xr={h:0,s:0,l:0};function wa(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class qt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ie){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ye.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=ye.workingColorSpace){return this.r=t,this.g=e,this.b=n,ye.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=ye.workingColorSpace){if(t=of(t,1),e=rn(e,0,1),n=rn(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=wa(o,r,t+1/3),this.g=wa(o,r,t),this.b=wa(o,r,t-1/3)}return ye.toWorkingColorSpace(this,s),this}setStyle(t,e=Ie){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ie){const n=jh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Hs(t.r),this.g=Hs(t.g),this.b=Hs(t.b),this}copyLinearToSRGB(t){return this.r=fa(t.r),this.g=fa(t.g),this.b=fa(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ie){return ye.fromWorkingColorSpace(un.copy(this),t),Math.round(rn(un.r*255,0,255))*65536+Math.round(rn(un.g*255,0,255))*256+Math.round(rn(un.b*255,0,255))}getHexString(t=Ie){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ye.workingColorSpace){ye.fromWorkingColorSpace(un.copy(this),e);const n=un.r,s=un.g,r=un.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ye.workingColorSpace){return ye.fromWorkingColorSpace(un.copy(this),e),t.r=un.r,t.g=un.g,t.b=un.b,t}getStyle(t=Ie){ye.fromWorkingColorSpace(un.copy(this),t);const e=un.r,n=un.g,s=un.b;return t!==Ie?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Fi),this.setHSL(Fi.h+t,Fi.s+e,Fi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Fi),t.getHSL(Xr);const n=ha(Fi.h,Xr.h,e),s=ha(Fi.s,Xr.s,e),r=ha(Fi.l,Xr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const un=new qt;qt.NAMES=jh;let yf=0;class ms extends Zs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:yf++}),this.uuid=ps(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qt(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==0&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==204&&(n.blendSrc=this.blendSrc),this.blendDst!==205&&(n.blendDst=this.blendDst),this.blendEquation!==100&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==7680&&(n.stencilFail=this.stencilFail),this.stencilZFail!==7680&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==7680&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class Xs extends ms{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const ke=new C,Yr=new _t;class oe{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=35044,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=1015,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Yr.fromBufferAttribute(this,e),Yr.applyMatrix3(t),this.setXY(e,Yr.x,Yr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.applyMatrix3(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.applyMatrix4(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.applyNormalMatrix(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.transformDirection(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=ir(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Sn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ir(e,this.array)),e}setX(t,e){return this.normalized&&(e=Sn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ir(e,this.array)),e}setY(t,e){return this.normalized&&(e=Sn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ir(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Sn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ir(e,this.array)),e}setW(t,e){return this.normalized&&(e=Sn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Sn(e,this.array),n=Sn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Sn(e,this.array),n=Sn(n,this.array),s=Sn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Sn(e,this.array),n=Sn(n,this.array),s=Sn(s,this.array),r=Sn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==35044&&(t.usage=this.usage),t}}class Zh extends oe{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Kh extends oe{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Zt extends oe{constructor(t,e,n){super(new Float32Array(t),e,n)}}let bf=0;const Gn=new Ot,Ea=new $e,Ts=new C,Fn=new Wi,ar=new Wi,Je=new C;class Te extends Zs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:bf++}),this.uuid=ps(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(qh(t)?Kh:Zh)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new se().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Gn.makeRotationFromQuaternion(t),this.applyMatrix4(Gn),this}rotateX(t){return Gn.makeRotationX(t),this.applyMatrix4(Gn),this}rotateY(t){return Gn.makeRotationY(t),this.applyMatrix4(Gn),this}rotateZ(t){return Gn.makeRotationZ(t),this.applyMatrix4(Gn),this}translate(t,e,n){return Gn.makeTranslation(t,e,n),this.applyMatrix4(Gn),this}scale(t,e,n){return Gn.makeScale(t,e,n),this.applyMatrix4(Gn),this}lookAt(t){return Ea.lookAt(t),Ea.updateMatrix(),this.applyMatrix4(Ea.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ts).negate(),this.translate(Ts.x,Ts.y,Ts.z),this}setFromPoints(t){const e=[];for(let n=0,s=t.length;n<s;n++){const r=t[n];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new Zt(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Wi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];Fn.setFromBufferAttribute(r),this.morphTargetsRelative?(Je.addVectors(this.boundingBox.min,Fn.min),this.boundingBox.expandByPoint(Je),Je.addVectors(this.boundingBox.max,Fn.max),this.boundingBox.expandByPoint(Je)):(this.boundingBox.expandByPoint(Fn.min),this.boundingBox.expandByPoint(Fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ri);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new C,1/0);return}if(t){const n=this.boundingSphere.center;if(Fn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];ar.setFromBufferAttribute(a),this.morphTargetsRelative?(Je.addVectors(Fn.min,ar.min),Fn.expandByPoint(Je),Je.addVectors(Fn.max,ar.max),Fn.expandByPoint(Je)):(Fn.expandByPoint(ar.min),Fn.expandByPoint(ar.max))}Fn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Je.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Je));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Je.fromBufferAttribute(a,c),l&&(Ts.fromBufferAttribute(t,c),Je.add(Ts)),s=Math.max(s,n.distanceToSquared(Je))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.array,s=e.position.array,r=e.normal.array,o=e.uv.array,a=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new oe(new Float32Array(4*a),4));const l=this.getAttribute("tangent").array,c=[],h=[];for(let E=0;E<a;E++)c[E]=new C,h[E]=new C;const u=new C,f=new C,m=new C,g=new _t,v=new _t,p=new _t,d=new C,_=new C;function x(E,P,B){u.fromArray(s,E*3),f.fromArray(s,P*3),m.fromArray(s,B*3),g.fromArray(o,E*2),v.fromArray(o,P*2),p.fromArray(o,B*2),f.sub(u),m.sub(u),v.sub(g),p.sub(g);const Y=1/(v.x*p.y-p.x*v.y);isFinite(Y)&&(d.copy(f).multiplyScalar(p.y).addScaledVector(m,-v.y).multiplyScalar(Y),_.copy(m).multiplyScalar(v.x).addScaledVector(f,-p.x).multiplyScalar(Y),c[E].add(d),c[P].add(d),c[B].add(d),h[E].add(_),h[P].add(_),h[B].add(_))}let M=this.groups;M.length===0&&(M=[{start:0,count:n.length}]);for(let E=0,P=M.length;E<P;++E){const B=M[E],Y=B.start,U=B.count;for(let D=Y,F=Y+U;D<F;D+=3)x(n[D+0],n[D+1],n[D+2])}const y=new C,S=new C,w=new C,T=new C;function b(E){w.fromArray(r,E*3),T.copy(w);const P=c[E];y.copy(P),y.sub(w.multiplyScalar(w.dot(P))).normalize(),S.crossVectors(T,P);const Y=S.dot(h[E])<0?-1:1;l[E*4]=y.x,l[E*4+1]=y.y,l[E*4+2]=y.z,l[E*4+3]=Y}for(let E=0,P=M.length;E<P;++E){const B=M[E],Y=B.start,U=B.count;for(let D=Y,F=Y+U;D<F;D+=3)b(n[D+0]),b(n[D+1]),b(n[D+2])}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new oe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,m=n.count;f<m;f++)n.setXYZ(f,0,0,0);const s=new C,r=new C,o=new C,a=new C,l=new C,c=new C,h=new C,u=new C;if(t)for(let f=0,m=t.count;f<m;f+=3){const g=t.getX(f+0),v=t.getX(f+1),p=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,p),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,p),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,m=e.count;f<m;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Je.fromBufferAttribute(t,e),Je.normalize(),t.setXYZ(e,Je.x,Je.y,Je.z)}toNonIndexed(){function t(a,l){const c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h);let m=0,g=0;for(let v=0,p=l.length;v<p;v++){a.isInterleavedBufferAttribute?m=l[v]*a.data.stride+a.offset:m=l[v]*h;for(let d=0;d<h;d++)f[g++]=c[m++]}return new oe(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Te,n=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=t(l,n);e.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){const f=c[h],m=t(f,n);l.push(m)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){const m=c[u];h.push(m.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],u=r[c];for(let f=0,m=u.length;f<m;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,h=o.length;c<h;c++){const u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const yl=new Ot,ji=new Fc,$r=new Ri,bl=new C,As=new C,Rs=new C,Cs=new C,Ta=new C,jr=new C,Zr=new _t,Kr=new _t,Jr=new _t,Sl=new C,wl=new C,El=new C,Qr=new C,to=new C;class ce extends $e{constructor(t=new Te,e=new Xs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){jr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=a[l],u=r[l];h!==0&&(Ta.fromBufferAttribute(u,t),o?jr.addScaledVector(Ta,h):jr.addScaledVector(Ta.sub(e),h))}e.add(jr)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),$r.copy(n.boundingSphere),$r.applyMatrix4(r),ji.copy(t.ray).recast(t.near),!($r.containsPoint(ji.origin)===!1&&(ji.intersectSphere($r,bl)===null||ji.origin.distanceToSquared(bl)>(t.far-t.near)**2))&&(yl.copy(r).invert(),ji.copy(t.ray).applyMatrix4(yl),!(n.boundingBox!==null&&ji.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ji)))}_computeIntersections(t,e,n){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=f.length;g<v;g++){const p=f[g],d=o[p.materialIndex],_=Math.max(p.start,m.start),x=Math.min(a.count,Math.min(p.start+p.count,m.start+m.count));for(let M=_,y=x;M<y;M+=3){const S=a.getX(M),w=a.getX(M+1),T=a.getX(M+2);s=eo(this,d,t,n,c,h,u,S,w,T),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const g=Math.max(0,m.start),v=Math.min(a.count,m.start+m.count);for(let p=g,d=v;p<d;p+=3){const _=a.getX(p),x=a.getX(p+1),M=a.getX(p+2);s=eo(this,o,t,n,c,h,u,_,x,M),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,v=f.length;g<v;g++){const p=f[g],d=o[p.materialIndex],_=Math.max(p.start,m.start),x=Math.min(l.count,Math.min(p.start+p.count,m.start+m.count));for(let M=_,y=x;M<y;M+=3){const S=M,w=M+1,T=M+2;s=eo(this,d,t,n,c,h,u,S,w,T),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const g=Math.max(0,m.start),v=Math.min(l.count,m.start+m.count);for(let p=g,d=v;p<d;p+=3){const _=p,x=p+1,M=p+2;s=eo(this,o,t,n,c,h,u,_,x,M),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}}function Sf(i,t,e,n,s,r,o,a){let l;if(t.side===1?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===0,a),l===null)return null;to.copy(a),to.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(to);return c<e.near||c>e.far?null:{distance:c,point:to.clone(),object:i}}function eo(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,As),i.getVertexPosition(l,Rs),i.getVertexPosition(c,Cs);const h=Sf(i,t,e,n,As,Rs,Cs,Qr);if(h){s&&(Zr.fromBufferAttribute(s,a),Kr.fromBufferAttribute(s,l),Jr.fromBufferAttribute(s,c),h.uv=jn.getInterpolation(Qr,As,Rs,Cs,Zr,Kr,Jr,new _t)),r&&(Zr.fromBufferAttribute(r,a),Kr.fromBufferAttribute(r,l),Jr.fromBufferAttribute(r,c),h.uv1=jn.getInterpolation(Qr,As,Rs,Cs,Zr,Kr,Jr,new _t),h.uv2=h.uv1),o&&(Sl.fromBufferAttribute(o,a),wl.fromBufferAttribute(o,l),El.fromBufferAttribute(o,c),h.normal=jn.getInterpolation(Qr,As,Rs,Cs,Sl,wl,El,new C),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const u={a,b:l,c,normal:new C,materialIndex:0};jn.getNormal(As,Rs,Cs,u.normal),h.face=u}return h}class Wn extends Te{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],h=[],u=[];let f=0,m=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Zt(c,3)),this.setAttribute("normal",new Zt(h,3)),this.setAttribute("uv",new Zt(u,2));function g(v,p,d,_,x,M,y,S,w,T,b){const E=M/w,P=y/T,B=M/2,Y=y/2,U=S/2,D=w+1,F=T+1;let I=0,H=0;const N=new C;for(let $=0;$<F;$++){const k=$*P-Y;for(let j=0;j<D;j++){const q=j*E-B;N[v]=q*_,N[p]=k*x,N[d]=U,c.push(N.x,N.y,N.z),N[v]=0,N[p]=0,N[d]=S>0?1:-1,h.push(N.x,N.y,N.z),u.push(j/w),u.push(1-$/T),I+=1}}for(let $=0;$<T;$++)for(let k=0;k<w;k++){const j=f+k+D*$,q=f+k+D*($+1),W=f+(k+1)+D*($+1),nt=f+(k+1)+D*$;l.push(j,q,nt),l.push(q,W,nt),H+=6}a.addGroup(m,H,b),m+=H,f+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Wn(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Ys(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function mn(i){const t={};for(let e=0;e<i.length;e++){const n=Ys(i[e]);for(const s in n)t[s]=n[s]}return t}function wf(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Jh(i){return i.getRenderTarget()===null?i.outputColorSpace:ye.workingColorSpace}const Ef={clone:Ys,merge:mn};var Tf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Af=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Mn extends ms{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Tf,this.fragmentShader=Af,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ys(t.uniforms),this.uniformsGroups=wf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Qh extends $e{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ot,this.projectionMatrix=new Ot,this.projectionMatrixInverse=new Ot,this.coordinateSystem=2e3}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}class Tn extends Qh{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=cc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(la*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return cc*2*Math.atan(Math.tan(la*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(la*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Ls=-90,Ps=1;class Rf extends $e{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Tn(Ls,Ps,t,e);s.layers=this.layers,this.add(s);const r=new Tn(Ls,Ps,t,e);r.layers=this.layers,this.add(r);const o=new Tn(Ls,Ps,t,e);o.layers=this.layers,this.add(o);const a=new Tn(Ls,Ps,t,e);a.layers=this.layers,this.add(a);const l=new Tn(Ls,Ps,t,e);l.layers=this.layers,this.add(l);const c=new Tn(Ls,Ps,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(const c of e)this.remove(c);if(t===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,f,m),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class tu extends dn{constructor(t,e,n,s,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:301,super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Cf extends Qn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];e.encoding!==void 0&&(vr("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),e.colorSpace=e.encoding===3001?Ie:Nn),this.texture=new tu(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:1006}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Wn(5,5,5),r=new Mn({name:"CubemapFromEquirect",uniforms:Ys(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});r.uniforms.tEquirect.value=e;const o=new ce(s,r),a=e.minFilter;return e.minFilter===1008&&(e.minFilter=1006),new Rf(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}}const Aa=new C,Lf=new C,Pf=new se;class ts{constructor(t=new C(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Aa.subVectors(n,e).cross(Lf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Aa),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Pf.getNormalMatrix(t),s=this.coplanarPoint(Aa).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Zi=new Ri,no=new C;class $o{constructor(t=new ts,e=new ts,n=new ts,s=new ts,r=new ts,o=new ts){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=2e3){const n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],u=s[6],f=s[7],m=s[8],g=s[9],v=s[10],p=s[11],d=s[12],_=s[13],x=s[14],M=s[15];if(n[0].setComponents(l-r,f-c,p-m,M-d).normalize(),n[1].setComponents(l+r,f+c,p+m,M+d).normalize(),n[2].setComponents(l+o,f+h,p+g,M+_).normalize(),n[3].setComponents(l-o,f-h,p-g,M-_).normalize(),n[4].setComponents(l-a,f-u,p-v,M-x).normalize(),e===2e3)n[5].setComponents(l+a,f+u,p+v,M+x).normalize();else if(e===2001)n[5].setComponents(a,u,v,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Zi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Zi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Zi)}intersectsSprite(t){return Zi.center.set(0,0,0),Zi.radius=.7071067811865476,Zi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Zi)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(no.x=s.normal.x>0?t.max.x:t.min.x,no.y=s.normal.y>0?t.max.y:t.min.y,no.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(no)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function eu(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Df(i,t){const e=t.isWebGL2,n=new WeakMap;function s(c,h){const u=c.array,f=c.usage,m=u.byteLength,g=i.createBuffer();i.bindBuffer(h,g),i.bufferData(h,u,f),c.onUploadCallback();let v;if(u instanceof Float32Array)v=i.FLOAT;else if(u instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(e)v=i.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else v=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)v=i.SHORT;else if(u instanceof Uint32Array)v=i.UNSIGNED_INT;else if(u instanceof Int32Array)v=i.INT;else if(u instanceof Int8Array)v=i.BYTE;else if(u instanceof Uint8Array)v=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)v=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:g,type:v,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version,size:m}}function r(c,h,u){const f=h.array,m=h._updateRange,g=h.updateRanges;if(i.bindBuffer(u,c),m.count===-1&&g.length===0&&i.bufferSubData(u,0,f),g.length!==0){for(let v=0,p=g.length;v<p;v++){const d=g[v];e?i.bufferSubData(u,d.start*f.BYTES_PER_ELEMENT,f,d.start,d.count):i.bufferSubData(u,d.start*f.BYTES_PER_ELEMENT,f.subarray(d.start,d.start+d.count))}h.clearUpdateRanges()}m.count!==-1&&(e?i.bufferSubData(u,m.offset*f.BYTES_PER_ELEMENT,f,m.offset,m.count):i.bufferSubData(u,m.offset*f.BYTES_PER_ELEMENT,f.subarray(m.offset,m.offset+m.count)),m.count=-1),h.onUploadCallback()}function o(c){return c.isInterleavedBufferAttribute&&(c=c.data),n.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);const h=n.get(c);h&&(i.deleteBuffer(h.buffer),n.delete(c))}function l(c,h){if(c.isGLBufferAttribute){const f=n.get(c);(!f||f.version<c.version)&&n.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);const u=n.get(c);if(u===void 0)n.set(c,s(c,h));else if(u.version<c.version){if(u.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(u.buffer,c,h),u.version=c.version}}return{get:o,remove:a,update:l}}class fi extends Te{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=t/a,f=e/l,m=[],g=[],v=[],p=[];for(let d=0;d<h;d++){const _=d*f-o;for(let x=0;x<c;x++){const M=x*u-r;g.push(M,-_,0),v.push(0,0,1),p.push(x/a),p.push(1-d/l)}}for(let d=0;d<l;d++)for(let _=0;_<a;_++){const x=_+c*d,M=_+c*(d+1),y=_+1+c*(d+1),S=_+1+c*d;m.push(x,M,S),m.push(M,y,S)}this.setIndex(m),this.setAttribute("position",new Zt(g,3)),this.setAttribute("normal",new Zt(v,3)),this.setAttribute("uv",new Zt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new fi(t.width,t.height,t.widthSegments,t.heightSegments)}}var Ff=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Uf=`#ifdef USE_ALPHAHASH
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
#endif`,zf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,If=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Nf=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,Of=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Bf=`#ifdef USE_AOMAP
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
#endif`,kf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Gf=`#ifdef USE_BATCHING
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
#endif`,Hf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,Vf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Wf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,qf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Xf=`#ifdef USE_IRIDESCENCE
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
#endif`,Yf=`#ifdef USE_BUMPMAP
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
#endif`,$f=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,jf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Zf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Kf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Jf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Qf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,td=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,ed=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,nd=`#define PI 3.141592653589793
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
} // validated`,id=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,sd=`vec3 transformedNormal = objectNormal;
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
#endif`,rd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,od=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ad=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,cd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ld="gl_FragColor = linearToOutputTexel( gl_FragColor );",hd=`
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
}`,ud=`#ifdef USE_ENVMAP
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
#endif`,fd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,dd=`#ifdef USE_ENVMAP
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
#endif`,pd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,md=`#ifdef USE_ENVMAP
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
#endif`,gd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,vd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,xd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,_d=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Md=`#ifdef USE_GRADIENTMAP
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
}`,yd=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,bd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Sd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,wd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ed=`uniform bool receiveShadow;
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
#endif`,Td=`#ifdef USE_ENVMAP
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
#endif`,Ad=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Rd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Cd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ld=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Pd=`PhysicalMaterial material;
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
#endif`,Dd=`struct PhysicalMaterial {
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
}`,Fd=`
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
#endif`,Ud=`#if defined( RE_IndirectDiffuse )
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
#endif`,zd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Id=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Nd=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Od=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,Bd=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,kd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Gd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Hd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Vd=`#if defined( USE_POINTS_UV )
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
#endif`,Wd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,qd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Xd=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Yd=`#ifdef USE_MORPHNORMALS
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
#endif`,$d=`#ifdef USE_MORPHTARGETS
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
#endif`,jd=`#ifdef USE_MORPHTARGETS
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
#endif`,Zd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Kd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Jd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,t0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,e0=`#ifdef USE_NORMALMAP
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
#endif`,n0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,i0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,s0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,r0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,o0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,a0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,c0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,l0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,h0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,u0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,f0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,d0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,p0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,m0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,g0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,v0=`float getShadowMask() {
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
}`,x0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,_0=`#ifdef USE_SKINNING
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
#endif`,M0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,y0=`#ifdef USE_SKINNING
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
#endif`,b0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,S0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,w0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,E0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,T0=`#ifdef USE_TRANSMISSION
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
#endif`,A0=`#ifdef USE_TRANSMISSION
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
#endif`,R0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,C0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,L0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,P0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const D0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,F0=`uniform sampler2D t2D;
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
}`,U0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,z0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,I0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,N0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,O0=`#include <common>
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
}`,B0=`#if DEPTH_PACKING == 3200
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
}`,k0=`#define DISTANCE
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
}`,G0=`#define DISTANCE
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
}`,H0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,V0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,W0=`uniform float scale;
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
}`,q0=`uniform vec3 diffuse;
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
}`,X0=`#include <common>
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
}`,Y0=`uniform vec3 diffuse;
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
}`,$0=`#define LAMBERT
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
}`,j0=`#define LAMBERT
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
}`,Z0=`#define MATCAP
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
}`,K0=`#define MATCAP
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
}`,J0=`#define NORMAL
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
}`,Q0=`#define NORMAL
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
}`,tp=`#define PHONG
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
}`,ep=`#define PHONG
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
}`,np=`#define STANDARD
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
}`,ip=`#define STANDARD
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
}`,sp=`#define TOON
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
}`,rp=`#define TOON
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
}`,op=`uniform float size;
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
}`,ap=`uniform vec3 diffuse;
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
}`,cp=`#include <common>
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
}`,lp=`uniform vec3 color;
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
}`,hp=`uniform float rotation;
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
}`,up=`uniform vec3 diffuse;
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
}`,Yt={alphahash_fragment:Ff,alphahash_pars_fragment:Uf,alphamap_fragment:zf,alphamap_pars_fragment:If,alphatest_fragment:Nf,alphatest_pars_fragment:Of,aomap_fragment:Bf,aomap_pars_fragment:kf,batching_pars_vertex:Gf,batching_vertex:Hf,begin_vertex:Vf,beginnormal_vertex:Wf,bsdfs:qf,iridescence_fragment:Xf,bumpmap_pars_fragment:Yf,clipping_planes_fragment:$f,clipping_planes_pars_fragment:jf,clipping_planes_pars_vertex:Zf,clipping_planes_vertex:Kf,color_fragment:Jf,color_pars_fragment:Qf,color_pars_vertex:td,color_vertex:ed,common:nd,cube_uv_reflection_fragment:id,defaultnormal_vertex:sd,displacementmap_pars_vertex:rd,displacementmap_vertex:od,emissivemap_fragment:ad,emissivemap_pars_fragment:cd,colorspace_fragment:ld,colorspace_pars_fragment:hd,envmap_fragment:ud,envmap_common_pars_fragment:fd,envmap_pars_fragment:dd,envmap_pars_vertex:pd,envmap_physical_pars_fragment:Td,envmap_vertex:md,fog_vertex:gd,fog_pars_vertex:vd,fog_fragment:xd,fog_pars_fragment:_d,gradientmap_pars_fragment:Md,lightmap_fragment:yd,lightmap_pars_fragment:bd,lights_lambert_fragment:Sd,lights_lambert_pars_fragment:wd,lights_pars_begin:Ed,lights_toon_fragment:Ad,lights_toon_pars_fragment:Rd,lights_phong_fragment:Cd,lights_phong_pars_fragment:Ld,lights_physical_fragment:Pd,lights_physical_pars_fragment:Dd,lights_fragment_begin:Fd,lights_fragment_maps:Ud,lights_fragment_end:zd,logdepthbuf_fragment:Id,logdepthbuf_pars_fragment:Nd,logdepthbuf_pars_vertex:Od,logdepthbuf_vertex:Bd,map_fragment:kd,map_pars_fragment:Gd,map_particle_fragment:Hd,map_particle_pars_fragment:Vd,metalnessmap_fragment:Wd,metalnessmap_pars_fragment:qd,morphcolor_vertex:Xd,morphnormal_vertex:Yd,morphtarget_pars_vertex:$d,morphtarget_vertex:jd,normal_fragment_begin:Zd,normal_fragment_maps:Kd,normal_pars_fragment:Jd,normal_pars_vertex:Qd,normal_vertex:t0,normalmap_pars_fragment:e0,clearcoat_normal_fragment_begin:n0,clearcoat_normal_fragment_maps:i0,clearcoat_pars_fragment:s0,iridescence_pars_fragment:r0,opaque_fragment:o0,packing:a0,premultiplied_alpha_fragment:c0,project_vertex:l0,dithering_fragment:h0,dithering_pars_fragment:u0,roughnessmap_fragment:f0,roughnessmap_pars_fragment:d0,shadowmap_pars_fragment:p0,shadowmap_pars_vertex:m0,shadowmap_vertex:g0,shadowmask_pars_fragment:v0,skinbase_vertex:x0,skinning_pars_vertex:_0,skinning_vertex:M0,skinnormal_vertex:y0,specularmap_fragment:b0,specularmap_pars_fragment:S0,tonemapping_fragment:w0,tonemapping_pars_fragment:E0,transmission_fragment:T0,transmission_pars_fragment:A0,uv_pars_fragment:R0,uv_pars_vertex:C0,uv_vertex:L0,worldpos_vertex:P0,background_vert:D0,background_frag:F0,backgroundCube_vert:U0,backgroundCube_frag:z0,cube_vert:I0,cube_frag:N0,depth_vert:O0,depth_frag:B0,distanceRGBA_vert:k0,distanceRGBA_frag:G0,equirect_vert:H0,equirect_frag:V0,linedashed_vert:W0,linedashed_frag:q0,meshbasic_vert:X0,meshbasic_frag:Y0,meshlambert_vert:$0,meshlambert_frag:j0,meshmatcap_vert:Z0,meshmatcap_frag:K0,meshnormal_vert:J0,meshnormal_frag:Q0,meshphong_vert:tp,meshphong_frag:ep,meshphysical_vert:np,meshphysical_frag:ip,meshtoon_vert:sp,meshtoon_frag:rp,points_vert:op,points_frag:ap,shadow_vert:cp,shadow_frag:lp,sprite_vert:hp,sprite_frag:up},Et={common:{diffuse:{value:new qt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new se},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new se}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new se}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new se}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new se},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new se},normalScale:{value:new _t(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new se},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new se}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new se}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new se}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new qt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0},uvTransform:{value:new se}},sprite:{diffuse:{value:new qt(16777215)},opacity:{value:1},center:{value:new _t(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new se},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0}}},ri={basic:{uniforms:mn([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.fog]),vertexShader:Yt.meshbasic_vert,fragmentShader:Yt.meshbasic_frag},lambert:{uniforms:mn([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new qt(0)}}]),vertexShader:Yt.meshlambert_vert,fragmentShader:Yt.meshlambert_frag},phong:{uniforms:mn([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new qt(0)},specular:{value:new qt(1118481)},shininess:{value:30}}]),vertexShader:Yt.meshphong_vert,fragmentShader:Yt.meshphong_frag},standard:{uniforms:mn([Et.common,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.roughnessmap,Et.metalnessmap,Et.fog,Et.lights,{emissive:{value:new qt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag},toon:{uniforms:mn([Et.common,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.gradientmap,Et.fog,Et.lights,{emissive:{value:new qt(0)}}]),vertexShader:Yt.meshtoon_vert,fragmentShader:Yt.meshtoon_frag},matcap:{uniforms:mn([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,{matcap:{value:null}}]),vertexShader:Yt.meshmatcap_vert,fragmentShader:Yt.meshmatcap_frag},points:{uniforms:mn([Et.points,Et.fog]),vertexShader:Yt.points_vert,fragmentShader:Yt.points_frag},dashed:{uniforms:mn([Et.common,Et.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Yt.linedashed_vert,fragmentShader:Yt.linedashed_frag},depth:{uniforms:mn([Et.common,Et.displacementmap]),vertexShader:Yt.depth_vert,fragmentShader:Yt.depth_frag},normal:{uniforms:mn([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,{opacity:{value:1}}]),vertexShader:Yt.meshnormal_vert,fragmentShader:Yt.meshnormal_frag},sprite:{uniforms:mn([Et.sprite,Et.fog]),vertexShader:Yt.sprite_vert,fragmentShader:Yt.sprite_frag},background:{uniforms:{uvTransform:{value:new se},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Yt.background_vert,fragmentShader:Yt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Yt.backgroundCube_vert,fragmentShader:Yt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Yt.cube_vert,fragmentShader:Yt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Yt.equirect_vert,fragmentShader:Yt.equirect_frag},distanceRGBA:{uniforms:mn([Et.common,Et.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Yt.distanceRGBA_vert,fragmentShader:Yt.distanceRGBA_frag},shadow:{uniforms:mn([Et.lights,Et.fog,{color:{value:new qt(0)},opacity:{value:1}}]),vertexShader:Yt.shadow_vert,fragmentShader:Yt.shadow_frag}};ri.physical={uniforms:mn([ri.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new se},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new se},clearcoatNormalScale:{value:new _t(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new se},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new se},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new se},sheen:{value:0},sheenColor:{value:new qt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new se},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new se},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new se},transmissionSamplerSize:{value:new _t},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new se},attenuationDistance:{value:0},attenuationColor:{value:new qt(0)},specularColor:{value:new qt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new se},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new se},anisotropyVector:{value:new _t},anisotropyMap:{value:null},anisotropyMapTransform:{value:new se}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag};const io={r:0,b:0,g:0};function fp(i,t,e,n,s,r,o){const a=new qt(0);let l=r===!0?0:1,c,h,u=null,f=0,m=null;function g(p,d){let _=!1,x=d.isScene===!0?d.background:null;x&&x.isTexture&&(x=(d.backgroundBlurriness>0?e:t).get(x)),x===null?v(a,l):x&&x.isColor&&(v(x,1),_=!0);const M=i.xr.getEnvironmentBlendMode();M==="additive"?n.buffers.color.setClear(0,0,0,1,o):M==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||_)&&i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil),x&&(x.isCubeTexture||x.mapping===306)?(h===void 0&&(h=new ce(new Wn(1,1,1),new Mn({name:"BackgroundCubeMaterial",uniforms:Ys(ri.backgroundCube.uniforms),vertexShader:ri.backgroundCube.vertexShader,fragmentShader:ri.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(y,S,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),h.material.uniforms.envMap.value=x,h.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=d.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=d.backgroundIntensity,h.material.toneMapped=ye.getTransfer(x.colorSpace)!==Ce,(u!==x||f!==x.version||m!==i.toneMapping)&&(h.material.needsUpdate=!0,u=x,f=x.version,m=i.toneMapping),h.layers.enableAll(),p.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new ce(new fi(2,2),new Mn({name:"BackgroundMaterial",uniforms:Ys(ri.background.uniforms),vertexShader:ri.background.vertexShader,fragmentShader:ri.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=d.backgroundIntensity,c.material.toneMapped=ye.getTransfer(x.colorSpace)!==Ce,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||f!==x.version||m!==i.toneMapping)&&(c.material.needsUpdate=!0,u=x,f=x.version,m=i.toneMapping),c.layers.enableAll(),p.unshift(c,c.geometry,c.material,0,0,null))}function v(p,d){p.getRGB(io,Jh(i)),n.buffers.color.setClear(io.r,io.g,io.b,d,o)}return{getClearColor:function(){return a},setClearColor:function(p,d=1){a.set(p),l=d,v(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(p){l=p,v(a,l)},render:g}}function dp(i,t,e,n){const s=i.getParameter(i.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:t.get("OES_vertex_array_object"),o=n.isWebGL2||r!==null,a={},l=p(null);let c=l,h=!1;function u(U,D,F,I,H){let N=!1;if(o){const $=v(I,F,D);c!==$&&(c=$,m(c.object)),N=d(U,I,F,H),N&&_(U,I,F,H)}else{const $=D.wireframe===!0;(c.geometry!==I.id||c.program!==F.id||c.wireframe!==$)&&(c.geometry=I.id,c.program=F.id,c.wireframe=$,N=!0)}H!==null&&e.update(H,i.ELEMENT_ARRAY_BUFFER),(N||h)&&(h=!1,T(U,D,F,I),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function f(){return n.isWebGL2?i.createVertexArray():r.createVertexArrayOES()}function m(U){return n.isWebGL2?i.bindVertexArray(U):r.bindVertexArrayOES(U)}function g(U){return n.isWebGL2?i.deleteVertexArray(U):r.deleteVertexArrayOES(U)}function v(U,D,F){const I=F.wireframe===!0;let H=a[U.id];H===void 0&&(H={},a[U.id]=H);let N=H[D.id];N===void 0&&(N={},H[D.id]=N);let $=N[I];return $===void 0&&($=p(f()),N[I]=$),$}function p(U){const D=[],F=[],I=[];for(let H=0;H<s;H++)D[H]=0,F[H]=0,I[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:F,attributeDivisors:I,object:U,attributes:{},index:null}}function d(U,D,F,I){const H=c.attributes,N=D.attributes;let $=0;const k=F.getAttributes();for(const j in k)if(k[j].location>=0){const W=H[j];let nt=N[j];if(nt===void 0&&(j==="instanceMatrix"&&U.instanceMatrix&&(nt=U.instanceMatrix),j==="instanceColor"&&U.instanceColor&&(nt=U.instanceColor)),W===void 0||W.attribute!==nt||nt&&W.data!==nt.data)return!0;$++}return c.attributesNum!==$||c.index!==I}function _(U,D,F,I){const H={},N=D.attributes;let $=0;const k=F.getAttributes();for(const j in k)if(k[j].location>=0){let W=N[j];W===void 0&&(j==="instanceMatrix"&&U.instanceMatrix&&(W=U.instanceMatrix),j==="instanceColor"&&U.instanceColor&&(W=U.instanceColor));const nt={};nt.attribute=W,W&&W.data&&(nt.data=W.data),H[j]=nt,$++}c.attributes=H,c.attributesNum=$,c.index=I}function x(){const U=c.newAttributes;for(let D=0,F=U.length;D<F;D++)U[D]=0}function M(U){y(U,0)}function y(U,D){const F=c.newAttributes,I=c.enabledAttributes,H=c.attributeDivisors;F[U]=1,I[U]===0&&(i.enableVertexAttribArray(U),I[U]=1),H[U]!==D&&((n.isWebGL2?i:t.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](U,D),H[U]=D)}function S(){const U=c.newAttributes,D=c.enabledAttributes;for(let F=0,I=D.length;F<I;F++)D[F]!==U[F]&&(i.disableVertexAttribArray(F),D[F]=0)}function w(U,D,F,I,H,N,$){$===!0?i.vertexAttribIPointer(U,D,F,H,N):i.vertexAttribPointer(U,D,F,I,H,N)}function T(U,D,F,I){if(n.isWebGL2===!1&&(U.isInstancedMesh||I.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;x();const H=I.attributes,N=F.getAttributes(),$=D.defaultAttributeValues;for(const k in N){const j=N[k];if(j.location>=0){let q=H[k];if(q===void 0&&(k==="instanceMatrix"&&U.instanceMatrix&&(q=U.instanceMatrix),k==="instanceColor"&&U.instanceColor&&(q=U.instanceColor)),q!==void 0){const W=q.normalized,nt=q.itemSize,pt=e.get(q);if(pt===void 0)continue;const st=pt.buffer,St=pt.type,Lt=pt.bytesPerElement,Mt=n.isWebGL2===!0&&(St===i.INT||St===i.UNSIGNED_INT||q.gpuType===1013);if(q.isInterleavedBufferAttribute){const Pt=q.data,z=Pt.stride,mt=q.offset;if(Pt.isInstancedInterleavedBuffer){for(let tt=0;tt<j.locationSize;tt++)y(j.location+tt,Pt.meshPerAttribute);U.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=Pt.meshPerAttribute*Pt.count)}else for(let tt=0;tt<j.locationSize;tt++)M(j.location+tt);i.bindBuffer(i.ARRAY_BUFFER,st);for(let tt=0;tt<j.locationSize;tt++)w(j.location+tt,nt/j.locationSize,St,W,z*Lt,(mt+nt/j.locationSize*tt)*Lt,Mt)}else{if(q.isInstancedBufferAttribute){for(let Pt=0;Pt<j.locationSize;Pt++)y(j.location+Pt,q.meshPerAttribute);U.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let Pt=0;Pt<j.locationSize;Pt++)M(j.location+Pt);i.bindBuffer(i.ARRAY_BUFFER,st);for(let Pt=0;Pt<j.locationSize;Pt++)w(j.location+Pt,nt/j.locationSize,St,W,nt*Lt,nt/j.locationSize*Pt*Lt,Mt)}}else if($!==void 0){const W=$[k];if(W!==void 0)switch(W.length){case 2:i.vertexAttrib2fv(j.location,W);break;case 3:i.vertexAttrib3fv(j.location,W);break;case 4:i.vertexAttrib4fv(j.location,W);break;default:i.vertexAttrib1fv(j.location,W)}}}}S()}function b(){B();for(const U in a){const D=a[U];for(const F in D){const I=D[F];for(const H in I)g(I[H].object),delete I[H];delete D[F]}delete a[U]}}function E(U){if(a[U.id]===void 0)return;const D=a[U.id];for(const F in D){const I=D[F];for(const H in I)g(I[H].object),delete I[H];delete D[F]}delete a[U.id]}function P(U){for(const D in a){const F=a[D];if(F[U.id]===void 0)continue;const I=F[U.id];for(const H in I)g(I[H].object),delete I[H];delete F[U.id]}}function B(){Y(),h=!0,c!==l&&(c=l,m(c.object))}function Y(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:u,reset:B,resetDefaultState:Y,dispose:b,releaseStatesOfGeometry:E,releaseStatesOfProgram:P,initAttributes:x,enableAttribute:M,disableUnusedAttributes:S}}function pp(i,t,e,n){const s=n.isWebGL2;let r;function o(h){r=h}function a(h,u){i.drawArrays(r,h,u),e.update(u,r,1)}function l(h,u,f){if(f===0)return;let m,g;if(s)m=i,g="drawArraysInstanced";else if(m=t.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",m===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[g](r,h,u,f),e.update(u,r,f)}function c(h,u,f){if(f===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<f;g++)this.render(h[g],u[g]);else{m.multiDrawArraysWEBGL(r,h,0,u,0,f);let g=0;for(let v=0;v<f;v++)g+=u[v];e.update(g,r,1)}}this.setMode=o,this.render=a,this.renderInstances=l,this.renderMultiDraw=c}function mp(i,t,e){let n;function s(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){const w=t.get("EXT_texture_filter_anisotropic");n=i.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(w){if(w==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}const o=typeof WebGL2RenderingContext<"u"&&i.constructor.name==="WebGL2RenderingContext";let a=e.precision!==void 0?e.precision:"highp";const l=r(a);l!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",l,"instead."),a=l);const c=o||t.has("WEBGL_draw_buffers"),h=e.logarithmicDepthBuffer===!0,u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),f=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),v=i.getParameter(i.MAX_VERTEX_ATTRIBS),p=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),d=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),x=f>0,M=o||t.has("OES_texture_float"),y=x&&M,S=o?i.getParameter(i.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:c,getMaxAnisotropy:s,getMaxPrecision:r,precision:a,logarithmicDepthBuffer:h,maxTextures:u,maxVertexTextures:f,maxTextureSize:m,maxCubemapSize:g,maxAttributes:v,maxVertexUniforms:p,maxVaryings:d,maxFragmentUniforms:_,vertexTextures:x,floatFragmentTextures:M,floatVertexTextures:y,maxSamples:S}}function gp(i){const t=this;let e=null,n=0,s=!1,r=!1;const o=new ts,a=new se,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const m=u.length!==0||f||n!==0||s;return s=f,n=u.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,m){const g=u.clippingPlanes,v=u.clipIntersection,p=u.clipShadows,d=i.get(u);if(!s||g===null||g.length===0||r&&!p)r?h(null):c();else{const _=r?0:n,x=_*4;let M=d.clippingState||null;l.value=M,M=h(g,f,x,m);for(let y=0;y!==x;++y)M[y]=e[y];d.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,m,g){const v=u!==null?u.length:0;let p=null;if(v!==0){if(p=l.value,g!==!0||p===null){const d=m+v*4,_=f.matrixWorldInverse;a.getNormalMatrix(_),(p===null||p.length<d)&&(p=new Float32Array(d));for(let x=0,M=m;x!==v;++x,M+=4)o.copy(u[x]).applyMatrix4(_,a),o.normal.toArray(p,M),p[M+3]=o.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,p}}function vp(i){let t=new WeakMap;function e(o,a){return a===303?o.mapping=301:a===304&&(o.mapping=302),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===303||a===304)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new Cf(l.height/2);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}class Ks extends Qh{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const Os=4,Tl=[.125,.215,.35,.446,.526,.582],is=20,Ra=new Ks,Al=new qt;let Ca=null,La=0,Pa=0;const es=(1+Math.sqrt(5))/2,Ds=1/es,Rl=[new C(1,1,1),new C(-1,1,1),new C(1,1,-1),new C(-1,1,-1),new C(0,es,Ds),new C(0,es,-Ds),new C(Ds,0,es),new C(-Ds,0,es),new C(es,Ds,0),new C(-es,Ds,0)];class hc{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Ca=this._renderer.getRenderTarget(),La=this._renderer.getActiveCubeFace(),Pa=this._renderer.getActiveMipmapLevel(),this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Pl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ll(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ca,La,Pa),t.scissorTest=!1,so(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===301||t.mapping===302?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ca=this._renderer.getRenderTarget(),La=this._renderer.getActiveCubeFace(),Pa=this._renderer.getActiveMipmapLevel();const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:1006,minFilter:1006,generateMipmaps:!1,type:1016,format:1023,colorSpace:Ai,depthBuffer:!1},s=Cl(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Cl(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=xp(r)),this._blurMaterial=_p(r,t,e)}return s}_compileMaterial(t){const e=new ce(this._lodPlanes[0],t);this._renderer.compile(e,Ra)}_sceneToCubeUV(t,e,n,s){const a=new Tn(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(Al),h.toneMapping=0,h.autoClear=!1;const m=new Xs({name:"PMREM.Background",side:1,depthWrite:!1,depthTest:!1}),g=new ce(new Wn,m);let v=!1;const p=t.background;p?p.isColor&&(m.color.copy(p),t.background=null,v=!0):(m.color.copy(Al),v=!0);for(let d=0;d<6;d++){const _=d%3;_===0?(a.up.set(0,l[d],0),a.lookAt(c[d],0,0)):_===1?(a.up.set(0,0,l[d]),a.lookAt(0,c[d],0)):(a.up.set(0,l[d],0),a.lookAt(0,0,c[d]));const x=this._cubeSize;so(s,_*x,d>2?x:0,x,x),h.setRenderTarget(s),v&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=p}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===301||t.mapping===302;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Pl()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ll());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new ce(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const l=this._cubeSize;so(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Ra)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){const r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Rl[(s-1)%Rl.length];this._blur(t,s-1,s,r,o)}e.autoClear=n}_blur(t,e,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new ce(this._lodPlanes[s],c),f=c.uniforms,m=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*is-1),v=r/g,p=isFinite(r)?1+Math.floor(h*v):is;p>is&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${is}`);const d=[];let _=0;for(let w=0;w<is;++w){const T=w/v,b=Math.exp(-T*T/2);d.push(b),w===0?_+=b:w<p&&(_+=2*b)}for(let w=0;w<d.length;w++)d[w]=d[w]/_;f.envMap.value=t.texture,f.samples.value=p,f.weights.value=d,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:x}=this;f.dTheta.value=g,f.mipInt.value=x-n;const M=this._sizeLods[s],y=3*M*(s>x-Os?s-x+Os:0),S=4*(this._cubeSize-M);so(e,y,S,3*M,2*M),l.setRenderTarget(e),l.render(u,Ra)}}function xp(i){const t=[],e=[],n=[];let s=i;const r=i-Os+1+Tl.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let l=1/a;o>i-Os?l=Tl[o-i+Os-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],m=6,g=6,v=3,p=2,d=1,_=new Float32Array(v*g*m),x=new Float32Array(p*g*m),M=new Float32Array(d*g*m);for(let S=0;S<m;S++){const w=S%3*2/3-1,T=S>2?0:-1,b=[w,T,0,w+2/3,T,0,w+2/3,T+1,0,w,T,0,w+2/3,T+1,0,w,T+1,0];_.set(b,v*g*S),x.set(f,p*g*S);const E=[S,S,S,S,S,S];M.set(E,d*g*S)}const y=new Te;y.setAttribute("position",new oe(_,v)),y.setAttribute("uv",new oe(x,p)),y.setAttribute("faceIndex",new oe(M,d)),t.push(y),s>Os&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Cl(i,t,e){const n=new Qn(i,t,e);return n.texture.mapping=306,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function so(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function _p(i,t,e){const n=new Float32Array(is),s=new C(0,1,0);return new Mn({name:"SphericalGaussianBlur",defines:{n:is,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Uc(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function Ll(){return new Mn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Uc(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function Pl(){return new Mn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Uc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function Uc(){return`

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
	`}function Mp(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===303||l===304,h=l===301||l===302;if(c||h)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let u=t.get(a);return e===null&&(e=new hc(i)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),t.set(a,u),u.texture}else{if(t.has(a))return t.get(a).texture;{const u=a.image;if(c&&u&&u.height>0||h&&u&&s(u)){e===null&&(e=new hc(i));const f=c?e.fromEquirectangular(a):e.fromCubemap(a);return t.set(a,f),a.addEventListener("dispose",r),f.texture}else return null}}}return a}function s(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function yp(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(n){n.isWebGL2?(e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance")):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(n){const s=e(n);return s===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function bp(i,t,e,n){const s={},r=new WeakMap;function o(u){const f=u.target;f.index!==null&&t.remove(f.index);for(const g in f.attributes)t.remove(f.attributes[g]);for(const g in f.morphAttributes){const v=f.morphAttributes[g];for(let p=0,d=v.length;p<d;p++)t.remove(v[p])}f.removeEventListener("dispose",o),delete s[f.id];const m=r.get(f);m&&(t.remove(m),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function l(u){const f=u.attributes;for(const g in f)t.update(f[g],i.ARRAY_BUFFER);const m=u.morphAttributes;for(const g in m){const v=m[g];for(let p=0,d=v.length;p<d;p++)t.update(v[p],i.ARRAY_BUFFER)}}function c(u){const f=[],m=u.index,g=u.attributes.position;let v=0;if(m!==null){const _=m.array;v=m.version;for(let x=0,M=_.length;x<M;x+=3){const y=_[x+0],S=_[x+1],w=_[x+2];f.push(y,S,S,w,w,y)}}else if(g!==void 0){const _=g.array;v=g.version;for(let x=0,M=_.length/3-1;x<M;x+=3){const y=x+0,S=x+1,w=x+2;f.push(y,S,S,w,w,y)}}else return;const p=new(qh(f)?Kh:Zh)(f,1);p.version=v;const d=r.get(u);d&&t.remove(d),r.set(u,p)}function h(u){const f=r.get(u);if(f){const m=u.index;m!==null&&f.version<m.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function Sp(i,t,e,n){const s=n.isWebGL2;let r;function o(m){r=m}let a,l;function c(m){a=m.type,l=m.bytesPerElement}function h(m,g){i.drawElements(r,g,a,m*l),e.update(g,r,1)}function u(m,g,v){if(v===0)return;let p,d;if(s)p=i,d="drawElementsInstanced";else if(p=t.get("ANGLE_instanced_arrays"),d="drawElementsInstancedANGLE",p===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[d](r,g,a,m*l,v),e.update(g,r,v)}function f(m,g,v){if(v===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let d=0;d<v;d++)this.render(m[d]/l,g[d]);else{p.multiDrawElementsWEBGL(r,g,0,a,m,0,v);let d=0;for(let _=0;_<v;_++)d+=g[_];e.update(d,r,1)}}this.setMode=o,this.setIndex=c,this.render=h,this.renderInstances=u,this.renderMultiDraw=f}function wp(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Ep(i,t){return i[0]-t[0]}function Tp(i,t){return Math.abs(t[1])-Math.abs(i[1])}function Ap(i,t,e){const n={},s=new Float32Array(8),r=new WeakMap,o=new Ee,a=[];for(let c=0;c<8;c++)a[c]=[c,0];function l(c,h,u){const f=c.morphTargetInfluences;if(t.isWebGL2===!0){const m=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,g=m!==void 0?m.length:0;let v=r.get(h);if(v===void 0||v.count!==g){let U=function(){B.dispose(),r.delete(h),h.removeEventListener("dispose",U)};v!==void 0&&v.texture.dispose();const _=h.morphAttributes.position!==void 0,x=h.morphAttributes.normal!==void 0,M=h.morphAttributes.color!==void 0,y=h.morphAttributes.position||[],S=h.morphAttributes.normal||[],w=h.morphAttributes.color||[];let T=0;_===!0&&(T=1),x===!0&&(T=2),M===!0&&(T=3);let b=h.attributes.position.count*T,E=1;b>t.maxTextureSize&&(E=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);const P=new Float32Array(b*E*4*g),B=new Dc(P,b,E,g);B.type=1015,B.needsUpdate=!0;const Y=T*4;for(let D=0;D<g;D++){const F=y[D],I=S[D],H=w[D],N=b*E*4*D;for(let $=0;$<F.count;$++){const k=$*Y;_===!0&&(o.fromBufferAttribute(F,$),P[N+k+0]=o.x,P[N+k+1]=o.y,P[N+k+2]=o.z,P[N+k+3]=0),x===!0&&(o.fromBufferAttribute(I,$),P[N+k+4]=o.x,P[N+k+5]=o.y,P[N+k+6]=o.z,P[N+k+7]=0),M===!0&&(o.fromBufferAttribute(H,$),P[N+k+8]=o.x,P[N+k+9]=o.y,P[N+k+10]=o.z,P[N+k+11]=H.itemSize===4?o.w:1)}}v={count:g,texture:B,size:new _t(b,E)},r.set(h,v),h.addEventListener("dispose",U)}let p=0;for(let _=0;_<f.length;_++)p+=f[_];const d=h.morphTargetsRelative?1:1-p;u.getUniforms().setValue(i,"morphTargetBaseInfluence",d),u.getUniforms().setValue(i,"morphTargetInfluences",f),u.getUniforms().setValue(i,"morphTargetsTexture",v.texture,e),u.getUniforms().setValue(i,"morphTargetsTextureSize",v.size)}else{const m=f===void 0?0:f.length;let g=n[h.id];if(g===void 0||g.length!==m){g=[];for(let x=0;x<m;x++)g[x]=[x,0];n[h.id]=g}for(let x=0;x<m;x++){const M=g[x];M[0]=x,M[1]=f[x]}g.sort(Tp);for(let x=0;x<8;x++)x<m&&g[x][1]?(a[x][0]=g[x][0],a[x][1]=g[x][1]):(a[x][0]=Number.MAX_SAFE_INTEGER,a[x][1]=0);a.sort(Ep);const v=h.morphAttributes.position,p=h.morphAttributes.normal;let d=0;for(let x=0;x<8;x++){const M=a[x],y=M[0],S=M[1];y!==Number.MAX_SAFE_INTEGER&&S?(v&&h.getAttribute("morphTarget"+x)!==v[y]&&h.setAttribute("morphTarget"+x,v[y]),p&&h.getAttribute("morphNormal"+x)!==p[y]&&h.setAttribute("morphNormal"+x,p[y]),s[x]=S,d+=S):(v&&h.hasAttribute("morphTarget"+x)===!0&&h.deleteAttribute("morphTarget"+x),p&&h.hasAttribute("morphNormal"+x)===!0&&h.deleteAttribute("morphNormal"+x),s[x]=0)}const _=h.morphTargetsRelative?1:1-d;u.getUniforms().setValue(i,"morphTargetBaseInfluence",_),u.getUniforms().setValue(i,"morphTargetInfluences",s)}}return{update:l}}function Rp(i,t,e,n){let s=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function o(){s=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}class nu extends dn{constructor(t,e,n,s,r,o,a,l,c,h){if(h=h!==void 0?h:1026,h!==1026&&h!==1027)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===1026&&(n=1014),n===void 0&&h===1027&&(n=1020),super(null,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:1003,this.minFilter=l!==void 0?l:1003,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const iu=new dn,su=new nu(1,1);su.compareFunction=515;const ru=new Dc,ou=new ff,au=new tu,Dl=[],Fl=[],Ul=new Float32Array(16),zl=new Float32Array(9),Il=new Float32Array(4);function Js(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=Dl[s];if(r===void 0&&(r=new Float32Array(s),Dl[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function je(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ze(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function jo(i,t){let e=Fl[t];e===void 0&&(e=new Int32Array(t),Fl[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Cp(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Lp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(je(e,t))return;i.uniform2fv(this.addr,t),Ze(e,t)}}function Pp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(je(e,t))return;i.uniform3fv(this.addr,t),Ze(e,t)}}function Dp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(je(e,t))return;i.uniform4fv(this.addr,t),Ze(e,t)}}function Fp(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(je(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ze(e,t)}else{if(je(e,n))return;Il.set(n),i.uniformMatrix2fv(this.addr,!1,Il),Ze(e,n)}}function Up(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(je(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ze(e,t)}else{if(je(e,n))return;zl.set(n),i.uniformMatrix3fv(this.addr,!1,zl),Ze(e,n)}}function zp(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(je(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ze(e,t)}else{if(je(e,n))return;Ul.set(n),i.uniformMatrix4fv(this.addr,!1,Ul),Ze(e,n)}}function Ip(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Np(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(je(e,t))return;i.uniform2iv(this.addr,t),Ze(e,t)}}function Op(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(je(e,t))return;i.uniform3iv(this.addr,t),Ze(e,t)}}function Bp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(je(e,t))return;i.uniform4iv(this.addr,t),Ze(e,t)}}function kp(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Gp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(je(e,t))return;i.uniform2uiv(this.addr,t),Ze(e,t)}}function Hp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(je(e,t))return;i.uniform3uiv(this.addr,t),Ze(e,t)}}function Vp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(je(e,t))return;i.uniform4uiv(this.addr,t),Ze(e,t)}}function Wp(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);const r=this.type===i.SAMPLER_2D_SHADOW?su:iu;e.setTexture2D(t||r,s)}function qp(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||ou,s)}function Xp(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||au,s)}function Yp(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||ru,s)}function $p(i){switch(i){case 5126:return Cp;case 35664:return Lp;case 35665:return Pp;case 35666:return Dp;case 35674:return Fp;case 35675:return Up;case 35676:return zp;case 5124:case 35670:return Ip;case 35667:case 35671:return Np;case 35668:case 35672:return Op;case 35669:case 35673:return Bp;case 5125:return kp;case 36294:return Gp;case 36295:return Hp;case 36296:return Vp;case 35678:case 36198:case 36298:case 36306:case 35682:return Wp;case 35679:case 36299:case 36307:return qp;case 35680:case 36300:case 36308:case 36293:return Xp;case 36289:case 36303:case 36311:case 36292:return Yp}}function jp(i,t){i.uniform1fv(this.addr,t)}function Zp(i,t){const e=Js(t,this.size,2);i.uniform2fv(this.addr,e)}function Kp(i,t){const e=Js(t,this.size,3);i.uniform3fv(this.addr,e)}function Jp(i,t){const e=Js(t,this.size,4);i.uniform4fv(this.addr,e)}function Qp(i,t){const e=Js(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function tm(i,t){const e=Js(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function em(i,t){const e=Js(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function nm(i,t){i.uniform1iv(this.addr,t)}function im(i,t){i.uniform2iv(this.addr,t)}function sm(i,t){i.uniform3iv(this.addr,t)}function rm(i,t){i.uniform4iv(this.addr,t)}function om(i,t){i.uniform1uiv(this.addr,t)}function am(i,t){i.uniform2uiv(this.addr,t)}function cm(i,t){i.uniform3uiv(this.addr,t)}function lm(i,t){i.uniform4uiv(this.addr,t)}function hm(i,t,e){const n=this.cache,s=t.length,r=jo(e,s);je(n,r)||(i.uniform1iv(this.addr,r),Ze(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||iu,r[o])}function um(i,t,e){const n=this.cache,s=t.length,r=jo(e,s);je(n,r)||(i.uniform1iv(this.addr,r),Ze(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||ou,r[o])}function fm(i,t,e){const n=this.cache,s=t.length,r=jo(e,s);je(n,r)||(i.uniform1iv(this.addr,r),Ze(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||au,r[o])}function dm(i,t,e){const n=this.cache,s=t.length,r=jo(e,s);je(n,r)||(i.uniform1iv(this.addr,r),Ze(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||ru,r[o])}function pm(i){switch(i){case 5126:return jp;case 35664:return Zp;case 35665:return Kp;case 35666:return Jp;case 35674:return Qp;case 35675:return tm;case 35676:return em;case 5124:case 35670:return nm;case 35667:case 35671:return im;case 35668:case 35672:return sm;case 35669:case 35673:return rm;case 5125:return om;case 36294:return am;case 36295:return cm;case 36296:return lm;case 35678:case 36198:case 36298:case 36306:case 35682:return hm;case 35679:case 36299:case 36307:return um;case 35680:case 36300:case 36308:case 36293:return fm;case 36289:case 36303:case 36311:case 36292:return dm}}class mm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=$p(e.type)}}class gm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=pm(e.type)}}class vm{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],n)}}}const Da=/(\w+)(\])?(\[|\.)?/g;function Nl(i,t){i.seq.push(t),i.map[t.id]=t}function xm(i,t,e){const n=i.name,s=n.length;for(Da.lastIndex=0;;){const r=Da.exec(n),o=Da.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Nl(e,c===void 0?new mm(a,i,t):new gm(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new vm(a),Nl(e,u)),e=u}}}class Ro{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);xm(r,o,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&n.push(o)}return n}}function Ol(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const _m=37297;let Mm=0;function ym(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}function bm(i){const t=ye.getPrimaries(ye.workingColorSpace),e=ye.getPrimaries(i);let n;switch(t===e?n="":t===zo&&e===Uo?n="LinearDisplayP3ToLinearSRGB":t===Uo&&e===zo&&(n="LinearSRGBToLinearDisplayP3"),i){case Ai:case Yo:return[n,"LinearTransferOETF"];case Ie:case Pc:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function Bl(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+ym(i.getShaderSource(t),o)}else return s}function Sm(i,t){const e=bm(t);return`vec4 ${i}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function wm(i,t){let e;switch(t){case 1:e="Linear";break;case 2:e="Reinhard";break;case 3:e="OptimizedCineon";break;case 4:e="ACESFilmic";break;case 6:e="AgX";break;case 5:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function Em(i){return[i.extensionDerivatives||i.envMapCubeUVHeight||i.bumpMap||i.normalMapTangentSpace||i.clearcoatNormalMap||i.flatShading||i.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(i.extensionFragDepth||i.logarithmicDepthBuffer)&&i.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",i.extensionDrawBuffers&&i.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(i.extensionShaderTextureLOD||i.envMap||i.transmission)&&i.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Bs).join(`
`)}function Tm(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(Bs).join(`
`)}function Am(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Rm(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Bs(i){return i!==""}function kl(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Gl(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Cm=/^[ \t]*#include +<([\w\d./]+)>/gm;function uc(i){return i.replace(Cm,Pm)}const Lm=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function Pm(i,t){let e=Yt[t];if(e===void 0){const n=Lm.get(t);if(n!==void 0)e=Yt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return uc(e)}const Dm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Hl(i){return i.replace(Dm,Fm)}function Fm(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Vl(i){let t="precision "+i.precision+` float;
precision `+i.precision+" int;";return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Um(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===1?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===2?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===3&&(t="SHADOWMAP_TYPE_VSM"),t}function zm(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case 301:case 302:t="ENVMAP_TYPE_CUBE";break;case 306:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Im(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case 302:t="ENVMAP_MODE_REFRACTION";break}return t}function Nm(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case 0:t="ENVMAP_BLENDING_MULTIPLY";break;case 1:t="ENVMAP_BLENDING_MIX";break;case 2:t="ENVMAP_BLENDING_ADD";break}return t}function Om(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function Bm(i,t,e,n){const s=i.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=Um(e),c=zm(e),h=Im(e),u=Nm(e),f=Om(e),m=e.isWebGL2?"":Em(e),g=Tm(e),v=Am(r),p=s.createProgram();let d,_,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(Bs).join(`
`),d.length>0&&(d+=`
`),_=[m,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(Bs).join(`
`),_.length>0&&(_+=`
`)):(d=[Vl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Bs).join(`
`),_=[m,Vl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==0?"#define TONE_MAPPING":"",e.toneMapping!==0?Yt.tonemapping_pars_fragment:"",e.toneMapping!==0?wm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Yt.colorspace_pars_fragment,Sm("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Bs).join(`
`)),o=uc(o),o=kl(o,e),o=Gl(o,e),a=uc(a),a=kl(a,e),a=Gl(a,e),o=Hl(o),a=Hl(a),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,d=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+d,_=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===cl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===cl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);const M=x+d+o,y=x+_+a,S=Ol(s,s.VERTEX_SHADER,M),w=Ol(s,s.FRAGMENT_SHADER,y);s.attachShader(p,S),s.attachShader(p,w),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function T(B){if(i.debug.checkShaderErrors){const Y=s.getProgramInfoLog(p).trim(),U=s.getShaderInfoLog(S).trim(),D=s.getShaderInfoLog(w).trim();let F=!0,I=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(F=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,S,w);else{const H=Bl(s,S,"vertex"),N=Bl(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Program Info Log: `+Y+`
`+H+`
`+N)}else Y!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Y):(U===""||D==="")&&(I=!1);I&&(B.diagnostics={runnable:F,programLog:Y,vertexShader:{log:U,prefix:d},fragmentShader:{log:D,prefix:_}})}s.deleteShader(S),s.deleteShader(w),b=new Ro(s,p),E=Rm(s,p)}let b;this.getUniforms=function(){return b===void 0&&T(this),b};let E;this.getAttributes=function(){return E===void 0&&T(this),E};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(p,_m)),P},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Mm++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=S,this.fragmentShader=w,this}let km=0;class Gm{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Hm(t),e.set(t,n)),n}}class Hm{constructor(t){this.id=km++,this.code=t,this.usedTimes=0}}function Vm(i,t,e,n,s,r,o){const a=new $h,l=new Gm,c=[],h=s.isWebGL2,u=s.logarithmicDepthBuffer,f=s.vertexTextures;let m=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(b){return b===0?"uv":`uv${b}`}function p(b,E,P,B,Y){const U=B.fog,D=Y.geometry,F=b.isMeshStandardMaterial?B.environment:null,I=(b.isMeshStandardMaterial?e:t).get(b.envMap||F),H=I&&I.mapping===306?I.image.height:null,N=g[b.type];b.precision!==null&&(m=s.getMaxPrecision(b.precision),m!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",m,"instead."));const $=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,k=$!==void 0?$.length:0;let j=0;D.morphAttributes.position!==void 0&&(j=1),D.morphAttributes.normal!==void 0&&(j=2),D.morphAttributes.color!==void 0&&(j=3);let q,W,nt,pt;if(N){const be=ri[N];q=be.vertexShader,W=be.fragmentShader}else q=b.vertexShader,W=b.fragmentShader,l.update(b),nt=l.getVertexShaderID(b),pt=l.getFragmentShaderID(b);const st=i.getRenderTarget(),St=Y.isInstancedMesh===!0,Lt=Y.isBatchedMesh===!0,Mt=!!b.map,Pt=!!b.matcap,z=!!I,mt=!!b.aoMap,tt=!!b.lightMap,vt=!!b.bumpMap,et=!!b.normalMap,Gt=!!b.displacementMap,At=!!b.emissiveMap,R=!!b.metalnessMap,A=!!b.roughnessMap,V=b.anisotropy>0,ht=b.clearcoat>0,at=b.iridescence>0,rt=b.sheen>0,It=b.transmission>0,yt=V&&!!b.anisotropyMap,Rt=ht&&!!b.clearcoatMap,Wt=ht&&!!b.clearcoatNormalMap,$t=ht&&!!b.clearcoatRoughnessMap,ft=at&&!!b.iridescenceMap,fe=at&&!!b.iridescenceThicknessMap,Tt=rt&&!!b.sheenColorMap,Ft=rt&&!!b.sheenRoughnessMap,zt=!!b.specularMap,bt=!!b.specularColorMap,Ct=!!b.specularIntensityMap,Kt=It&&!!b.transmissionMap,xe=It&&!!b.thicknessMap,kt=!!b.gradientMap,ot=!!b.alphaMap,O=b.alphaTest>0,ut=!!b.alphaHash,ct=!!b.extensions,Ht=!!D.attributes.uv1,Bt=!!D.attributes.uv2,le=!!D.attributes.uv3;let he=0;return b.toneMapped&&(st===null||st.isXRRenderTarget===!0)&&(he=i.toneMapping),{isWebGL2:h,shaderID:N,shaderType:b.type,shaderName:b.name,vertexShader:q,fragmentShader:W,defines:b.defines,customVertexShaderID:nt,customFragmentShaderID:pt,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:m,batching:Lt,instancing:St,instancingColor:St&&Y.instanceColor!==null,supportsVertexTextures:f,outputColorSpace:st===null?i.outputColorSpace:st.isXRRenderTarget===!0?st.texture.colorSpace:Ai,map:Mt,matcap:Pt,envMap:z,envMapMode:z&&I.mapping,envMapCubeUVHeight:H,aoMap:mt,lightMap:tt,bumpMap:vt,normalMap:et,displacementMap:f&&Gt,emissiveMap:At,normalMapObjectSpace:et&&b.normalMapType===1,normalMapTangentSpace:et&&b.normalMapType===0,metalnessMap:R,roughnessMap:A,anisotropy:V,anisotropyMap:yt,clearcoat:ht,clearcoatMap:Rt,clearcoatNormalMap:Wt,clearcoatRoughnessMap:$t,iridescence:at,iridescenceMap:ft,iridescenceThicknessMap:fe,sheen:rt,sheenColorMap:Tt,sheenRoughnessMap:Ft,specularMap:zt,specularColorMap:bt,specularIntensityMap:Ct,transmission:It,transmissionMap:Kt,thicknessMap:xe,gradientMap:kt,opaque:b.transparent===!1&&b.blending===1,alphaMap:ot,alphaTest:O,alphaHash:ut,combine:b.combine,mapUv:Mt&&v(b.map.channel),aoMapUv:mt&&v(b.aoMap.channel),lightMapUv:tt&&v(b.lightMap.channel),bumpMapUv:vt&&v(b.bumpMap.channel),normalMapUv:et&&v(b.normalMap.channel),displacementMapUv:Gt&&v(b.displacementMap.channel),emissiveMapUv:At&&v(b.emissiveMap.channel),metalnessMapUv:R&&v(b.metalnessMap.channel),roughnessMapUv:A&&v(b.roughnessMap.channel),anisotropyMapUv:yt&&v(b.anisotropyMap.channel),clearcoatMapUv:Rt&&v(b.clearcoatMap.channel),clearcoatNormalMapUv:Wt&&v(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$t&&v(b.clearcoatRoughnessMap.channel),iridescenceMapUv:ft&&v(b.iridescenceMap.channel),iridescenceThicknessMapUv:fe&&v(b.iridescenceThicknessMap.channel),sheenColorMapUv:Tt&&v(b.sheenColorMap.channel),sheenRoughnessMapUv:Ft&&v(b.sheenRoughnessMap.channel),specularMapUv:zt&&v(b.specularMap.channel),specularColorMapUv:bt&&v(b.specularColorMap.channel),specularIntensityMapUv:Ct&&v(b.specularIntensityMap.channel),transmissionMapUv:Kt&&v(b.transmissionMap.channel),thicknessMapUv:xe&&v(b.thicknessMap.channel),alphaMapUv:ot&&v(b.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(et||V),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,vertexUv1s:Ht,vertexUv2s:Bt,vertexUv3s:le,pointsUvs:Y.isPoints===!0&&!!D.attributes.uv&&(Mt||ot),fog:!!U,useFog:b.fog===!0,fogExp2:U&&U.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,skinning:Y.isSkinnedMesh===!0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:k,morphTextureStride:j,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:he,useLegacyLights:i._useLegacyLights,decodeVideoTexture:Mt&&b.map.isVideoTexture===!0&&ye.getTransfer(b.map.colorSpace)===Ce,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===2,flipSided:b.side===1,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionDerivatives:ct&&b.extensions.derivatives===!0,extensionFragDepth:ct&&b.extensions.fragDepth===!0,extensionDrawBuffers:ct&&b.extensions.drawBuffers===!0,extensionShaderTextureLOD:ct&&b.extensions.shaderTextureLOD===!0,extensionClipCullDistance:ct&&b.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()}}function d(b){const E=[];if(b.shaderID?E.push(b.shaderID):(E.push(b.customVertexShaderID),E.push(b.customFragmentShaderID)),b.defines!==void 0)for(const P in b.defines)E.push(P),E.push(b.defines[P]);return b.isRawShaderMaterial===!1&&(_(E,b),x(E,b),E.push(i.outputColorSpace)),E.push(b.customProgramCacheKey),E.join()}function _(b,E){b.push(E.precision),b.push(E.outputColorSpace),b.push(E.envMapMode),b.push(E.envMapCubeUVHeight),b.push(E.mapUv),b.push(E.alphaMapUv),b.push(E.lightMapUv),b.push(E.aoMapUv),b.push(E.bumpMapUv),b.push(E.normalMapUv),b.push(E.displacementMapUv),b.push(E.emissiveMapUv),b.push(E.metalnessMapUv),b.push(E.roughnessMapUv),b.push(E.anisotropyMapUv),b.push(E.clearcoatMapUv),b.push(E.clearcoatNormalMapUv),b.push(E.clearcoatRoughnessMapUv),b.push(E.iridescenceMapUv),b.push(E.iridescenceThicknessMapUv),b.push(E.sheenColorMapUv),b.push(E.sheenRoughnessMapUv),b.push(E.specularMapUv),b.push(E.specularColorMapUv),b.push(E.specularIntensityMapUv),b.push(E.transmissionMapUv),b.push(E.thicknessMapUv),b.push(E.combine),b.push(E.fogExp2),b.push(E.sizeAttenuation),b.push(E.morphTargetsCount),b.push(E.morphAttributeCount),b.push(E.numDirLights),b.push(E.numPointLights),b.push(E.numSpotLights),b.push(E.numSpotLightMaps),b.push(E.numHemiLights),b.push(E.numRectAreaLights),b.push(E.numDirLightShadows),b.push(E.numPointLightShadows),b.push(E.numSpotLightShadows),b.push(E.numSpotLightShadowsWithMaps),b.push(E.numLightProbes),b.push(E.shadowMapType),b.push(E.toneMapping),b.push(E.numClippingPlanes),b.push(E.numClipIntersection),b.push(E.depthPacking)}function x(b,E){a.disableAll(),E.isWebGL2&&a.enable(0),E.supportsVertexTextures&&a.enable(1),E.instancing&&a.enable(2),E.instancingColor&&a.enable(3),E.matcap&&a.enable(4),E.envMap&&a.enable(5),E.normalMapObjectSpace&&a.enable(6),E.normalMapTangentSpace&&a.enable(7),E.clearcoat&&a.enable(8),E.iridescence&&a.enable(9),E.alphaTest&&a.enable(10),E.vertexColors&&a.enable(11),E.vertexAlphas&&a.enable(12),E.vertexUv1s&&a.enable(13),E.vertexUv2s&&a.enable(14),E.vertexUv3s&&a.enable(15),E.vertexTangents&&a.enable(16),E.anisotropy&&a.enable(17),E.alphaHash&&a.enable(18),E.batching&&a.enable(19),b.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.skinning&&a.enable(4),E.morphTargets&&a.enable(5),E.morphNormals&&a.enable(6),E.morphColors&&a.enable(7),E.premultipliedAlpha&&a.enable(8),E.shadowMapEnabled&&a.enable(9),E.useLegacyLights&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),b.push(a.mask)}function M(b){const E=g[b.type];let P;if(E){const B=ri[E];P=Ef.clone(B.uniforms)}else P=b.uniforms;return P}function y(b,E){let P;for(let B=0,Y=c.length;B<Y;B++){const U=c[B];if(U.cacheKey===E){P=U,++P.usedTimes;break}}return P===void 0&&(P=new Bm(i,E,b,r),c.push(P)),P}function S(b){if(--b.usedTimes===0){const E=c.indexOf(b);c[E]=c[c.length-1],c.pop(),b.destroy()}}function w(b){l.remove(b)}function T(){l.dispose()}return{getParameters:p,getProgramCacheKey:d,getUniforms:M,acquireProgram:y,releaseProgram:S,releaseShaderCache:w,programs:c,dispose:T}}function Wm(){let i=new WeakMap;function t(r){let o=i.get(r);return o===void 0&&(o={},i.set(r,o)),o}function e(r){i.delete(r)}function n(r,o,a){i.get(r)[o]=a}function s(){i=new WeakMap}return{get:t,remove:e,update:n,dispose:s}}function qm(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Wl(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function ql(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,f,m,g,v,p){let d=i[t];return d===void 0?(d={id:u.id,object:u,geometry:f,material:m,groupOrder:g,renderOrder:u.renderOrder,z:v,group:p},i[t]=d):(d.id=u.id,d.object=u,d.geometry=f,d.material=m,d.groupOrder=g,d.renderOrder=u.renderOrder,d.z=v,d.group=p),t++,d}function a(u,f,m,g,v,p){const d=o(u,f,m,g,v,p);m.transmission>0?n.push(d):m.transparent===!0?s.push(d):e.push(d)}function l(u,f,m,g,v,p){const d=o(u,f,m,g,v,p);m.transmission>0?n.unshift(d):m.transparent===!0?s.unshift(d):e.unshift(d)}function c(u,f){e.length>1&&e.sort(u||qm),n.length>1&&n.sort(f||Wl),s.length>1&&s.sort(f||Wl)}function h(){for(let u=t,f=i.length;u<f;u++){const m=i[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function Xm(){let i=new WeakMap;function t(n,s){const r=i.get(n);let o;return r===void 0?(o=new ql,i.set(n,[o])):s>=r.length?(o=new ql,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Ym(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new C,color:new qt};break;case"SpotLight":e={position:new C,direction:new C,color:new qt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new C,color:new qt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new C,skyColor:new qt,groundColor:new qt};break;case"RectAreaLight":e={color:new qt,position:new C,halfWidth:new C,halfHeight:new C};break}return i[t.id]=e,e}}}function $m(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let jm=0;function Zm(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Km(i,t){const e=new Ym,n=$m(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)s.probe.push(new C);const r=new C,o=new Ot,a=new Ot;function l(h,u){let f=0,m=0,g=0;for(let B=0;B<9;B++)s.probe[B].set(0,0,0);let v=0,p=0,d=0,_=0,x=0,M=0,y=0,S=0,w=0,T=0,b=0;h.sort(Zm);const E=u===!0?Math.PI:1;for(let B=0,Y=h.length;B<Y;B++){const U=h[B],D=U.color,F=U.intensity,I=U.distance,H=U.shadow&&U.shadow.map?U.shadow.map.texture:null;if(U.isAmbientLight)f+=D.r*F*E,m+=D.g*F*E,g+=D.b*F*E;else if(U.isLightProbe){for(let N=0;N<9;N++)s.probe[N].addScaledVector(U.sh.coefficients[N],F);b++}else if(U.isDirectionalLight){const N=e.get(U);if(N.color.copy(U.color).multiplyScalar(U.intensity*E),U.castShadow){const $=U.shadow,k=n.get(U);k.shadowBias=$.bias,k.shadowNormalBias=$.normalBias,k.shadowRadius=$.radius,k.shadowMapSize=$.mapSize,s.directionalShadow[v]=k,s.directionalShadowMap[v]=H,s.directionalShadowMatrix[v]=U.shadow.matrix,M++}s.directional[v]=N,v++}else if(U.isSpotLight){const N=e.get(U);N.position.setFromMatrixPosition(U.matrixWorld),N.color.copy(D).multiplyScalar(F*E),N.distance=I,N.coneCos=Math.cos(U.angle),N.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),N.decay=U.decay,s.spot[d]=N;const $=U.shadow;if(U.map&&(s.spotLightMap[w]=U.map,w++,$.updateMatrices(U),U.castShadow&&T++),s.spotLightMatrix[d]=$.matrix,U.castShadow){const k=n.get(U);k.shadowBias=$.bias,k.shadowNormalBias=$.normalBias,k.shadowRadius=$.radius,k.shadowMapSize=$.mapSize,s.spotShadow[d]=k,s.spotShadowMap[d]=H,S++}d++}else if(U.isRectAreaLight){const N=e.get(U);N.color.copy(D).multiplyScalar(F),N.halfWidth.set(U.width*.5,0,0),N.halfHeight.set(0,U.height*.5,0),s.rectArea[_]=N,_++}else if(U.isPointLight){const N=e.get(U);if(N.color.copy(U.color).multiplyScalar(U.intensity*E),N.distance=U.distance,N.decay=U.decay,U.castShadow){const $=U.shadow,k=n.get(U);k.shadowBias=$.bias,k.shadowNormalBias=$.normalBias,k.shadowRadius=$.radius,k.shadowMapSize=$.mapSize,k.shadowCameraNear=$.camera.near,k.shadowCameraFar=$.camera.far,s.pointShadow[p]=k,s.pointShadowMap[p]=H,s.pointShadowMatrix[p]=U.shadow.matrix,y++}s.point[p]=N,p++}else if(U.isHemisphereLight){const N=e.get(U);N.skyColor.copy(U.color).multiplyScalar(F*E),N.groundColor.copy(U.groundColor).multiplyScalar(F*E),s.hemi[x]=N,x++}}_>0&&(t.isWebGL2?i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Et.LTC_FLOAT_1,s.rectAreaLTC2=Et.LTC_FLOAT_2):(s.rectAreaLTC1=Et.LTC_HALF_1,s.rectAreaLTC2=Et.LTC_HALF_2):i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Et.LTC_FLOAT_1,s.rectAreaLTC2=Et.LTC_FLOAT_2):i.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=Et.LTC_HALF_1,s.rectAreaLTC2=Et.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=f,s.ambient[1]=m,s.ambient[2]=g;const P=s.hash;(P.directionalLength!==v||P.pointLength!==p||P.spotLength!==d||P.rectAreaLength!==_||P.hemiLength!==x||P.numDirectionalShadows!==M||P.numPointShadows!==y||P.numSpotShadows!==S||P.numSpotMaps!==w||P.numLightProbes!==b)&&(s.directional.length=v,s.spot.length=d,s.rectArea.length=_,s.point.length=p,s.hemi.length=x,s.directionalShadow.length=M,s.directionalShadowMap.length=M,s.pointShadow.length=y,s.pointShadowMap.length=y,s.spotShadow.length=S,s.spotShadowMap.length=S,s.directionalShadowMatrix.length=M,s.pointShadowMatrix.length=y,s.spotLightMatrix.length=S+w-T,s.spotLightMap.length=w,s.numSpotLightShadowsWithMaps=T,s.numLightProbes=b,P.directionalLength=v,P.pointLength=p,P.spotLength=d,P.rectAreaLength=_,P.hemiLength=x,P.numDirectionalShadows=M,P.numPointShadows=y,P.numSpotShadows=S,P.numSpotMaps=w,P.numLightProbes=b,s.version=jm++)}function c(h,u){let f=0,m=0,g=0,v=0,p=0;const d=u.matrixWorldInverse;for(let _=0,x=h.length;_<x;_++){const M=h[_];if(M.isDirectionalLight){const y=s.directional[f];y.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(d),f++}else if(M.isSpotLight){const y=s.spot[g];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(d),y.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(d),g++}else if(M.isRectAreaLight){const y=s.rectArea[v];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(d),a.identity(),o.copy(M.matrixWorld),o.premultiply(d),a.extractRotation(o),y.halfWidth.set(M.width*.5,0,0),y.halfHeight.set(0,M.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),v++}else if(M.isPointLight){const y=s.point[m];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(d),m++}else if(M.isHemisphereLight){const y=s.hemi[p];y.direction.setFromMatrixPosition(M.matrixWorld),y.direction.transformDirection(d),p++}}}return{setup:l,setupView:c,state:s}}function Xl(i,t){const e=new Km(i,t),n=[],s=[];function r(){n.length=0,s.length=0}function o(u){n.push(u)}function a(u){s.push(u)}function l(u){e.setup(n,u)}function c(u){e.setupView(n,u)}return{init:r,state:{lightsArray:n,shadowsArray:s,lights:e},setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Jm(i,t){let e=new WeakMap;function n(r,o=0){const a=e.get(r);let l;return a===void 0?(l=new Xl(i,t),e.set(r,[l])):o>=a.length?(l=new Xl(i,t),a.push(l)):l=a[o],l}function s(){e=new WeakMap}return{get:n,dispose:s}}class cu extends ms{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Qm extends ms{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const tg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,eg=`uniform sampler2D shadow_pass;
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
}`;function ng(i,t,e){let n=new $o;const s=new _t,r=new _t,o=new Ee,a=new cu({depthPacking:3201}),l=new Qm,c={},h=e.maxTextureSize,u={0:1,1:0,2:2},f=new Mn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new _t},radius:{value:4}},vertexShader:tg,fragmentShader:eg}),m=f.clone();m.defines.HORIZONTAL_PASS=1;const g=new Te;g.setAttribute("position",new oe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new ce(g,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let d=this.type;this.render=function(S,w,T){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||S.length===0)return;const b=i.getRenderTarget(),E=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),B=i.state;B.setBlending(0),B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);const Y=d!==3&&this.type===3,U=d===3&&this.type!==3;for(let D=0,F=S.length;D<F;D++){const I=S[D],H=I.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",I,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);const N=H.getFrameExtents();if(s.multiply(N),r.copy(H.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/N.x),s.x=r.x*N.x,H.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/N.y),s.y=r.y*N.y,H.mapSize.y=r.y)),H.map===null||Y===!0||U===!0){const k=this.type!==3?{minFilter:1003,magFilter:1003}:{};H.map!==null&&H.map.dispose(),H.map=new Qn(s.x,s.y,k),H.map.texture.name=I.name+".shadowMap",H.camera.updateProjectionMatrix()}i.setRenderTarget(H.map),i.clear();const $=H.getViewportCount();for(let k=0;k<$;k++){const j=H.getViewport(k);o.set(r.x*j.x,r.y*j.y,r.x*j.z,r.y*j.w),B.viewport(o),H.updateMatrices(I,k),n=H.getFrustum(),M(w,T,H.camera,I,this.type)}H.isPointLightShadow!==!0&&this.type===3&&_(H,T),H.needsUpdate=!1}d=this.type,p.needsUpdate=!1,i.setRenderTarget(b,E,P)};function _(S,w){const T=t.update(v);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,m.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new Qn(s.x,s.y)),f.uniforms.shadow_pass.value=S.map.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(w,null,T,f,v,null),m.uniforms.shadow_pass.value=S.mapPass.texture,m.uniforms.resolution.value=S.mapSize,m.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(w,null,T,m,v,null)}function x(S,w,T,b){let E=null;const P=T.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(P!==void 0)E=P;else if(E=T.isPointLight===!0?l:a,i.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){const B=E.uuid,Y=w.uuid;let U=c[B];U===void 0&&(U={},c[B]=U);let D=U[Y];D===void 0&&(D=E.clone(),U[Y]=D,w.addEventListener("dispose",y)),E=D}if(E.visible=w.visible,E.wireframe=w.wireframe,b===3?E.side=w.shadowSide!==null?w.shadowSide:w.side:E.side=w.shadowSide!==null?w.shadowSide:u[w.side],E.alphaMap=w.alphaMap,E.alphaTest=w.alphaTest,E.map=w.map,E.clipShadows=w.clipShadows,E.clippingPlanes=w.clippingPlanes,E.clipIntersection=w.clipIntersection,E.displacementMap=w.displacementMap,E.displacementScale=w.displacementScale,E.displacementBias=w.displacementBias,E.wireframeLinewidth=w.wireframeLinewidth,E.linewidth=w.linewidth,T.isPointLight===!0&&E.isMeshDistanceMaterial===!0){const B=i.properties.get(E);B.light=T}return E}function M(S,w,T,b,E){if(S.visible===!1)return;if(S.layers.test(w.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&E===3)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,S.matrixWorld);const Y=t.update(S),U=S.material;if(Array.isArray(U)){const D=Y.groups;for(let F=0,I=D.length;F<I;F++){const H=D[F],N=U[H.materialIndex];if(N&&N.visible){const $=x(S,N,b,E);S.onBeforeShadow(i,S,w,T,Y,$,H),i.renderBufferDirect(T,null,Y,$,S,H),S.onAfterShadow(i,S,w,T,Y,$,H)}}}else if(U.visible){const D=x(S,U,b,E);S.onBeforeShadow(i,S,w,T,Y,D,null),i.renderBufferDirect(T,null,Y,D,S,null),S.onAfterShadow(i,S,w,T,Y,D,null)}}const B=S.children;for(let Y=0,U=B.length;Y<U;Y++)M(B[Y],w,T,b,E)}function y(S){S.target.removeEventListener("dispose",y);for(const T in c){const b=c[T],E=S.target.uuid;E in b&&(b[E].dispose(),delete b[E])}}}function ig(i,t,e){const n=e.isWebGL2;function s(){let O=!1;const ut=new Ee;let ct=null;const Ht=new Ee(0,0,0,0);return{setMask:function(Bt){ct!==Bt&&!O&&(i.colorMask(Bt,Bt,Bt,Bt),ct=Bt)},setLocked:function(Bt){O=Bt},setClear:function(Bt,le,he,Ae,be){be===!0&&(Bt*=Ae,le*=Ae,he*=Ae),ut.set(Bt,le,he,Ae),Ht.equals(ut)===!1&&(i.clearColor(Bt,le,he,Ae),Ht.copy(ut))},reset:function(){O=!1,ct=null,Ht.set(-1,0,0,0)}}}function r(){let O=!1,ut=null,ct=null,Ht=null;return{setTest:function(Bt){Bt?Lt(i.DEPTH_TEST):Mt(i.DEPTH_TEST)},setMask:function(Bt){ut!==Bt&&!O&&(i.depthMask(Bt),ut=Bt)},setFunc:function(Bt){if(ct!==Bt){switch(Bt){case 0:i.depthFunc(i.NEVER);break;case 1:i.depthFunc(i.ALWAYS);break;case 2:i.depthFunc(i.LESS);break;case 3:i.depthFunc(i.LEQUAL);break;case 4:i.depthFunc(i.EQUAL);break;case 5:i.depthFunc(i.GEQUAL);break;case 6:i.depthFunc(i.GREATER);break;case 7:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ct=Bt}},setLocked:function(Bt){O=Bt},setClear:function(Bt){Ht!==Bt&&(i.clearDepth(Bt),Ht=Bt)},reset:function(){O=!1,ut=null,ct=null,Ht=null}}}function o(){let O=!1,ut=null,ct=null,Ht=null,Bt=null,le=null,he=null,Ae=null,be=null;return{setTest:function(de){O||(de?Lt(i.STENCIL_TEST):Mt(i.STENCIL_TEST))},setMask:function(de){ut!==de&&!O&&(i.stencilMask(de),ut=de)},setFunc:function(de,pe,Bn){(ct!==de||Ht!==pe||Bt!==Bn)&&(i.stencilFunc(de,pe,Bn),ct=de,Ht=pe,Bt=Bn)},setOp:function(de,pe,Bn){(le!==de||he!==pe||Ae!==Bn)&&(i.stencilOp(de,pe,Bn),le=de,he=pe,Ae=Bn)},setLocked:function(de){O=de},setClear:function(de){be!==de&&(i.clearStencil(de),be=de)},reset:function(){O=!1,ut=null,ct=null,Ht=null,Bt=null,le=null,he=null,Ae=null,be=null}}}const a=new s,l=new r,c=new o,h=new WeakMap,u=new WeakMap;let f={},m={},g=new WeakMap,v=[],p=null,d=!1,_=null,x=null,M=null,y=null,S=null,w=null,T=null,b=new qt(0,0,0),E=0,P=!1,B=null,Y=null,U=null,D=null,F=null;const I=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let H=!1,N=0;const $=i.getParameter(i.VERSION);$.indexOf("WebGL")!==-1?(N=parseFloat(/^WebGL (\d)/.exec($)[1]),H=N>=1):$.indexOf("OpenGL ES")!==-1&&(N=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),H=N>=2);let k=null,j={};const q=i.getParameter(i.SCISSOR_BOX),W=i.getParameter(i.VIEWPORT),nt=new Ee().fromArray(q),pt=new Ee().fromArray(W);function st(O,ut,ct,Ht){const Bt=new Uint8Array(4),le=i.createTexture();i.bindTexture(O,le),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let he=0;he<ct;he++)n&&(O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY)?i.texImage3D(ut,0,i.RGBA,1,1,Ht,0,i.RGBA,i.UNSIGNED_BYTE,Bt):i.texImage2D(ut+he,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Bt);return le}const St={};St[i.TEXTURE_2D]=st(i.TEXTURE_2D,i.TEXTURE_2D,1),St[i.TEXTURE_CUBE_MAP]=st(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(St[i.TEXTURE_2D_ARRAY]=st(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),St[i.TEXTURE_3D]=st(i.TEXTURE_3D,i.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),l.setClear(1),c.setClear(0),Lt(i.DEPTH_TEST),l.setFunc(3),At(!1),R(1),Lt(i.CULL_FACE),et(0);function Lt(O){f[O]!==!0&&(i.enable(O),f[O]=!0)}function Mt(O){f[O]!==!1&&(i.disable(O),f[O]=!1)}function Pt(O,ut){return m[O]!==ut?(i.bindFramebuffer(O,ut),m[O]=ut,n&&(O===i.DRAW_FRAMEBUFFER&&(m[i.FRAMEBUFFER]=ut),O===i.FRAMEBUFFER&&(m[i.DRAW_FRAMEBUFFER]=ut)),!0):!1}function z(O,ut){let ct=v,Ht=!1;if(O)if(ct=g.get(ut),ct===void 0&&(ct=[],g.set(ut,ct)),O.isWebGLMultipleRenderTargets){const Bt=O.texture;if(ct.length!==Bt.length||ct[0]!==i.COLOR_ATTACHMENT0){for(let le=0,he=Bt.length;le<he;le++)ct[le]=i.COLOR_ATTACHMENT0+le;ct.length=Bt.length,Ht=!0}}else ct[0]!==i.COLOR_ATTACHMENT0&&(ct[0]=i.COLOR_ATTACHMENT0,Ht=!0);else ct[0]!==i.BACK&&(ct[0]=i.BACK,Ht=!0);Ht&&(e.isWebGL2?i.drawBuffers(ct):t.get("WEBGL_draw_buffers").drawBuffersWEBGL(ct))}function mt(O){return p!==O?(i.useProgram(O),p=O,!0):!1}const tt={100:i.FUNC_ADD,101:i.FUNC_SUBTRACT,102:i.FUNC_REVERSE_SUBTRACT};if(n)tt[103]=i.MIN,tt[104]=i.MAX;else{const O=t.get("EXT_blend_minmax");O!==null&&(tt[103]=O.MIN_EXT,tt[104]=O.MAX_EXT)}const vt={200:i.ZERO,201:i.ONE,202:i.SRC_COLOR,204:i.SRC_ALPHA,210:i.SRC_ALPHA_SATURATE,208:i.DST_COLOR,206:i.DST_ALPHA,203:i.ONE_MINUS_SRC_COLOR,205:i.ONE_MINUS_SRC_ALPHA,209:i.ONE_MINUS_DST_COLOR,207:i.ONE_MINUS_DST_ALPHA,211:i.CONSTANT_COLOR,212:i.ONE_MINUS_CONSTANT_COLOR,213:i.CONSTANT_ALPHA,214:i.ONE_MINUS_CONSTANT_ALPHA};function et(O,ut,ct,Ht,Bt,le,he,Ae,be,de){if(O===0){d===!0&&(Mt(i.BLEND),d=!1);return}if(d===!1&&(Lt(i.BLEND),d=!0),O!==5){if(O!==_||de!==P){if((x!==100||S!==100)&&(i.blendEquation(i.FUNC_ADD),x=100,S=100),de)switch(O){case 1:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case 2:i.blendFunc(i.ONE,i.ONE);break;case 3:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case 4:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case 1:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case 2:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case 3:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case 4:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}M=null,y=null,w=null,T=null,b.set(0,0,0),E=0,_=O,P=de}return}Bt=Bt||ut,le=le||ct,he=he||Ht,(ut!==x||Bt!==S)&&(i.blendEquationSeparate(tt[ut],tt[Bt]),x=ut,S=Bt),(ct!==M||Ht!==y||le!==w||he!==T)&&(i.blendFuncSeparate(vt[ct],vt[Ht],vt[le],vt[he]),M=ct,y=Ht,w=le,T=he),(Ae.equals(b)===!1||be!==E)&&(i.blendColor(Ae.r,Ae.g,Ae.b,be),b.copy(Ae),E=be),_=O,P=!1}function Gt(O,ut){O.side===2?Mt(i.CULL_FACE):Lt(i.CULL_FACE);let ct=O.side===1;ut&&(ct=!ct),At(ct),O.blending===1&&O.transparent===!1?et(0):et(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),l.setFunc(O.depthFunc),l.setTest(O.depthTest),l.setMask(O.depthWrite),a.setMask(O.colorWrite);const Ht=O.stencilWrite;c.setTest(Ht),Ht&&(c.setMask(O.stencilWriteMask),c.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),c.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),V(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?Lt(i.SAMPLE_ALPHA_TO_COVERAGE):Mt(i.SAMPLE_ALPHA_TO_COVERAGE)}function At(O){B!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),B=O)}function R(O){O!==0?(Lt(i.CULL_FACE),O!==Y&&(O===1?i.cullFace(i.BACK):O===2?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Mt(i.CULL_FACE),Y=O}function A(O){O!==U&&(H&&i.lineWidth(O),U=O)}function V(O,ut,ct){O?(Lt(i.POLYGON_OFFSET_FILL),(D!==ut||F!==ct)&&(i.polygonOffset(ut,ct),D=ut,F=ct)):Mt(i.POLYGON_OFFSET_FILL)}function ht(O){O?Lt(i.SCISSOR_TEST):Mt(i.SCISSOR_TEST)}function at(O){O===void 0&&(O=i.TEXTURE0+I-1),k!==O&&(i.activeTexture(O),k=O)}function rt(O,ut,ct){ct===void 0&&(k===null?ct=i.TEXTURE0+I-1:ct=k);let Ht=j[ct];Ht===void 0&&(Ht={type:void 0,texture:void 0},j[ct]=Ht),(Ht.type!==O||Ht.texture!==ut)&&(k!==ct&&(i.activeTexture(ct),k=ct),i.bindTexture(O,ut||St[O]),Ht.type=O,Ht.texture=ut)}function It(){const O=j[k];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function yt(){try{i.compressedTexImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Rt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Wt(){try{i.texSubImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function $t(){try{i.texSubImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ft(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function fe(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Tt(){try{i.texStorage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ft(){try{i.texStorage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function zt(){try{i.texImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function bt(){try{i.texImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ct(O){nt.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),nt.copy(O))}function Kt(O){pt.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),pt.copy(O))}function xe(O,ut){let ct=u.get(ut);ct===void 0&&(ct=new WeakMap,u.set(ut,ct));let Ht=ct.get(O);Ht===void 0&&(Ht=i.getUniformBlockIndex(ut,O.name),ct.set(O,Ht))}function kt(O,ut){const Ht=u.get(ut).get(O);h.get(ut)!==Ht&&(i.uniformBlockBinding(ut,Ht,O.__bindingPointIndex),h.set(ut,Ht))}function ot(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),n===!0&&(i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null)),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),f={},k=null,j={},m={},g=new WeakMap,v=[],p=null,d=!1,_=null,x=null,M=null,y=null,S=null,w=null,T=null,b=new qt(0,0,0),E=0,P=!1,B=null,Y=null,U=null,D=null,F=null,nt.set(0,0,i.canvas.width,i.canvas.height),pt.set(0,0,i.canvas.width,i.canvas.height),a.reset(),l.reset(),c.reset()}return{buffers:{color:a,depth:l,stencil:c},enable:Lt,disable:Mt,bindFramebuffer:Pt,drawBuffers:z,useProgram:mt,setBlending:et,setMaterial:Gt,setFlipSided:At,setCullFace:R,setLineWidth:A,setPolygonOffset:V,setScissorTest:ht,activeTexture:at,bindTexture:rt,unbindTexture:It,compressedTexImage2D:yt,compressedTexImage3D:Rt,texImage2D:zt,texImage3D:bt,updateUBOMapping:xe,uniformBlockBinding:kt,texStorage2D:Tt,texStorage3D:Ft,texSubImage2D:Wt,texSubImage3D:$t,compressedTexSubImage2D:ft,compressedTexSubImage3D:fe,scissor:Ct,viewport:Kt,reset:ot}}function sg(i,t,e,n,s,r,o){const a=s.isWebGL2,l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap;let u;const f=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,A){return m?new OffscreenCanvas(R,A):Io("canvas")}function v(R,A,V,ht){let at=1;if((R.width>ht||R.height>ht)&&(at=ht/Math.max(R.width,R.height)),at<1||A===!0)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap){const rt=A?lc:Math.floor,It=rt(at*R.width),yt=rt(at*R.height);u===void 0&&(u=g(It,yt));const Rt=V?g(It,yt):u;return Rt.width=It,Rt.height=yt,Rt.getContext("2d").drawImage(R,0,0,It,yt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+R.width+"x"+R.height+") to ("+It+"x"+yt+")."),Rt}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+R.width+"x"+R.height+")."),R;return R}function p(R){return ll(R.width)&&ll(R.height)}function d(R){return a?!1:R.wrapS!==1001||R.wrapT!==1001||R.minFilter!==1003&&R.minFilter!==1006}function _(R,A){return R.generateMipmaps&&A&&R.minFilter!==1003&&R.minFilter!==1006}function x(R){i.generateMipmap(R)}function M(R,A,V,ht,at=!1){if(a===!1)return A;if(R!==null){if(i[R]!==void 0)return i[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let rt=A;if(A===i.RED&&(V===i.FLOAT&&(rt=i.R32F),V===i.HALF_FLOAT&&(rt=i.R16F),V===i.UNSIGNED_BYTE&&(rt=i.R8)),A===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(rt=i.R8UI),V===i.UNSIGNED_SHORT&&(rt=i.R16UI),V===i.UNSIGNED_INT&&(rt=i.R32UI),V===i.BYTE&&(rt=i.R8I),V===i.SHORT&&(rt=i.R16I),V===i.INT&&(rt=i.R32I)),A===i.RG&&(V===i.FLOAT&&(rt=i.RG32F),V===i.HALF_FLOAT&&(rt=i.RG16F),V===i.UNSIGNED_BYTE&&(rt=i.RG8)),A===i.RGBA){const It=at?Fo:ye.getTransfer(ht);V===i.FLOAT&&(rt=i.RGBA32F),V===i.HALF_FLOAT&&(rt=i.RGBA16F),V===i.UNSIGNED_BYTE&&(rt=It===Ce?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT_4_4_4_4&&(rt=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(rt=i.RGB5_A1)}return(rt===i.R16F||rt===i.R32F||rt===i.RG16F||rt===i.RG32F||rt===i.RGBA16F||rt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),rt}function y(R,A,V){return _(R,V)===!0||R.isFramebufferTexture&&R.minFilter!==1003&&R.minFilter!==1006?Math.log2(Math.max(A.width,A.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?A.mipmaps.length:1}function S(R){return R===1003||R===1004||R===1005?i.NEAREST:i.LINEAR}function w(R){const A=R.target;A.removeEventListener("dispose",w),b(A),A.isVideoTexture&&h.delete(A)}function T(R){const A=R.target;A.removeEventListener("dispose",T),P(A)}function b(R){const A=n.get(R);if(A.__webglInit===void 0)return;const V=R.source,ht=f.get(V);if(ht){const at=ht[A.__cacheKey];at.usedTimes--,at.usedTimes===0&&E(R),Object.keys(ht).length===0&&f.delete(V)}n.remove(R)}function E(R){const A=n.get(R);i.deleteTexture(A.__webglTexture);const V=R.source,ht=f.get(V);delete ht[A.__cacheKey],o.memory.textures--}function P(R){const A=R.texture,V=n.get(R),ht=n.get(A);if(ht.__webglTexture!==void 0&&(i.deleteTexture(ht.__webglTexture),o.memory.textures--),R.depthTexture&&R.depthTexture.dispose(),R.isWebGLCubeRenderTarget)for(let at=0;at<6;at++){if(Array.isArray(V.__webglFramebuffer[at]))for(let rt=0;rt<V.__webglFramebuffer[at].length;rt++)i.deleteFramebuffer(V.__webglFramebuffer[at][rt]);else i.deleteFramebuffer(V.__webglFramebuffer[at]);V.__webglDepthbuffer&&i.deleteRenderbuffer(V.__webglDepthbuffer[at])}else{if(Array.isArray(V.__webglFramebuffer))for(let at=0;at<V.__webglFramebuffer.length;at++)i.deleteFramebuffer(V.__webglFramebuffer[at]);else i.deleteFramebuffer(V.__webglFramebuffer);if(V.__webglDepthbuffer&&i.deleteRenderbuffer(V.__webglDepthbuffer),V.__webglMultisampledFramebuffer&&i.deleteFramebuffer(V.__webglMultisampledFramebuffer),V.__webglColorRenderbuffer)for(let at=0;at<V.__webglColorRenderbuffer.length;at++)V.__webglColorRenderbuffer[at]&&i.deleteRenderbuffer(V.__webglColorRenderbuffer[at]);V.__webglDepthRenderbuffer&&i.deleteRenderbuffer(V.__webglDepthRenderbuffer)}if(R.isWebGLMultipleRenderTargets)for(let at=0,rt=A.length;at<rt;at++){const It=n.get(A[at]);It.__webglTexture&&(i.deleteTexture(It.__webglTexture),o.memory.textures--),n.remove(A[at])}n.remove(A),n.remove(R)}let B=0;function Y(){B=0}function U(){const R=B;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),B+=1,R}function D(R){const A=[];return A.push(R.wrapS),A.push(R.wrapT),A.push(R.wrapR||0),A.push(R.magFilter),A.push(R.minFilter),A.push(R.anisotropy),A.push(R.internalFormat),A.push(R.format),A.push(R.type),A.push(R.generateMipmaps),A.push(R.premultiplyAlpha),A.push(R.flipY),A.push(R.unpackAlignment),A.push(R.colorSpace),A.join()}function F(R,A){const V=n.get(R);if(R.isVideoTexture&&Gt(R),R.isRenderTargetTexture===!1&&R.version>0&&V.__version!==R.version){const ht=R.image;if(ht===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ht.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{nt(V,R,A);return}}e.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+A)}function I(R,A){const V=n.get(R);if(R.version>0&&V.__version!==R.version){nt(V,R,A);return}e.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+A)}function H(R,A){const V=n.get(R);if(R.version>0&&V.__version!==R.version){nt(V,R,A);return}e.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+A)}function N(R,A){const V=n.get(R);if(R.version>0&&V.__version!==R.version){pt(V,R,A);return}e.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+A)}const $={1e3:i.REPEAT,1001:i.CLAMP_TO_EDGE,1002:i.MIRRORED_REPEAT},k={1003:i.NEAREST,1004:i.NEAREST_MIPMAP_NEAREST,1005:i.NEAREST_MIPMAP_LINEAR,1006:i.LINEAR,1007:i.LINEAR_MIPMAP_NEAREST,1008:i.LINEAR_MIPMAP_LINEAR},j={512:i.NEVER,519:i.ALWAYS,513:i.LESS,515:i.LEQUAL,514:i.EQUAL,518:i.GEQUAL,516:i.GREATER,517:i.NOTEQUAL};function q(R,A,V){if(V?(i.texParameteri(R,i.TEXTURE_WRAP_S,$[A.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,$[A.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,$[A.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,k[A.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,k[A.minFilter])):(i.texParameteri(R,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(R,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,i.CLAMP_TO_EDGE),(A.wrapS!==1001||A.wrapT!==1001)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),i.texParameteri(R,i.TEXTURE_MAG_FILTER,S(A.magFilter)),i.texParameteri(R,i.TEXTURE_MIN_FILTER,S(A.minFilter)),A.minFilter!==1003&&A.minFilter!==1006&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),A.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,j[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){const ht=t.get("EXT_texture_filter_anisotropic");if(A.magFilter===1003||A.minFilter!==1005&&A.minFilter!==1008||A.type===1015&&t.has("OES_texture_float_linear")===!1||a===!1&&A.type===1016&&t.has("OES_texture_half_float_linear")===!1)return;(A.anisotropy>1||n.get(A).__currentAnisotropy)&&(i.texParameterf(R,ht.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy)}}function W(R,A){let V=!1;R.__webglInit===void 0&&(R.__webglInit=!0,A.addEventListener("dispose",w));const ht=A.source;let at=f.get(ht);at===void 0&&(at={},f.set(ht,at));const rt=D(A);if(rt!==R.__cacheKey){at[rt]===void 0&&(at[rt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,V=!0),at[rt].usedTimes++;const It=at[R.__cacheKey];It!==void 0&&(at[R.__cacheKey].usedTimes--,It.usedTimes===0&&E(A)),R.__cacheKey=rt,R.__webglTexture=at[rt].texture}return V}function nt(R,A,V){let ht=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(ht=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(ht=i.TEXTURE_3D);const at=W(R,A),rt=A.source;e.bindTexture(ht,R.__webglTexture,i.TEXTURE0+V);const It=n.get(rt);if(rt.version!==It.__version||at===!0){e.activeTexture(i.TEXTURE0+V);const yt=ye.getPrimaries(ye.workingColorSpace),Rt=A.colorSpace===Nn?null:ye.getPrimaries(A.colorSpace),Wt=A.colorSpace===Nn||yt===Rt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Wt);const $t=d(A)&&p(A.image)===!1;let ft=v(A.image,$t,!1,s.maxTextureSize);ft=At(A,ft);const fe=p(ft)||a,Tt=r.convert(A.format,A.colorSpace);let Ft=r.convert(A.type),zt=M(A.internalFormat,Tt,Ft,A.colorSpace,A.isVideoTexture);q(ht,A,fe);let bt;const Ct=A.mipmaps,Kt=a&&A.isVideoTexture!==!0&&zt!==36196,xe=It.__version===void 0||at===!0,kt=y(A,ft,fe);if(A.isDepthTexture)zt=i.DEPTH_COMPONENT,a?A.type===1015?zt=i.DEPTH_COMPONENT32F:A.type===1014?zt=i.DEPTH_COMPONENT24:A.type===1020?zt=i.DEPTH24_STENCIL8:zt=i.DEPTH_COMPONENT16:A.type===1015&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),A.format===1026&&zt===i.DEPTH_COMPONENT&&A.type!==1012&&A.type!==1014&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),A.type=1014,Ft=r.convert(A.type)),A.format===1027&&zt===i.DEPTH_COMPONENT&&(zt=i.DEPTH_STENCIL,A.type!==1020&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),A.type=1020,Ft=r.convert(A.type))),xe&&(Kt?e.texStorage2D(i.TEXTURE_2D,1,zt,ft.width,ft.height):e.texImage2D(i.TEXTURE_2D,0,zt,ft.width,ft.height,0,Tt,Ft,null));else if(A.isDataTexture)if(Ct.length>0&&fe){Kt&&xe&&e.texStorage2D(i.TEXTURE_2D,kt,zt,Ct[0].width,Ct[0].height);for(let ot=0,O=Ct.length;ot<O;ot++)bt=Ct[ot],Kt?e.texSubImage2D(i.TEXTURE_2D,ot,0,0,bt.width,bt.height,Tt,Ft,bt.data):e.texImage2D(i.TEXTURE_2D,ot,zt,bt.width,bt.height,0,Tt,Ft,bt.data);A.generateMipmaps=!1}else Kt?(xe&&e.texStorage2D(i.TEXTURE_2D,kt,zt,ft.width,ft.height),e.texSubImage2D(i.TEXTURE_2D,0,0,0,ft.width,ft.height,Tt,Ft,ft.data)):e.texImage2D(i.TEXTURE_2D,0,zt,ft.width,ft.height,0,Tt,Ft,ft.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){Kt&&xe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,kt,zt,Ct[0].width,Ct[0].height,ft.depth);for(let ot=0,O=Ct.length;ot<O;ot++)bt=Ct[ot],A.format!==1023?Tt!==null?Kt?e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ot,0,0,0,bt.width,bt.height,ft.depth,Tt,bt.data,0,0):e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ot,zt,bt.width,bt.height,ft.depth,0,bt.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Kt?e.texSubImage3D(i.TEXTURE_2D_ARRAY,ot,0,0,0,bt.width,bt.height,ft.depth,Tt,Ft,bt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ot,zt,bt.width,bt.height,ft.depth,0,Tt,Ft,bt.data)}else{Kt&&xe&&e.texStorage2D(i.TEXTURE_2D,kt,zt,Ct[0].width,Ct[0].height);for(let ot=0,O=Ct.length;ot<O;ot++)bt=Ct[ot],A.format!==1023?Tt!==null?Kt?e.compressedTexSubImage2D(i.TEXTURE_2D,ot,0,0,bt.width,bt.height,Tt,bt.data):e.compressedTexImage2D(i.TEXTURE_2D,ot,zt,bt.width,bt.height,0,bt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Kt?e.texSubImage2D(i.TEXTURE_2D,ot,0,0,bt.width,bt.height,Tt,Ft,bt.data):e.texImage2D(i.TEXTURE_2D,ot,zt,bt.width,bt.height,0,Tt,Ft,bt.data)}else if(A.isDataArrayTexture)Kt?(xe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,kt,zt,ft.width,ft.height,ft.depth),e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ft.width,ft.height,ft.depth,Tt,Ft,ft.data)):e.texImage3D(i.TEXTURE_2D_ARRAY,0,zt,ft.width,ft.height,ft.depth,0,Tt,Ft,ft.data);else if(A.isData3DTexture)Kt?(xe&&e.texStorage3D(i.TEXTURE_3D,kt,zt,ft.width,ft.height,ft.depth),e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ft.width,ft.height,ft.depth,Tt,Ft,ft.data)):e.texImage3D(i.TEXTURE_3D,0,zt,ft.width,ft.height,ft.depth,0,Tt,Ft,ft.data);else if(A.isFramebufferTexture){if(xe)if(Kt)e.texStorage2D(i.TEXTURE_2D,kt,zt,ft.width,ft.height);else{let ot=ft.width,O=ft.height;for(let ut=0;ut<kt;ut++)e.texImage2D(i.TEXTURE_2D,ut,zt,ot,O,0,Tt,Ft,null),ot>>=1,O>>=1}}else if(Ct.length>0&&fe){Kt&&xe&&e.texStorage2D(i.TEXTURE_2D,kt,zt,Ct[0].width,Ct[0].height);for(let ot=0,O=Ct.length;ot<O;ot++)bt=Ct[ot],Kt?e.texSubImage2D(i.TEXTURE_2D,ot,0,0,Tt,Ft,bt):e.texImage2D(i.TEXTURE_2D,ot,zt,Tt,Ft,bt);A.generateMipmaps=!1}else Kt?(xe&&e.texStorage2D(i.TEXTURE_2D,kt,zt,ft.width,ft.height),e.texSubImage2D(i.TEXTURE_2D,0,0,0,Tt,Ft,ft)):e.texImage2D(i.TEXTURE_2D,0,zt,Tt,Ft,ft);_(A,fe)&&x(ht),It.__version=rt.version,A.onUpdate&&A.onUpdate(A)}R.__version=A.version}function pt(R,A,V){if(A.image.length!==6)return;const ht=W(R,A),at=A.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+V);const rt=n.get(at);if(at.version!==rt.__version||ht===!0){e.activeTexture(i.TEXTURE0+V);const It=ye.getPrimaries(ye.workingColorSpace),yt=A.colorSpace===Nn?null:ye.getPrimaries(A.colorSpace),Rt=A.colorSpace===Nn||It===yt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Rt);const Wt=A.isCompressedTexture||A.image[0].isCompressedTexture,$t=A.image[0]&&A.image[0].isDataTexture,ft=[];for(let ot=0;ot<6;ot++)!Wt&&!$t?ft[ot]=v(A.image[ot],!1,!0,s.maxCubemapSize):ft[ot]=$t?A.image[ot].image:A.image[ot],ft[ot]=At(A,ft[ot]);const fe=ft[0],Tt=p(fe)||a,Ft=r.convert(A.format,A.colorSpace),zt=r.convert(A.type),bt=M(A.internalFormat,Ft,zt,A.colorSpace),Ct=a&&A.isVideoTexture!==!0,Kt=rt.__version===void 0||ht===!0;let xe=y(A,fe,Tt);q(i.TEXTURE_CUBE_MAP,A,Tt);let kt;if(Wt){Ct&&Kt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,xe,bt,fe.width,fe.height);for(let ot=0;ot<6;ot++){kt=ft[ot].mipmaps;for(let O=0;O<kt.length;O++){const ut=kt[O];A.format!==1023?Ft!==null?Ct?e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,O,0,0,ut.width,ut.height,Ft,ut.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,O,bt,ut.width,ut.height,0,ut.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ct?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,O,0,0,ut.width,ut.height,Ft,zt,ut.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,O,bt,ut.width,ut.height,0,Ft,zt,ut.data)}}}else{kt=A.mipmaps,Ct&&Kt&&(kt.length>0&&xe++,e.texStorage2D(i.TEXTURE_CUBE_MAP,xe,bt,ft[0].width,ft[0].height));for(let ot=0;ot<6;ot++)if($t){Ct?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,0,0,ft[ot].width,ft[ot].height,Ft,zt,ft[ot].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,bt,ft[ot].width,ft[ot].height,0,Ft,zt,ft[ot].data);for(let O=0;O<kt.length;O++){const ct=kt[O].image[ot].image;Ct?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,O+1,0,0,ct.width,ct.height,Ft,zt,ct.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,O+1,bt,ct.width,ct.height,0,Ft,zt,ct.data)}}else{Ct?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,0,0,Ft,zt,ft[ot]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,bt,Ft,zt,ft[ot]);for(let O=0;O<kt.length;O++){const ut=kt[O];Ct?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,O+1,0,0,Ft,zt,ut.image[ot]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,O+1,bt,Ft,zt,ut.image[ot])}}}_(A,Tt)&&x(i.TEXTURE_CUBE_MAP),rt.__version=at.version,A.onUpdate&&A.onUpdate(A)}R.__version=A.version}function st(R,A,V,ht,at,rt){const It=r.convert(V.format,V.colorSpace),yt=r.convert(V.type),Rt=M(V.internalFormat,It,yt,V.colorSpace);if(!n.get(A).__hasExternalTextures){const $t=Math.max(1,A.width>>rt),ft=Math.max(1,A.height>>rt);at===i.TEXTURE_3D||at===i.TEXTURE_2D_ARRAY?e.texImage3D(at,rt,Rt,$t,ft,A.depth,0,It,yt,null):e.texImage2D(at,rt,Rt,$t,ft,0,It,yt,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),et(A)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ht,at,n.get(V).__webglTexture,0,vt(A)):(at===i.TEXTURE_2D||at>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&at<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ht,at,n.get(V).__webglTexture,rt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function St(R,A,V){if(i.bindRenderbuffer(i.RENDERBUFFER,R),A.depthBuffer&&!A.stencilBuffer){let ht=a===!0?i.DEPTH_COMPONENT24:i.DEPTH_COMPONENT16;if(V||et(A)){const at=A.depthTexture;at&&at.isDepthTexture&&(at.type===1015?ht=i.DEPTH_COMPONENT32F:at.type===1014&&(ht=i.DEPTH_COMPONENT24));const rt=vt(A);et(A)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,rt,ht,A.width,A.height):i.renderbufferStorageMultisample(i.RENDERBUFFER,rt,ht,A.width,A.height)}else i.renderbufferStorage(i.RENDERBUFFER,ht,A.width,A.height);i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.RENDERBUFFER,R)}else if(A.depthBuffer&&A.stencilBuffer){const ht=vt(A);V&&et(A)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ht,i.DEPTH24_STENCIL8,A.width,A.height):et(A)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ht,i.DEPTH24_STENCIL8,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,i.DEPTH_STENCIL,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.RENDERBUFFER,R)}else{const ht=A.isWebGLMultipleRenderTargets===!0?A.texture:[A.texture];for(let at=0;at<ht.length;at++){const rt=ht[at],It=r.convert(rt.format,rt.colorSpace),yt=r.convert(rt.type),Rt=M(rt.internalFormat,It,yt,rt.colorSpace),Wt=vt(A);V&&et(A)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Wt,Rt,A.width,A.height):et(A)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Wt,Rt,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,Rt,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Lt(R,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(A.depthTexture).__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),F(A.depthTexture,0);const ht=n.get(A.depthTexture).__webglTexture,at=vt(A);if(A.depthTexture.format===1026)et(A)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ht,0,at):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ht,0);else if(A.depthTexture.format===1027)et(A)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ht,0,at):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ht,0);else throw new Error("Unknown depthTexture format")}function Mt(R){const A=n.get(R),V=R.isWebGLCubeRenderTarget===!0;if(R.depthTexture&&!A.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");Lt(A.__webglFramebuffer,R)}else if(V){A.__webglDepthbuffer=[];for(let ht=0;ht<6;ht++)e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[ht]),A.__webglDepthbuffer[ht]=i.createRenderbuffer(),St(A.__webglDepthbuffer[ht],R,!1)}else e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer=i.createRenderbuffer(),St(A.__webglDepthbuffer,R,!1);e.bindFramebuffer(i.FRAMEBUFFER,null)}function Pt(R,A,V){const ht=n.get(R);A!==void 0&&st(ht.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&Mt(R)}function z(R){const A=R.texture,V=n.get(R),ht=n.get(A);R.addEventListener("dispose",T),R.isWebGLMultipleRenderTargets!==!0&&(ht.__webglTexture===void 0&&(ht.__webglTexture=i.createTexture()),ht.__version=A.version,o.memory.textures++);const at=R.isWebGLCubeRenderTarget===!0,rt=R.isWebGLMultipleRenderTargets===!0,It=p(R)||a;if(at){V.__webglFramebuffer=[];for(let yt=0;yt<6;yt++)if(a&&A.mipmaps&&A.mipmaps.length>0){V.__webglFramebuffer[yt]=[];for(let Rt=0;Rt<A.mipmaps.length;Rt++)V.__webglFramebuffer[yt][Rt]=i.createFramebuffer()}else V.__webglFramebuffer[yt]=i.createFramebuffer()}else{if(a&&A.mipmaps&&A.mipmaps.length>0){V.__webglFramebuffer=[];for(let yt=0;yt<A.mipmaps.length;yt++)V.__webglFramebuffer[yt]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(rt)if(s.drawBuffers){const yt=R.texture;for(let Rt=0,Wt=yt.length;Rt<Wt;Rt++){const $t=n.get(yt[Rt]);$t.__webglTexture===void 0&&($t.__webglTexture=i.createTexture(),o.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&R.samples>0&&et(R)===!1){const yt=rt?A:[A];V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let Rt=0;Rt<yt.length;Rt++){const Wt=yt[Rt];V.__webglColorRenderbuffer[Rt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[Rt]);const $t=r.convert(Wt.format,Wt.colorSpace),ft=r.convert(Wt.type),fe=M(Wt.internalFormat,$t,ft,Wt.colorSpace,R.isXRRenderTarget===!0),Tt=vt(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,Tt,fe,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.RENDERBUFFER,V.__webglColorRenderbuffer[Rt])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),St(V.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(at){e.bindTexture(i.TEXTURE_CUBE_MAP,ht.__webglTexture),q(i.TEXTURE_CUBE_MAP,A,It);for(let yt=0;yt<6;yt++)if(a&&A.mipmaps&&A.mipmaps.length>0)for(let Rt=0;Rt<A.mipmaps.length;Rt++)st(V.__webglFramebuffer[yt][Rt],R,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Rt);else st(V.__webglFramebuffer[yt],R,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0);_(A,It)&&x(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(rt){const yt=R.texture;for(let Rt=0,Wt=yt.length;Rt<Wt;Rt++){const $t=yt[Rt],ft=n.get($t);e.bindTexture(i.TEXTURE_2D,ft.__webglTexture),q(i.TEXTURE_2D,$t,It),st(V.__webglFramebuffer,R,$t,i.COLOR_ATTACHMENT0+Rt,i.TEXTURE_2D,0),_($t,It)&&x(i.TEXTURE_2D)}e.unbindTexture()}else{let yt=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(a?yt=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(yt,ht.__webglTexture),q(yt,A,It),a&&A.mipmaps&&A.mipmaps.length>0)for(let Rt=0;Rt<A.mipmaps.length;Rt++)st(V.__webglFramebuffer[Rt],R,A,i.COLOR_ATTACHMENT0,yt,Rt);else st(V.__webglFramebuffer,R,A,i.COLOR_ATTACHMENT0,yt,0);_(A,It)&&x(yt),e.unbindTexture()}R.depthBuffer&&Mt(R)}function mt(R){const A=p(R)||a,V=R.isWebGLMultipleRenderTargets===!0?R.texture:[R.texture];for(let ht=0,at=V.length;ht<at;ht++){const rt=V[ht];if(_(rt,A)){const It=R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,yt=n.get(rt).__webglTexture;e.bindTexture(It,yt),x(It),e.unbindTexture()}}}function tt(R){if(a&&R.samples>0&&et(R)===!1){const A=R.isWebGLMultipleRenderTargets?R.texture:[R.texture],V=R.width,ht=R.height;let at=i.COLOR_BUFFER_BIT;const rt=[],It=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,yt=n.get(R),Rt=R.isWebGLMultipleRenderTargets===!0;if(Rt)for(let Wt=0;Wt<A.length;Wt++)e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Wt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Wt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,yt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,yt.__webglFramebuffer);for(let Wt=0;Wt<A.length;Wt++){rt.push(i.COLOR_ATTACHMENT0+Wt),R.depthBuffer&&rt.push(It);const $t=yt.__ignoreDepthValues!==void 0?yt.__ignoreDepthValues:!1;if($t===!1&&(R.depthBuffer&&(at|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&(at|=i.STENCIL_BUFFER_BIT)),Rt&&i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,yt.__webglColorRenderbuffer[Wt]),$t===!0&&(i.invalidateFramebuffer(i.READ_FRAMEBUFFER,[It]),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[It])),Rt){const ft=n.get(A[Wt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ft,0)}i.blitFramebuffer(0,0,V,ht,0,0,V,ht,at,i.NEAREST),c&&i.invalidateFramebuffer(i.READ_FRAMEBUFFER,rt)}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Rt)for(let Wt=0;Wt<A.length;Wt++){e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Wt,i.RENDERBUFFER,yt.__webglColorRenderbuffer[Wt]);const $t=n.get(A[Wt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Wt,i.TEXTURE_2D,$t,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,yt.__webglMultisampledFramebuffer)}}function vt(R){return Math.min(s.maxSamples,R.samples)}function et(R){const A=n.get(R);return a&&R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Gt(R){const A=o.render.frame;h.get(R)!==A&&(h.set(R,A),R.update())}function At(R,A){const V=R.colorSpace,ht=R.format,at=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||R.format===1035||V!==Ai&&V!==Nn&&(ye.getTransfer(V)===Ce?a===!1?t.has("EXT_sRGB")===!0&&ht===1023?(R.format=1035,R.minFilter=1006,R.generateMipmaps=!1):A=Xh.sRGBToLinear(A):(ht!==1023||at!==1009)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),A}this.allocateTextureUnit=U,this.resetTextureUnits=Y,this.setTexture2D=F,this.setTexture2DArray=I,this.setTexture3D=H,this.setTextureCube=N,this.rebindTextures=Pt,this.setupRenderTarget=z,this.updateRenderTargetMipmap=mt,this.updateMultisampleRenderTarget=tt,this.setupDepthRenderbuffer=Mt,this.setupFrameBufferTexture=st,this.useMultisampledRTT=et}function rg(i,t,e){const n=e.isWebGL2;function s(r,o=Nn){let a;const l=ye.getTransfer(o);if(r===1009)return i.UNSIGNED_BYTE;if(r===1017)return i.UNSIGNED_SHORT_4_4_4_4;if(r===1018)return i.UNSIGNED_SHORT_5_5_5_1;if(r===1010)return i.BYTE;if(r===1011)return i.SHORT;if(r===1012)return i.UNSIGNED_SHORT;if(r===1013)return i.INT;if(r===1014)return i.UNSIGNED_INT;if(r===1015)return i.FLOAT;if(r===1016)return n?i.HALF_FLOAT:(a=t.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(r===1021)return i.ALPHA;if(r===1023)return i.RGBA;if(r===1024)return i.LUMINANCE;if(r===1025)return i.LUMINANCE_ALPHA;if(r===1026)return i.DEPTH_COMPONENT;if(r===1027)return i.DEPTH_STENCIL;if(r===1035)return a=t.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(r===1028)return i.RED;if(r===1029)return i.RED_INTEGER;if(r===1030)return i.RG;if(r===1031)return i.RG_INTEGER;if(r===1033)return i.RGBA_INTEGER;if(r===33776||r===33777||r===33778||r===33779)if(l===Ce)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===33776)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===33777)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===33778)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===33779)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===33776)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===33777)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===33778)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===33779)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===35840||r===35841||r===35842||r===35843)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===35840)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===35841)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===35842)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===35843)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===36196)return a=t.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===37492||r===37496)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(r===37492)return l===Ce?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===37496)return l===Ce?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===37808||r===37809||r===37810||r===37811||r===37812||r===37813||r===37814||r===37815||r===37816||r===37817||r===37818||r===37819||r===37820||r===37821)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(r===37808)return l===Ce?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===37809)return l===Ce?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===37810)return l===Ce?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===37811)return l===Ce?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===37812)return l===Ce?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===37813)return l===Ce?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===37814)return l===Ce?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===37815)return l===Ce?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===37816)return l===Ce?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===37817)return l===Ce?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===37818)return l===Ce?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===37819)return l===Ce?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===37820)return l===Ce?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===37821)return l===Ce?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===36492||r===36494||r===36495)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(r===36492)return l===Ce?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===36494)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===36495)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===36283||r===36284||r===36285||r===36286)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(r===36492)return a.COMPRESSED_RED_RGTC1_EXT;if(r===36284)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===36285)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===36286)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===1020?n?i.UNSIGNED_INT_24_8:(a=t.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):i[r]!==void 0?i[r]:null}return{convert:s}}class og extends Tn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class an extends $e{constructor(){super(),this.isGroup=!0,this.type="Group"}}const ag={type:"move"};class Fa{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new an,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new an,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new an,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const v of t.hand.values()){const p=e.getJointPose(v,n),d=this._getHandJoint(c,v);p!==null&&(d.matrix.fromArray(p.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=p.radius),d.visible=p!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),m=.02,g=.005;c.inputState.pinching&&f>m+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=m-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(ag)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new an;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class cg extends Zs{constructor(t,e){super();const n=this;let s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,m=null,g=null;const v=e.getContextAttributes();let p=null,d=null;const _=[],x=[],M=new _t;let y=null;const S=new Tn;S.layers.enable(1),S.viewport=new Ee;const w=new Tn;w.layers.enable(2),w.viewport=new Ee;const T=[S,w],b=new og;b.layers.enable(1),b.layers.enable(2);let E=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let W=_[q];return W===void 0&&(W=new Fa,_[q]=W),W.getTargetRaySpace()},this.getControllerGrip=function(q){let W=_[q];return W===void 0&&(W=new Fa,_[q]=W),W.getGripSpace()},this.getHand=function(q){let W=_[q];return W===void 0&&(W=new Fa,_[q]=W),W.getHandSpace()};function B(q){const W=x.indexOf(q.inputSource);if(W===-1)return;const nt=_[W];nt!==void 0&&(nt.update(q.inputSource,q.frame,c||o),nt.dispatchEvent({type:q.type,data:q.inputSource}))}function Y(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",Y),s.removeEventListener("inputsourceschange",U);for(let q=0;q<_.length;q++){const W=x[q];W!==null&&(x[q]=null,_[q].disconnect(W))}E=null,P=null,t.setRenderTarget(p),m=null,f=null,u=null,s=null,d=null,j.stop(),n.isPresenting=!1,t.setPixelRatio(y),t.setSize(M.width,M.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",Y),s.addEventListener("inputsourceschange",U),v.xrCompatible!==!0&&await e.makeXRCompatible(),y=t.getPixelRatio(),t.getSize(M),s.renderState.layers===void 0||t.capabilities.isWebGL2===!1){const W={antialias:s.renderState.layers===void 0?v.antialias:!0,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,W),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),d=new Qn(m.framebufferWidth,m.framebufferHeight,{format:1023,type:1009,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil})}else{let W=null,nt=null,pt=null;v.depth&&(pt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,W=v.stencil?1027:1026,nt=v.stencil?1020:1014);const st={colorFormat:e.RGBA8,depthFormat:pt,scaleFactor:r};u=new XRWebGLBinding(s,e),f=u.createProjectionLayer(st),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),d=new Qn(f.textureWidth,f.textureHeight,{format:1023,type:1009,depthTexture:new nu(f.textureWidth,f.textureHeight,nt,void 0,void 0,void 0,void 0,void 0,void 0,W),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0});const St=t.properties.get(d);St.__ignoreDepthValues=f.ignoreDepthValues}d.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),j.setContext(s),j.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function U(q){for(let W=0;W<q.removed.length;W++){const nt=q.removed[W],pt=x.indexOf(nt);pt>=0&&(x[pt]=null,_[pt].disconnect(nt))}for(let W=0;W<q.added.length;W++){const nt=q.added[W];let pt=x.indexOf(nt);if(pt===-1){for(let St=0;St<_.length;St++)if(St>=x.length){x.push(nt),pt=St;break}else if(x[St]===null){x[St]=nt,pt=St;break}if(pt===-1)break}const st=_[pt];st&&st.connect(nt)}}const D=new C,F=new C;function I(q,W,nt){D.setFromMatrixPosition(W.matrixWorld),F.setFromMatrixPosition(nt.matrixWorld);const pt=D.distanceTo(F),st=W.projectionMatrix.elements,St=nt.projectionMatrix.elements,Lt=st[14]/(st[10]-1),Mt=st[14]/(st[10]+1),Pt=(st[9]+1)/st[5],z=(st[9]-1)/st[5],mt=(st[8]-1)/st[0],tt=(St[8]+1)/St[0],vt=Lt*mt,et=Lt*tt,Gt=pt/(-mt+tt),At=Gt*-mt;W.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(At),q.translateZ(Gt),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert();const R=Lt+Gt,A=Mt+Gt,V=vt-At,ht=et+(pt-At),at=Pt*Mt/A*R,rt=z*Mt/A*R;q.projectionMatrix.makePerspective(V,ht,at,rt,R,A),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}function H(q,W){W===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(W.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;b.near=w.near=S.near=q.near,b.far=w.far=S.far=q.far,(E!==b.near||P!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),E=b.near,P=b.far);const W=q.parent,nt=b.cameras;H(b,W);for(let pt=0;pt<nt.length;pt++)H(nt[pt],W);nt.length===2?I(b,S,w):b.projectionMatrix.copy(S.projectionMatrix),N(q,b,W)};function N(q,W,nt){nt===null?q.matrix.copy(W.matrixWorld):(q.matrix.copy(nt.matrixWorld),q.matrix.invert(),q.matrix.multiply(W.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(W.projectionMatrix),q.projectionMatrixInverse.copy(W.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=cc*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(f===null&&m===null))return l},this.setFoveation=function(q){l=q,f!==null&&(f.fixedFoveation=q),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=q)};let $=null;function k(q,W){if(h=W.getViewerPose(c||o),g=W,h!==null){const nt=h.views;m!==null&&(t.setRenderTargetFramebuffer(d,m.framebuffer),t.setRenderTarget(d));let pt=!1;nt.length!==b.cameras.length&&(b.cameras.length=0,pt=!0);for(let st=0;st<nt.length;st++){const St=nt[st];let Lt=null;if(m!==null)Lt=m.getViewport(St);else{const Pt=u.getViewSubImage(f,St);Lt=Pt.viewport,st===0&&(t.setRenderTargetTextures(d,Pt.colorTexture,f.ignoreDepthValues?void 0:Pt.depthStencilTexture),t.setRenderTarget(d))}let Mt=T[st];Mt===void 0&&(Mt=new Tn,Mt.layers.enable(st),Mt.viewport=new Ee,T[st]=Mt),Mt.matrix.fromArray(St.transform.matrix),Mt.matrix.decompose(Mt.position,Mt.quaternion,Mt.scale),Mt.projectionMatrix.fromArray(St.projectionMatrix),Mt.projectionMatrixInverse.copy(Mt.projectionMatrix).invert(),Mt.viewport.set(Lt.x,Lt.y,Lt.width,Lt.height),st===0&&(b.matrix.copy(Mt.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),pt===!0&&b.cameras.push(Mt)}}for(let nt=0;nt<_.length;nt++){const pt=x[nt],st=_[nt];pt!==null&&st!==void 0&&st.update(pt,W,c||o)}$&&$(q,W),W.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:W}),g=null}const j=new eu;j.setAnimationLoop(k),this.setAnimationLoop=function(q){$=q},this.dispose=function(){}}}function lg(i,t){function e(p,d){p.matrixAutoUpdate===!0&&p.updateMatrix(),d.value.copy(p.matrix)}function n(p,d){d.color.getRGB(p.fogColor.value,Jh(i)),d.isFog?(p.fogNear.value=d.near,p.fogFar.value=d.far):d.isFogExp2&&(p.fogDensity.value=d.density)}function s(p,d,_,x,M){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(p,d):d.isMeshToonMaterial?(r(p,d),u(p,d)):d.isMeshPhongMaterial?(r(p,d),h(p,d)):d.isMeshStandardMaterial?(r(p,d),f(p,d),d.isMeshPhysicalMaterial&&m(p,d,M)):d.isMeshMatcapMaterial?(r(p,d),g(p,d)):d.isMeshDepthMaterial?r(p,d):d.isMeshDistanceMaterial?(r(p,d),v(p,d)):d.isMeshNormalMaterial?r(p,d):d.isLineBasicMaterial?(o(p,d),d.isLineDashedMaterial&&a(p,d)):d.isPointsMaterial?l(p,d,_,x):d.isSpriteMaterial?c(p,d):d.isShadowMaterial?(p.color.value.copy(d.color),p.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(p,d){p.opacity.value=d.opacity,d.color&&p.diffuse.value.copy(d.color),d.emissive&&p.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(p.map.value=d.map,e(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,e(d.alphaMap,p.alphaMapTransform)),d.bumpMap&&(p.bumpMap.value=d.bumpMap,e(d.bumpMap,p.bumpMapTransform),p.bumpScale.value=d.bumpScale,d.side===1&&(p.bumpScale.value*=-1)),d.normalMap&&(p.normalMap.value=d.normalMap,e(d.normalMap,p.normalMapTransform),p.normalScale.value.copy(d.normalScale),d.side===1&&p.normalScale.value.negate()),d.displacementMap&&(p.displacementMap.value=d.displacementMap,e(d.displacementMap,p.displacementMapTransform),p.displacementScale.value=d.displacementScale,p.displacementBias.value=d.displacementBias),d.emissiveMap&&(p.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,p.emissiveMapTransform)),d.specularMap&&(p.specularMap.value=d.specularMap,e(d.specularMap,p.specularMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest);const _=t.get(d).envMap;if(_&&(p.envMap.value=_,p.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=d.reflectivity,p.ior.value=d.ior,p.refractionRatio.value=d.refractionRatio),d.lightMap){p.lightMap.value=d.lightMap;const x=i._useLegacyLights===!0?Math.PI:1;p.lightMapIntensity.value=d.lightMapIntensity*x,e(d.lightMap,p.lightMapTransform)}d.aoMap&&(p.aoMap.value=d.aoMap,p.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,p.aoMapTransform))}function o(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,d.map&&(p.map.value=d.map,e(d.map,p.mapTransform))}function a(p,d){p.dashSize.value=d.dashSize,p.totalSize.value=d.dashSize+d.gapSize,p.scale.value=d.scale}function l(p,d,_,x){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.size.value=d.size*_,p.scale.value=x*.5,d.map&&(p.map.value=d.map,e(d.map,p.uvTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,e(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function c(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.rotation.value=d.rotation,d.map&&(p.map.value=d.map,e(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,e(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function h(p,d){p.specular.value.copy(d.specular),p.shininess.value=Math.max(d.shininess,1e-4)}function u(p,d){d.gradientMap&&(p.gradientMap.value=d.gradientMap)}function f(p,d){p.metalness.value=d.metalness,d.metalnessMap&&(p.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,p.metalnessMapTransform)),p.roughness.value=d.roughness,d.roughnessMap&&(p.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,p.roughnessMapTransform)),t.get(d).envMap&&(p.envMapIntensity.value=d.envMapIntensity)}function m(p,d,_){p.ior.value=d.ior,d.sheen>0&&(p.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),p.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(p.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,p.sheenColorMapTransform)),d.sheenRoughnessMap&&(p.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,p.sheenRoughnessMapTransform))),d.clearcoat>0&&(p.clearcoat.value=d.clearcoat,p.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(p.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,p.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(p.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===1&&p.clearcoatNormalScale.value.negate())),d.iridescence>0&&(p.iridescence.value=d.iridescence,p.iridescenceIOR.value=d.iridescenceIOR,p.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(p.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,p.iridescenceMapTransform)),d.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),d.transmission>0&&(p.transmission.value=d.transmission,p.transmissionSamplerMap.value=_.texture,p.transmissionSamplerSize.value.set(_.width,_.height),d.transmissionMap&&(p.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,p.transmissionMapTransform)),p.thickness.value=d.thickness,d.thicknessMap&&(p.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=d.attenuationDistance,p.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(p.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(p.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=d.specularIntensity,p.specularColor.value.copy(d.specularColor),d.specularColorMap&&(p.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,p.specularColorMapTransform)),d.specularIntensityMap&&(p.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,d){d.matcap&&(p.matcap.value=d.matcap)}function v(p,d){const _=t.get(d).light;p.referencePosition.value.setFromMatrixPosition(_.matrixWorld),p.nearDistance.value=_.shadow.camera.near,p.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function hg(i,t,e,n){let s={},r={},o=[];const a=e.isWebGL2?i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(_,x){const M=x.program;n.uniformBlockBinding(_,M)}function c(_,x){let M=s[_.id];M===void 0&&(g(_),M=h(_),s[_.id]=M,_.addEventListener("dispose",p));const y=x.program;n.updateUBOMapping(_,y);const S=t.render.frame;r[_.id]!==S&&(f(_),r[_.id]=S)}function h(_){const x=u();_.__bindingPointIndex=x;const M=i.createBuffer(),y=_.__size,S=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,y,S),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,x,M),M}function u(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(_){const x=s[_.id],M=_.uniforms,y=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let S=0,w=M.length;S<w;S++){const T=Array.isArray(M[S])?M[S]:[M[S]];for(let b=0,E=T.length;b<E;b++){const P=T[b];if(m(P,S,b,y)===!0){const B=P.__offset,Y=Array.isArray(P.value)?P.value:[P.value];let U=0;for(let D=0;D<Y.length;D++){const F=Y[D],I=v(F);typeof F=="number"||typeof F=="boolean"?(P.__data[0]=F,i.bufferSubData(i.UNIFORM_BUFFER,B+U,P.__data)):F.isMatrix3?(P.__data[0]=F.elements[0],P.__data[1]=F.elements[1],P.__data[2]=F.elements[2],P.__data[3]=0,P.__data[4]=F.elements[3],P.__data[5]=F.elements[4],P.__data[6]=F.elements[5],P.__data[7]=0,P.__data[8]=F.elements[6],P.__data[9]=F.elements[7],P.__data[10]=F.elements[8],P.__data[11]=0):(F.toArray(P.__data,U),U+=I.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,B,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(_,x,M,y){const S=_.value,w=x+"_"+M;if(y[w]===void 0)return typeof S=="number"||typeof S=="boolean"?y[w]=S:y[w]=S.clone(),!0;{const T=y[w];if(typeof S=="number"||typeof S=="boolean"){if(T!==S)return y[w]=S,!0}else if(T.equals(S)===!1)return T.copy(S),!0}return!1}function g(_){const x=_.uniforms;let M=0;const y=16;for(let w=0,T=x.length;w<T;w++){const b=Array.isArray(x[w])?x[w]:[x[w]];for(let E=0,P=b.length;E<P;E++){const B=b[E],Y=Array.isArray(B.value)?B.value:[B.value];for(let U=0,D=Y.length;U<D;U++){const F=Y[U],I=v(F),H=M%y;H!==0&&y-H<I.boundary&&(M+=y-H),B.__data=new Float32Array(I.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=M,M+=I.storage}}}const S=M%y;return S>0&&(M+=y-S),_.__size=M,_.__cache={},this}function v(_){const x={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(x.boundary=4,x.storage=4):_.isVector2?(x.boundary=8,x.storage=8):_.isVector3||_.isColor?(x.boundary=16,x.storage=12):_.isVector4?(x.boundary=16,x.storage=16):_.isMatrix3?(x.boundary=48,x.storage=48):_.isMatrix4?(x.boundary=64,x.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),x}function p(_){const x=_.target;x.removeEventListener("dispose",p);const M=o.indexOf(x.__bindingPointIndex);o.splice(M,1),i.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function d(){for(const _ in s)i.deleteBuffer(s[_]);o=[],s={},r={}}return{bind:l,update:c,dispose:d}}class lu{constructor(t={}){const{canvas:e=af(),context:n=null,depth:s=!0,stencil:r=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=t;this.isWebGLRenderer=!0;let f;n!==null?f=n.getContextAttributes().alpha:f=o;const m=new Uint32Array(4),g=new Int32Array(4);let v=null,p=null;const d=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ie,this._useLegacyLights=!1,this.toneMapping=0,this.toneMappingExposure=1;const x=this;let M=!1,y=0,S=0,w=null,T=-1,b=null;const E=new Ee,P=new Ee;let B=null;const Y=new qt(0);let U=0,D=e.width,F=e.height,I=1,H=null,N=null;const $=new Ee(0,0,D,F),k=new Ee(0,0,D,F);let j=!1;const q=new $o;let W=!1,nt=!1,pt=null;const st=new Ot,St=new _t,Lt=new C,Mt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Pt(){return w===null?I:1}let z=n;function mt(L,X){for(let K=0;K<L.length;K++){const J=L[K],Z=e.getContext(J,X);if(Z!==null)return Z}return null}try{const L={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Lc}`),e.addEventListener("webglcontextlost",ot,!1),e.addEventListener("webglcontextrestored",O,!1),e.addEventListener("webglcontextcreationerror",ut,!1),z===null){const X=["webgl2","webgl","experimental-webgl"];if(x.isWebGL1Renderer===!0&&X.shift(),z=mt(X,L),z===null)throw mt(X)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&z instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),z.getShaderPrecisionFormat===void 0&&(z.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(L){throw console.error("THREE.WebGLRenderer: "+L.message),L}let tt,vt,et,Gt,At,R,A,V,ht,at,rt,It,yt,Rt,Wt,$t,ft,fe,Tt,Ft,zt,bt,Ct,Kt;function xe(){tt=new yp(z),vt=new mp(z,tt,t),tt.init(vt),bt=new rg(z,tt,vt),et=new ig(z,tt,vt),Gt=new wp(z),At=new Wm,R=new sg(z,tt,et,At,vt,bt,Gt),A=new vp(x),V=new Mp(x),ht=new Df(z,vt),Ct=new dp(z,tt,ht,vt),at=new bp(z,ht,Gt,Ct),rt=new Rp(z,at,ht,Gt),Tt=new Ap(z,vt,R),$t=new gp(At),It=new Vm(x,A,V,tt,vt,Ct,$t),yt=new lg(x,At),Rt=new Xm,Wt=new Jm(tt,vt),fe=new fp(x,A,V,et,rt,f,l),ft=new ng(x,rt,vt),Kt=new hg(z,Gt,vt,et),Ft=new pp(z,tt,Gt,vt),zt=new Sp(z,tt,Gt,vt),Gt.programs=It.programs,x.capabilities=vt,x.extensions=tt,x.properties=At,x.renderLists=Rt,x.shadowMap=ft,x.state=et,x.info=Gt}xe();const kt=new cg(x,z);this.xr=kt,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){const L=tt.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){const L=tt.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return I},this.setPixelRatio=function(L){L!==void 0&&(I=L,this.setSize(D,F,!1))},this.getSize=function(L){return L.set(D,F)},this.setSize=function(L,X,K=!0){if(kt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}D=L,F=X,e.width=Math.floor(L*I),e.height=Math.floor(X*I),K===!0&&(e.style.width=L+"px",e.style.height=X+"px"),this.setViewport(0,0,L,X)},this.getDrawingBufferSize=function(L){return L.set(D*I,F*I).floor()},this.setDrawingBufferSize=function(L,X,K){D=L,F=X,I=K,e.width=Math.floor(L*K),e.height=Math.floor(X*K),this.setViewport(0,0,L,X)},this.getCurrentViewport=function(L){return L.copy(E)},this.getViewport=function(L){return L.copy($)},this.setViewport=function(L,X,K,J){L.isVector4?$.set(L.x,L.y,L.z,L.w):$.set(L,X,K,J),et.viewport(E.copy($).multiplyScalar(I).floor())},this.getScissor=function(L){return L.copy(k)},this.setScissor=function(L,X,K,J){L.isVector4?k.set(L.x,L.y,L.z,L.w):k.set(L,X,K,J),et.scissor(P.copy(k).multiplyScalar(I).floor())},this.getScissorTest=function(){return j},this.setScissorTest=function(L){et.setScissorTest(j=L)},this.setOpaqueSort=function(L){H=L},this.setTransparentSort=function(L){N=L},this.getClearColor=function(L){return L.copy(fe.getClearColor())},this.setClearColor=function(){fe.setClearColor.apply(fe,arguments)},this.getClearAlpha=function(){return fe.getClearAlpha()},this.setClearAlpha=function(){fe.setClearAlpha.apply(fe,arguments)},this.clear=function(L=!0,X=!0,K=!0){let J=0;if(L){let Z=!1;if(w!==null){const Ut=w.texture.format;Z=Ut===1033||Ut===1031||Ut===1029}if(Z){const Ut=w.texture.type,Vt=Ut===1009||Ut===1014||Ut===1012||Ut===1020||Ut===1017||Ut===1018,Xt=fe.getClearColor(),Jt=fe.getClearAlpha(),ie=Xt.r,ee=Xt.g,ne=Xt.b;Vt?(m[0]=ie,m[1]=ee,m[2]=ne,m[3]=Jt,z.clearBufferuiv(z.COLOR,0,m)):(g[0]=ie,g[1]=ee,g[2]=ne,g[3]=Jt,z.clearBufferiv(z.COLOR,0,g))}else J|=z.COLOR_BUFFER_BIT}X&&(J|=z.DEPTH_BUFFER_BIT),K&&(J|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ot,!1),e.removeEventListener("webglcontextrestored",O,!1),e.removeEventListener("webglcontextcreationerror",ut,!1),Rt.dispose(),Wt.dispose(),At.dispose(),A.dispose(),V.dispose(),rt.dispose(),Ct.dispose(),Kt.dispose(),It.dispose(),kt.dispose(),kt.removeEventListener("sessionstart",be),kt.removeEventListener("sessionend",de),pt&&(pt.dispose(),pt=null),pe.stop()};function ot(L){L.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function O(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;const L=Gt.autoReset,X=ft.enabled,K=ft.autoUpdate,J=ft.needsUpdate,Z=ft.type;xe(),Gt.autoReset=L,ft.enabled=X,ft.autoUpdate=K,ft.needsUpdate=J,ft.type=Z}function ut(L){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function ct(L){const X=L.target;X.removeEventListener("dispose",ct),Ht(X)}function Ht(L){Bt(L),At.remove(L)}function Bt(L){const X=At.get(L).programs;X!==void 0&&(X.forEach(function(K){It.releaseProgram(K)}),L.isShaderMaterial&&It.releaseShaderCache(L))}this.renderBufferDirect=function(L,X,K,J,Z,Ut){X===null&&(X=Mt);const Vt=Z.isMesh&&Z.matrixWorld.determinant()<0,Xt=tf(L,X,K,J,Z);et.setMaterial(J,Vt);let Jt=K.index,ie=1;if(J.wireframe===!0){if(Jt=at.getWireframeAttribute(K),Jt===void 0)return;ie=2}const ee=K.drawRange,ne=K.attributes.position;let Oe=ee.start*ie,Pn=(ee.start+ee.count)*ie;Ut!==null&&(Oe=Math.max(Oe,Ut.start*ie),Pn=Math.min(Pn,(Ut.start+Ut.count)*ie)),Jt!==null?(Oe=Math.max(Oe,0),Pn=Math.min(Pn,Jt.count)):ne!=null&&(Oe=Math.max(Oe,0),Pn=Math.min(Pn,ne.count));const Ke=Pn-Oe;if(Ke<0||Ke===1/0)return;Ct.setup(Z,J,Xt,K,Jt);let mi,De=Ft;if(Jt!==null&&(mi=ht.get(Jt),De=zt,De.setIndex(mi)),Z.isMesh)J.wireframe===!0?(et.setLineWidth(J.wireframeLinewidth*Pt()),De.setMode(z.LINES)):De.setMode(z.TRIANGLES);else if(Z.isLine){let re=J.linewidth;re===void 0&&(re=1),et.setLineWidth(re*Pt()),Z.isLineSegments?De.setMode(z.LINES):Z.isLineLoop?De.setMode(z.LINE_LOOP):De.setMode(z.LINE_STRIP)}else Z.isPoints?De.setMode(z.POINTS):Z.isSprite&&De.setMode(z.TRIANGLES);if(Z.isBatchedMesh)De.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else if(Z.isInstancedMesh)De.renderInstances(Oe,Ke,Z.count);else if(K.isInstancedBufferGeometry){const re=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,ra=Math.min(K.instanceCount,re);De.renderInstances(Oe,Ke,ra)}else De.render(Oe,Ke)};function le(L,X,K){L.transparent===!0&&L.side===2&&L.forceSinglePass===!1?(L.side=1,L.needsUpdate=!0,Ir(L,X,K),L.side=0,L.needsUpdate=!0,Ir(L,X,K),L.side=2):Ir(L,X,K)}this.compile=function(L,X,K=null){K===null&&(K=L),p=Wt.get(K),p.init(),_.push(p),K.traverseVisible(function(Z){Z.isLight&&Z.layers.test(X.layers)&&(p.pushLight(Z),Z.castShadow&&p.pushShadow(Z))}),L!==K&&L.traverseVisible(function(Z){Z.isLight&&Z.layers.test(X.layers)&&(p.pushLight(Z),Z.castShadow&&p.pushShadow(Z))}),p.setupLights(x._useLegacyLights);const J=new Set;return L.traverse(function(Z){const Ut=Z.material;if(Ut)if(Array.isArray(Ut))for(let Vt=0;Vt<Ut.length;Vt++){const Xt=Ut[Vt];le(Xt,K,Z),J.add(Xt)}else le(Ut,K,Z),J.add(Ut)}),_.pop(),p=null,J},this.compileAsync=function(L,X,K=null){const J=this.compile(L,X,K);return new Promise(Z=>{function Ut(){if(J.forEach(function(Vt){At.get(Vt).currentProgram.isReady()&&J.delete(Vt)}),J.size===0){Z(L);return}setTimeout(Ut,10)}tt.get("KHR_parallel_shader_compile")!==null?Ut():setTimeout(Ut,10)})};let he=null;function Ae(L){he&&he(L)}function be(){pe.stop()}function de(){pe.start()}const pe=new eu;pe.setAnimationLoop(Ae),typeof self<"u"&&pe.setContext(self),this.setAnimationLoop=function(L){he=L,kt.setAnimationLoop(L),L===null?pe.stop():pe.start()},kt.addEventListener("sessionstart",be),kt.addEventListener("sessionend",de),this.render=function(L,X){if(X!==void 0&&X.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),kt.enabled===!0&&kt.isPresenting===!0&&(kt.cameraAutoUpdate===!0&&kt.updateCamera(X),X=kt.getCamera()),L.isScene===!0&&L.onBeforeRender(x,L,X,w),p=Wt.get(L,_.length),p.init(),_.push(p),st.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),q.setFromProjectionMatrix(st),nt=this.localClippingEnabled,W=$t.init(this.clippingPlanes,nt),v=Rt.get(L,d.length),v.init(),d.push(v),Bn(L,X,0,x.sortObjects),v.finish(),x.sortObjects===!0&&v.sort(H,N),this.info.render.frame++,W===!0&&$t.beginShadows();const K=p.state.shadowsArray;if(ft.render(K,L,X),W===!0&&$t.endShadows(),this.info.autoReset===!0&&this.info.reset(),fe.render(v,L),p.setupLights(x._useLegacyLights),X.isArrayCamera){const J=X.cameras;for(let Z=0,Ut=J.length;Z<Ut;Z++){const Vt=J[Z];el(v,L,Vt,Vt.viewport)}}else el(v,L,X);w!==null&&(R.updateMultisampleRenderTarget(w),R.updateRenderTargetMipmap(w)),L.isScene===!0&&L.onAfterRender(x,L,X),Ct.resetDefaultState(),T=-1,b=null,_.pop(),_.length>0?p=_[_.length-1]:p=null,d.pop(),d.length>0?v=d[d.length-1]:v=null};function Bn(L,X,K,J){if(L.visible===!1)return;if(L.layers.test(X.layers)){if(L.isGroup)K=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(X);else if(L.isLight)p.pushLight(L),L.castShadow&&p.pushShadow(L);else if(L.isSprite){if(!L.frustumCulled||q.intersectsSprite(L)){J&&Lt.setFromMatrixPosition(L.matrixWorld).applyMatrix4(st);const Vt=rt.update(L),Xt=L.material;Xt.visible&&v.push(L,Vt,Xt,K,Lt.z,null)}}else if((L.isMesh||L.isLine||L.isPoints)&&(!L.frustumCulled||q.intersectsObject(L))){const Vt=rt.update(L),Xt=L.material;if(J&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),Lt.copy(L.boundingSphere.center)):(Vt.boundingSphere===null&&Vt.computeBoundingSphere(),Lt.copy(Vt.boundingSphere.center)),Lt.applyMatrix4(L.matrixWorld).applyMatrix4(st)),Array.isArray(Xt)){const Jt=Vt.groups;for(let ie=0,ee=Jt.length;ie<ee;ie++){const ne=Jt[ie],Oe=Xt[ne.materialIndex];Oe&&Oe.visible&&v.push(L,Vt,Oe,K,Lt.z,ne)}}else Xt.visible&&v.push(L,Vt,Xt,K,Lt.z,null)}}const Ut=L.children;for(let Vt=0,Xt=Ut.length;Vt<Xt;Vt++)Bn(Ut[Vt],X,K,J)}function el(L,X,K,J){const Z=L.opaque,Ut=L.transmissive,Vt=L.transparent;p.setupLightsView(K),W===!0&&$t.setGlobalState(x.clippingPlanes,K),Ut.length>0&&Qu(Z,Ut,X,K),J&&et.viewport(E.copy(J)),Z.length>0&&zr(Z,X,K),Ut.length>0&&zr(Ut,X,K),Vt.length>0&&zr(Vt,X,K),et.buffers.depth.setTest(!0),et.buffers.depth.setMask(!0),et.buffers.color.setMask(!0),et.setPolygonOffset(!1)}function Qu(L,X,K,J){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;const Ut=vt.isWebGL2;pt===null&&(pt=new Qn(1,1,{generateMipmaps:!0,type:tt.has("EXT_color_buffer_half_float")?1016:1009,minFilter:1008,samples:Ut?4:0})),x.getDrawingBufferSize(St),Ut?pt.setSize(St.x,St.y):pt.setSize(lc(St.x),lc(St.y));const Vt=x.getRenderTarget();x.setRenderTarget(pt),x.getClearColor(Y),U=x.getClearAlpha(),U<1&&x.setClearColor(16777215,.5),x.clear();const Xt=x.toneMapping;x.toneMapping=0,zr(L,K,J),R.updateMultisampleRenderTarget(pt),R.updateRenderTargetMipmap(pt);let Jt=!1;for(let ie=0,ee=X.length;ie<ee;ie++){const ne=X[ie],Oe=ne.object,Pn=ne.geometry,Ke=ne.material,mi=ne.group;if(Ke.side===2&&Oe.layers.test(J.layers)){const De=Ke.side;Ke.side=1,Ke.needsUpdate=!0,nl(Oe,K,J,Pn,Ke,mi),Ke.side=De,Ke.needsUpdate=!0,Jt=!0}}Jt===!0&&(R.updateMultisampleRenderTarget(pt),R.updateRenderTargetMipmap(pt)),x.setRenderTarget(Vt),x.setClearColor(Y,U),x.toneMapping=Xt}function zr(L,X,K){const J=X.isScene===!0?X.overrideMaterial:null;for(let Z=0,Ut=L.length;Z<Ut;Z++){const Vt=L[Z],Xt=Vt.object,Jt=Vt.geometry,ie=J===null?Vt.material:J,ee=Vt.group;Xt.layers.test(K.layers)&&nl(Xt,X,K,Jt,ie,ee)}}function nl(L,X,K,J,Z,Ut){L.onBeforeRender(x,X,K,J,Z,Ut),L.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),Z.onBeforeRender(x,X,K,J,L,Ut),Z.transparent===!0&&Z.side===2&&Z.forceSinglePass===!1?(Z.side=1,Z.needsUpdate=!0,x.renderBufferDirect(K,X,J,Z,L,Ut),Z.side=0,Z.needsUpdate=!0,x.renderBufferDirect(K,X,J,Z,L,Ut),Z.side=2):x.renderBufferDirect(K,X,J,Z,L,Ut),L.onAfterRender(x,X,K,J,Z,Ut)}function Ir(L,X,K){X.isScene!==!0&&(X=Mt);const J=At.get(L),Z=p.state.lights,Ut=p.state.shadowsArray,Vt=Z.state.version,Xt=It.getParameters(L,Z.state,Ut,X,K),Jt=It.getProgramCacheKey(Xt);let ie=J.programs;J.environment=L.isMeshStandardMaterial?X.environment:null,J.fog=X.fog,J.envMap=(L.isMeshStandardMaterial?V:A).get(L.envMap||J.environment),ie===void 0&&(L.addEventListener("dispose",ct),ie=new Map,J.programs=ie);let ee=ie.get(Jt);if(ee!==void 0){if(J.currentProgram===ee&&J.lightsStateVersion===Vt)return sl(L,Xt),ee}else Xt.uniforms=It.getUniforms(L),L.onBuild(K,Xt,x),L.onBeforeCompile(Xt,x),ee=It.acquireProgram(Xt,Jt),ie.set(Jt,ee),J.uniforms=Xt.uniforms;const ne=J.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(ne.clippingPlanes=$t.uniform),sl(L,Xt),J.needsLights=nf(L),J.lightsStateVersion=Vt,J.needsLights&&(ne.ambientLightColor.value=Z.state.ambient,ne.lightProbe.value=Z.state.probe,ne.directionalLights.value=Z.state.directional,ne.directionalLightShadows.value=Z.state.directionalShadow,ne.spotLights.value=Z.state.spot,ne.spotLightShadows.value=Z.state.spotShadow,ne.rectAreaLights.value=Z.state.rectArea,ne.ltc_1.value=Z.state.rectAreaLTC1,ne.ltc_2.value=Z.state.rectAreaLTC2,ne.pointLights.value=Z.state.point,ne.pointLightShadows.value=Z.state.pointShadow,ne.hemisphereLights.value=Z.state.hemi,ne.directionalShadowMap.value=Z.state.directionalShadowMap,ne.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,ne.spotShadowMap.value=Z.state.spotShadowMap,ne.spotLightMatrix.value=Z.state.spotLightMatrix,ne.spotLightMap.value=Z.state.spotLightMap,ne.pointShadowMap.value=Z.state.pointShadowMap,ne.pointShadowMatrix.value=Z.state.pointShadowMatrix),J.currentProgram=ee,J.uniformsList=null,ee}function il(L){if(L.uniformsList===null){const X=L.currentProgram.getUniforms();L.uniformsList=Ro.seqWithValue(X.seq,L.uniforms)}return L.uniformsList}function sl(L,X){const K=At.get(L);K.outputColorSpace=X.outputColorSpace,K.batching=X.batching,K.instancing=X.instancing,K.instancingColor=X.instancingColor,K.skinning=X.skinning,K.morphTargets=X.morphTargets,K.morphNormals=X.morphNormals,K.morphColors=X.morphColors,K.morphTargetsCount=X.morphTargetsCount,K.numClippingPlanes=X.numClippingPlanes,K.numIntersection=X.numClipIntersection,K.vertexAlphas=X.vertexAlphas,K.vertexTangents=X.vertexTangents,K.toneMapping=X.toneMapping}function tf(L,X,K,J,Z){X.isScene!==!0&&(X=Mt),R.resetTextureUnits();const Ut=X.fog,Vt=J.isMeshStandardMaterial?X.environment:null,Xt=w===null?x.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:Ai,Jt=(J.isMeshStandardMaterial?V:A).get(J.envMap||Vt),ie=J.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,ee=!!K.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),ne=!!K.morphAttributes.position,Oe=!!K.morphAttributes.normal,Pn=!!K.morphAttributes.color;let Ke=0;J.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(Ke=x.toneMapping);const mi=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,De=mi!==void 0?mi.length:0,re=At.get(J),ra=p.state.lights;if(W===!0&&(nt===!0||L!==b)){const kn=L===b&&J.id===T;$t.setState(J,L,kn)}let Ue=!1;J.version===re.__version?(re.needsLights&&re.lightsStateVersion!==ra.state.version||re.outputColorSpace!==Xt||Z.isBatchedMesh&&re.batching===!1||!Z.isBatchedMesh&&re.batching===!0||Z.isInstancedMesh&&re.instancing===!1||!Z.isInstancedMesh&&re.instancing===!0||Z.isSkinnedMesh&&re.skinning===!1||!Z.isSkinnedMesh&&re.skinning===!0||Z.isInstancedMesh&&re.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&re.instancingColor===!1&&Z.instanceColor!==null||re.envMap!==Jt||J.fog===!0&&re.fog!==Ut||re.numClippingPlanes!==void 0&&(re.numClippingPlanes!==$t.numPlanes||re.numIntersection!==$t.numIntersection)||re.vertexAlphas!==ie||re.vertexTangents!==ee||re.morphTargets!==ne||re.morphNormals!==Oe||re.morphColors!==Pn||re.toneMapping!==Ke||vt.isWebGL2===!0&&re.morphTargetsCount!==De)&&(Ue=!0):(Ue=!0,re.__version=J.version);let qi=re.currentProgram;Ue===!0&&(qi=Ir(J,X,Z));let rl=!1,nr=!1,oa=!1;const ln=qi.getUniforms(),Xi=re.uniforms;if(et.useProgram(qi.program)&&(rl=!0,nr=!0,oa=!0),J.id!==T&&(T=J.id,nr=!0),rl||b!==L){ln.setValue(z,"projectionMatrix",L.projectionMatrix),ln.setValue(z,"viewMatrix",L.matrixWorldInverse);const kn=ln.map.cameraPosition;kn!==void 0&&kn.setValue(z,Lt.setFromMatrixPosition(L.matrixWorld)),vt.logarithmicDepthBuffer&&ln.setValue(z,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&ln.setValue(z,"isOrthographic",L.isOrthographicCamera===!0),b!==L&&(b=L,nr=!0,oa=!0)}if(Z.isSkinnedMesh){ln.setOptional(z,Z,"bindMatrix"),ln.setOptional(z,Z,"bindMatrixInverse");const kn=Z.skeleton;kn&&(vt.floatVertexTextures?(kn.boneTexture===null&&kn.computeBoneTexture(),ln.setValue(z,"boneTexture",kn.boneTexture,R)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}Z.isBatchedMesh&&(ln.setOptional(z,Z,"batchingTexture"),ln.setValue(z,"batchingTexture",Z._matricesTexture,R));const aa=K.morphAttributes;if((aa.position!==void 0||aa.normal!==void 0||aa.color!==void 0&&vt.isWebGL2===!0)&&Tt.update(Z,K,qi),(nr||re.receiveShadow!==Z.receiveShadow)&&(re.receiveShadow=Z.receiveShadow,ln.setValue(z,"receiveShadow",Z.receiveShadow)),J.isMeshGouraudMaterial&&J.envMap!==null&&(Xi.envMap.value=Jt,Xi.flipEnvMap.value=Jt.isCubeTexture&&Jt.isRenderTargetTexture===!1?-1:1),nr&&(ln.setValue(z,"toneMappingExposure",x.toneMappingExposure),re.needsLights&&ef(Xi,oa),Ut&&J.fog===!0&&yt.refreshFogUniforms(Xi,Ut),yt.refreshMaterialUniforms(Xi,J,I,F,pt),Ro.upload(z,il(re),Xi,R)),J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(Ro.upload(z,il(re),Xi,R),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&ln.setValue(z,"center",Z.center),ln.setValue(z,"modelViewMatrix",Z.modelViewMatrix),ln.setValue(z,"normalMatrix",Z.normalMatrix),ln.setValue(z,"modelMatrix",Z.matrixWorld),J.isShaderMaterial||J.isRawShaderMaterial){const kn=J.uniformsGroups;for(let ca=0,sf=kn.length;ca<sf;ca++)if(vt.isWebGL2){const ol=kn[ca];Kt.update(ol,qi),Kt.bind(ol,qi)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return qi}function ef(L,X){L.ambientLightColor.needsUpdate=X,L.lightProbe.needsUpdate=X,L.directionalLights.needsUpdate=X,L.directionalLightShadows.needsUpdate=X,L.pointLights.needsUpdate=X,L.pointLightShadows.needsUpdate=X,L.spotLights.needsUpdate=X,L.spotLightShadows.needsUpdate=X,L.rectAreaLights.needsUpdate=X,L.hemisphereLights.needsUpdate=X}function nf(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return y},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(L,X,K){At.get(L.texture).__webglTexture=X,At.get(L.depthTexture).__webglTexture=K;const J=At.get(L);J.__hasExternalTextures=!0,J.__hasExternalTextures&&(J.__autoAllocateDepthBuffer=K===void 0,J.__autoAllocateDepthBuffer||tt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),J.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(L,X){const K=At.get(L);K.__webglFramebuffer=X,K.__useDefaultFramebuffer=X===void 0},this.setRenderTarget=function(L,X=0,K=0){w=L,y=X,S=K;let J=!0,Z=null,Ut=!1,Vt=!1;if(L){const Jt=At.get(L);Jt.__useDefaultFramebuffer!==void 0?(et.bindFramebuffer(z.FRAMEBUFFER,null),J=!1):Jt.__webglFramebuffer===void 0?R.setupRenderTarget(L):Jt.__hasExternalTextures&&R.rebindTextures(L,At.get(L.texture).__webglTexture,At.get(L.depthTexture).__webglTexture);const ie=L.texture;(ie.isData3DTexture||ie.isDataArrayTexture||ie.isCompressedArrayTexture)&&(Vt=!0);const ee=At.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(ee[X])?Z=ee[X][K]:Z=ee[X],Ut=!0):vt.isWebGL2&&L.samples>0&&R.useMultisampledRTT(L)===!1?Z=At.get(L).__webglMultisampledFramebuffer:Array.isArray(ee)?Z=ee[K]:Z=ee,E.copy(L.viewport),P.copy(L.scissor),B=L.scissorTest}else E.copy($).multiplyScalar(I).floor(),P.copy(k).multiplyScalar(I).floor(),B=j;if(et.bindFramebuffer(z.FRAMEBUFFER,Z)&&vt.drawBuffers&&J&&et.drawBuffers(L,Z),et.viewport(E),et.scissor(P),et.setScissorTest(B),Ut){const Jt=At.get(L.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+X,Jt.__webglTexture,K)}else if(Vt){const Jt=At.get(L.texture),ie=X||0;z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,Jt.__webglTexture,K||0,ie)}T=-1},this.readRenderTargetPixels=function(L,X,K,J,Z,Ut,Vt){if(!(L&&L.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Xt=At.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Vt!==void 0&&(Xt=Xt[Vt]),Xt){et.bindFramebuffer(z.FRAMEBUFFER,Xt);try{const Jt=L.texture,ie=Jt.format,ee=Jt.type;if(ie!==1023&&bt.convert(ie)!==z.getParameter(z.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}const ne=ee===1016&&(tt.has("EXT_color_buffer_half_float")||vt.isWebGL2&&tt.has("EXT_color_buffer_float"));if(ee!==1009&&bt.convert(ee)!==z.getParameter(z.IMPLEMENTATION_COLOR_READ_TYPE)&&!(ee===1015&&(vt.isWebGL2||tt.has("OES_texture_float")||tt.has("WEBGL_color_buffer_float")))&&!ne){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=L.width-J&&K>=0&&K<=L.height-Z&&z.readPixels(X,K,J,Z,bt.convert(ie),bt.convert(ee),Ut)}finally{const Jt=w!==null?At.get(w).__webglFramebuffer:null;et.bindFramebuffer(z.FRAMEBUFFER,Jt)}}},this.copyFramebufferToTexture=function(L,X,K=0){const J=Math.pow(2,-K),Z=Math.floor(X.image.width*J),Ut=Math.floor(X.image.height*J);R.setTexture2D(X,0),z.copyTexSubImage2D(z.TEXTURE_2D,K,0,0,L.x,L.y,Z,Ut),et.unbindTexture()},this.copyTextureToTexture=function(L,X,K,J=0){const Z=X.image.width,Ut=X.image.height,Vt=bt.convert(K.format),Xt=bt.convert(K.type);R.setTexture2D(K,0),z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,K.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,K.unpackAlignment),X.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,J,L.x,L.y,Z,Ut,Vt,Xt,X.image.data):X.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,J,L.x,L.y,X.mipmaps[0].width,X.mipmaps[0].height,Vt,X.mipmaps[0].data):z.texSubImage2D(z.TEXTURE_2D,J,L.x,L.y,Vt,Xt,X.image),J===0&&K.generateMipmaps&&z.generateMipmap(z.TEXTURE_2D),et.unbindTexture()},this.copyTextureToTexture3D=function(L,X,K,J,Z=0){if(x.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}const Ut=L.max.x-L.min.x+1,Vt=L.max.y-L.min.y+1,Xt=L.max.z-L.min.z+1,Jt=bt.convert(J.format),ie=bt.convert(J.type);let ee;if(J.isData3DTexture)R.setTexture3D(J,0),ee=z.TEXTURE_3D;else if(J.isDataArrayTexture||J.isCompressedArrayTexture)R.setTexture2DArray(J,0),ee=z.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,J.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,J.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,J.unpackAlignment);const ne=z.getParameter(z.UNPACK_ROW_LENGTH),Oe=z.getParameter(z.UNPACK_IMAGE_HEIGHT),Pn=z.getParameter(z.UNPACK_SKIP_PIXELS),Ke=z.getParameter(z.UNPACK_SKIP_ROWS),mi=z.getParameter(z.UNPACK_SKIP_IMAGES),De=K.isCompressedTexture?K.mipmaps[Z]:K.image;z.pixelStorei(z.UNPACK_ROW_LENGTH,De.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,De.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,L.min.x),z.pixelStorei(z.UNPACK_SKIP_ROWS,L.min.y),z.pixelStorei(z.UNPACK_SKIP_IMAGES,L.min.z),K.isDataTexture||K.isData3DTexture?z.texSubImage3D(ee,Z,X.x,X.y,X.z,Ut,Vt,Xt,Jt,ie,De.data):K.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),z.compressedTexSubImage3D(ee,Z,X.x,X.y,X.z,Ut,Vt,Xt,Jt,De.data)):z.texSubImage3D(ee,Z,X.x,X.y,X.z,Ut,Vt,Xt,Jt,ie,De),z.pixelStorei(z.UNPACK_ROW_LENGTH,ne),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Oe),z.pixelStorei(z.UNPACK_SKIP_PIXELS,Pn),z.pixelStorei(z.UNPACK_SKIP_ROWS,Ke),z.pixelStorei(z.UNPACK_SKIP_IMAGES,mi),Z===0&&J.generateMipmaps&&z.generateMipmap(ee),et.unbindTexture()},this.initTexture=function(L){L.isCubeTexture?R.setTextureCube(L,0):L.isData3DTexture?R.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?R.setTexture2DArray(L,0):R.setTexture2D(L,0),et.unbindTexture()},this.resetState=function(){y=0,S=0,w=null,et.reset(),Ct.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return 2e3}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=t===Pc?"display-p3":"srgb",e.unpackColorSpace=ye.workingColorSpace===Yo?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===Ie?3001:3e3}set outputEncoding(t){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=t===3001?Ie:Ai}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}}class ug extends lu{}ug.prototype.isWebGL1Renderer=!0;class zc{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new qt(t),this.density=e}clone(){return new zc(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class wr extends $e{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e}}const Yl=new C,$l=new Ee,jl=new Ee,fg=new C,Zl=new Ot,ro=new C,Ua=new Ri,Kl=new Ot,za=new Fc;class Jl extends ce{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=al,this.bindMatrix=new Ot,this.bindMatrixInverse=new Ot,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Wi),this.boundingBox.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,ro),this.boundingBox.expandByPoint(ro)}computeBoundingSphere(){const t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Ri),this.boundingSphere.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,ro),this.boundingSphere.expandByPoint(ro)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){const n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ua.copy(this.boundingSphere),Ua.applyMatrix4(s),t.ray.intersectsSphere(Ua)!==!1&&(Kl.copy(s).invert(),za.copy(t.ray).applyMatrix4(Kl),!(this.boundingBox!==null&&za.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,za)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const t=new Ee,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);const r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===al?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===rf?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){const n=this.skeleton,s=this.geometry;$l.fromBufferAttribute(s.attributes.skinIndex,t),jl.fromBufferAttribute(s.attributes.skinWeight,t),Yl.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){const o=jl.getComponent(r);if(o!==0){const a=$l.getComponent(r);Zl.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(fg.copy(Yl).applyMatrix4(Zl),o)}}return e.applyMatrix4(this.bindMatrixInverse)}boneTransform(t,e){return console.warn("THREE.SkinnedMesh: .boneTransform() was renamed to .applyBoneTransform() in r151."),this.applyBoneTransform(t,e)}}class hu extends $e{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Qs extends dn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=1003,h=1003,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Ql=new Ot,dg=new Ot;class Ic{constructor(t=[],e=[]){this.uuid=ps(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Ot)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){const n=new Ot;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=t.length;r<o;r++){const a=t[r]?t[r].matrixWorld:dg;Ql.multiplyMatrices(a,e[r]),Ql.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new Ic(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);const e=new Float32Array(t*t*4);e.set(this.boneMatrices);const n=new Qs(e,t,t,1023,1015);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){const s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){const r=t.bones[n];let o=e[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new hu),this.bones.push(o),this.boneInverses.push(new Ot().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){const t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;const e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){const o=e[s];t.bones.push(o.uuid);const a=n[s];t.boneInverses.push(a.toArray())}return t}}class us extends oe{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Fs=new Ot,th=new Ot,oo=[],eh=new Wi,pg=new Ot,cr=new ce,lr=new Ri;class cs extends ce{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new us(new Float32Array(n*16),16),this.instanceColor=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,pg)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Wi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Fs),eh.copy(t.boundingBox).applyMatrix4(Fs),this.boundingBox.union(eh)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ri),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Fs),lr.copy(t.boundingSphere).applyMatrix4(Fs),this.boundingSphere.union(lr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}raycast(t,e){const n=this.matrixWorld,s=this.count;if(cr.geometry=this.geometry,cr.material=this.material,cr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),lr.copy(this.boundingSphere),lr.applyMatrix4(n),t.ray.intersectsSphere(lr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Fs),th.multiplyMatrices(n,Fs),cr.matrixWorld=th,cr.raycast(t,oo);for(let o=0,a=oo.length;o<a;o++){const l=oo[o];l.instanceId=r,l.object=this,e.push(l)}oo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new us(new Float32Array(this.instanceMatrix.count*3),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}}class uu extends ms{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new qt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const nh=new C,ih=new C,sh=new Ot,Ia=new Fc,ao=new Ri;class mg extends $e{constructor(t=new Te,e=new uu){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)nh.fromBufferAttribute(e,s-1),ih.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=nh.distanceTo(ih);t.setAttribute("lineDistance",new Zt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ao.copy(n.boundingSphere),ao.applyMatrix4(s),ao.radius+=r,t.ray.intersectsSphere(ao)===!1)return;sh.copy(s).invert(),Ia.copy(t.ray).applyMatrix4(sh);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=new C,h=new C,u=new C,f=new C,m=this.isLineSegments?2:1,g=n.index,p=n.attributes.position;if(g!==null){const d=Math.max(0,o.start),_=Math.min(g.count,o.start+o.count);for(let x=d,M=_-1;x<M;x+=m){const y=g.getX(x),S=g.getX(x+1);if(c.fromBufferAttribute(p,y),h.fromBufferAttribute(p,S),Ia.distanceSqToSegment(c,h,f,u)>l)continue;f.applyMatrix4(this.matrixWorld);const T=t.ray.origin.distanceTo(f);T<t.near||T>t.far||e.push({distance:T,point:u.clone().applyMatrix4(this.matrixWorld),index:x,face:null,faceIndex:null,object:this})}}else{const d=Math.max(0,o.start),_=Math.min(p.count,o.start+o.count);for(let x=d,M=_-1;x<M;x+=m){if(c.fromBufferAttribute(p,x),h.fromBufferAttribute(p,x+1),Ia.distanceSqToSegment(c,h,f,u)>l)continue;f.applyMatrix4(this.matrixWorld);const S=t.ray.origin.distanceTo(f);S<t.near||S>t.far||e.push({distance:S,point:u.clone().applyMatrix4(this.matrixWorld),index:x,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}const rh=new C,oh=new C;class gg extends mg{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)rh.fromBufferAttribute(e,s),oh.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+rh.distanceTo(oh);t.setAttribute("lineDistance",new Zt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class fc extends dn{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class di{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let s=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);const h=n[s],f=n[s+1]-h,m=(o-h)/f;return(s+m)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new _t:new C);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new C,s=[],r=[],o=[],a=new C,l=new Ot;for(let m=0;m<=t;m++){const g=m/t;s[m]=this.getTangentAt(g,new C)}r[0]=new C,o[0]=new C;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let m=1;m<=t;m++){if(r[m]=r[m-1].clone(),o[m]=o[m-1].clone(),a.crossVectors(s[m-1],s[m]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(rn(s[m-1].dot(s[m]),-1,1));r[m].applyMatrix4(l.makeRotationAxis(a,g))}o[m].crossVectors(s[m],r[m])}if(e===!0){let m=Math.acos(rn(r[0].dot(r[t]),-1,1));m/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(m=-m);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],m*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Nc extends di{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e){const n=e||new _t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,m=c-this.aY;l=f*h-m*u+this.aX,c=f*u+m*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class vg extends Nc{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Oc(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,m=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,m*=h,s(o,a,f,m)},calc:function(r){const o=r*r,a=o*r;return i+t*r+e*o+n*a}}}const co=new C,Na=new Oc,Oa=new Oc,Ba=new Oc;class fu extends di{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new C){const n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(co.subVectors(s[0],s[1]).add(s[0]),c=co);const u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(co.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=co),this.curveType==="centripetal"||this.curveType==="chordal"){const m=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(u),m),v=Math.pow(u.distanceToSquared(f),m),p=Math.pow(f.distanceToSquared(h),m);v<1e-4&&(v=1),g<1e-4&&(g=v),p<1e-4&&(p=v),Na.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,g,v,p),Oa.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,g,v,p),Ba.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,g,v,p)}else this.curveType==="catmullrom"&&(Na.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Oa.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Ba.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(Na.calc(l),Oa.calc(l),Ba.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new C().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function ah(i,t,e,n,s){const r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function xg(i,t){const e=1-i;return e*e*t}function _g(i,t){return 2*(1-i)*i*t}function Mg(i,t){return i*i*t}function xr(i,t,e,n){return xg(i,t)+_g(i,e)+Mg(i,n)}function yg(i,t){const e=1-i;return e*e*e*t}function bg(i,t){const e=1-i;return 3*e*e*i*t}function Sg(i,t){return 3*(1-i)*i*i*t}function wg(i,t){return i*i*i*t}function _r(i,t,e,n,s){return yg(i,t)+bg(i,e)+Sg(i,n)+wg(i,s)}class du extends di{constructor(t=new _t,e=new _t,n=new _t,s=new _t){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new _t){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(_r(t,s.x,r.x,o.x,a.x),_r(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Eg extends di{constructor(t=new C,e=new C,n=new C,s=new C){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new C){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(_r(t,s.x,r.x,o.x,a.x),_r(t,s.y,r.y,o.y,a.y),_r(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class pu extends di{constructor(t=new _t,e=new _t){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new _t){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new _t){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Tg extends di{constructor(t=new C,e=new C){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new C){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new C){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class mu extends di{constructor(t=new _t,e=new _t,n=new _t){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new _t){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(xr(t,s.x,r.x,o.x),xr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ag extends di{constructor(t=new C,e=new C,n=new C){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new C){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(xr(t,s.x,r.x,o.x),xr(t,s.y,r.y,o.y),xr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class gu extends di{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new _t){const n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(ah(a,l.x,c.x,h.x,u.x),ah(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new _t().fromArray(s))}return this}}var dc=Object.freeze({__proto__:null,ArcCurve:vg,CatmullRomCurve3:fu,CubicBezierCurve:du,CubicBezierCurve3:Eg,EllipseCurve:Nc,LineCurve:pu,LineCurve3:Tg,QuadraticBezierCurve:mu,QuadraticBezierCurve3:Ag,SplineCurve:gu});class Rg extends di{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new dc[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new dc[s.type]().fromJSON(s))}return this}}class pc extends Rg{constructor(t){super(),this.type="Path",this.currentPoint=new _t,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new pu(this.currentPoint.clone(),new _t(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new mu(this.currentPoint.clone(),new _t(t,e),new _t(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){const a=new du(this.currentPoint.clone(),new _t(t,e),new _t(n,s),new _t(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new gu(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){const c=new Nc(t,e,n,s,r,o,a,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Zo extends Te{constructor(t=[new _t(0,-.5),new _t(.5,0),new _t(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=rn(s,0,Math.PI*2);const r=[],o=[],a=[],l=[],c=[],h=1/e,u=new C,f=new _t,m=new C,g=new C,v=new C;let p=0,d=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:p=t[_+1].x-t[_].x,d=t[_+1].y-t[_].y,m.x=d*1,m.y=-p,m.z=d*0,v.copy(m),m.normalize(),l.push(m.x,m.y,m.z);break;case t.length-1:l.push(v.x,v.y,v.z);break;default:p=t[_+1].x-t[_].x,d=t[_+1].y-t[_].y,m.x=d*1,m.y=-p,m.z=d*0,g.copy(m),m.x+=v.x,m.y+=v.y,m.z+=v.z,m.normalize(),l.push(m.x,m.y,m.z),v.copy(g)}for(let _=0;_<=e;_++){const x=n+_*h*s,M=Math.sin(x),y=Math.cos(x);for(let S=0;S<=t.length-1;S++){u.x=t[S].x*M,u.y=t[S].y,u.z=t[S].x*y,o.push(u.x,u.y,u.z),f.x=_/e,f.y=S/(t.length-1),a.push(f.x,f.y);const w=l[3*S+0]*M,T=l[3*S+1],b=l[3*S+0]*y;c.push(w,T,b)}}for(let _=0;_<e;_++)for(let x=0;x<t.length-1;x++){const M=x+_*t.length,y=M,S=M+t.length,w=M+t.length+1,T=M+1;r.push(y,S,T),r.push(w,T,S)}this.setIndex(r),this.setAttribute("position",new Zt(o,3)),this.setAttribute("uv",new Zt(a,2)),this.setAttribute("normal",new Zt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Zo(t.points,t.segments,t.phiStart,t.phiLength)}}class Bc extends Zo{constructor(t=1,e=1,n=4,s=8){const r=new pc;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:s}}static fromJSON(t){return new Bc(t.radius,t.length,t.capSegments,t.radialSegments)}}class Dr extends Te{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],o=[],a=[],l=[],c=new C,h=new _t;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){const m=n+u/e*s;c.x=t*Math.cos(m),c.y=t*Math.sin(m),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Zt(o,3)),this.setAttribute("normal",new Zt(a,3)),this.setAttribute("uv",new Zt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Dr(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Ne extends Te{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],f=[],m=[];let g=0;const v=[],p=n/2;let d=0;_(),o===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new Zt(u,3)),this.setAttribute("normal",new Zt(f,3)),this.setAttribute("uv",new Zt(m,2));function _(){const M=new C,y=new C;let S=0;const w=(e-t)/n;for(let T=0;T<=r;T++){const b=[],E=T/r,P=E*(e-t)+t;for(let B=0;B<=s;B++){const Y=B/s,U=Y*l+a,D=Math.sin(U),F=Math.cos(U);y.x=P*D,y.y=-E*n+p,y.z=P*F,u.push(y.x,y.y,y.z),M.set(D,w,F).normalize(),f.push(M.x,M.y,M.z),m.push(Y,1-E),b.push(g++)}v.push(b)}for(let T=0;T<s;T++)for(let b=0;b<r;b++){const E=v[b][T],P=v[b+1][T],B=v[b+1][T+1],Y=v[b][T+1];h.push(E,P,Y),h.push(P,B,Y),S+=6}c.addGroup(d,S,0),d+=S}function x(M){const y=g,S=new _t,w=new C;let T=0;const b=M===!0?t:e,E=M===!0?1:-1;for(let B=1;B<=s;B++)u.push(0,p*E,0),f.push(0,E,0),m.push(.5,.5),g++;const P=g;for(let B=0;B<=s;B++){const U=B/s*l+a,D=Math.cos(U),F=Math.sin(U);w.x=b*F,w.y=p*E,w.z=b*D,u.push(w.x,w.y,w.z),f.push(0,E,0),S.x=D*.5+.5,S.y=F*.5*E+.5,m.push(S.x,S.y),g++}for(let B=0;B<s;B++){const Y=y+B,U=P+B;M===!0?h.push(U,U+1,Y):h.push(U+1,U,Y),T+=3}c.addGroup(d,T,M===!0?1:2),d+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ne(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Fr extends Ne{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new Fr(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class kc extends Te{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new Zt(r,3)),this.setAttribute("normal",new Zt(r.slice(),3)),this.setAttribute("uv",new Zt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){const x=new C,M=new C,y=new C;for(let S=0;S<e.length;S+=3)m(e[S+0],x),m(e[S+1],M),m(e[S+2],y),l(x,M,y,_)}function l(_,x,M,y){const S=y+1,w=[];for(let T=0;T<=S;T++){w[T]=[];const b=_.clone().lerp(M,T/S),E=x.clone().lerp(M,T/S),P=S-T;for(let B=0;B<=P;B++)B===0&&T===S?w[T][B]=b:w[T][B]=b.clone().lerp(E,B/P)}for(let T=0;T<S;T++)for(let b=0;b<2*(S-T)-1;b++){const E=Math.floor(b/2);b%2===0?(f(w[T][E+1]),f(w[T+1][E]),f(w[T][E])):(f(w[T][E+1]),f(w[T+1][E+1]),f(w[T+1][E]))}}function c(_){const x=new C;for(let M=0;M<r.length;M+=3)x.x=r[M+0],x.y=r[M+1],x.z=r[M+2],x.normalize().multiplyScalar(_),r[M+0]=x.x,r[M+1]=x.y,r[M+2]=x.z}function h(){const _=new C;for(let x=0;x<r.length;x+=3){_.x=r[x+0],_.y=r[x+1],_.z=r[x+2];const M=p(_)/2/Math.PI+.5,y=d(_)/Math.PI+.5;o.push(M,1-y)}g(),u()}function u(){for(let _=0;_<o.length;_+=6){const x=o[_+0],M=o[_+2],y=o[_+4],S=Math.max(x,M,y),w=Math.min(x,M,y);S>.9&&w<.1&&(x<.2&&(o[_+0]+=1),M<.2&&(o[_+2]+=1),y<.2&&(o[_+4]+=1))}}function f(_){r.push(_.x,_.y,_.z)}function m(_,x){const M=_*3;x.x=t[M+0],x.y=t[M+1],x.z=t[M+2]}function g(){const _=new C,x=new C,M=new C,y=new C,S=new _t,w=new _t,T=new _t;for(let b=0,E=0;b<r.length;b+=9,E+=6){_.set(r[b+0],r[b+1],r[b+2]),x.set(r[b+3],r[b+4],r[b+5]),M.set(r[b+6],r[b+7],r[b+8]),S.set(o[E+0],o[E+1]),w.set(o[E+2],o[E+3]),T.set(o[E+4],o[E+5]),y.copy(_).add(x).add(M).divideScalar(3);const P=p(y);v(S,E+0,_,P),v(w,E+2,x,P),v(T,E+4,M,P)}}function v(_,x,M,y){y<0&&_.x===1&&(o[x]=_.x-1),M.x===0&&M.z===0&&(o[x]=y/2/Math.PI+.5)}function p(_){return Math.atan2(_.z,-_.x)}function d(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new kc(t.vertices,t.indices,t.radius,t.details)}}class Gc extends pc{constructor(t){super(t),this.uuid=ps(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new pc().fromJSON(s))}return this}}const Cg={triangulate:function(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let r=vu(i,0,s,e,!0);const o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,u,f,m;if(n&&(r=Ug(i,t,r,e)),i.length>80*e){a=c=i[0],l=h=i[1];for(let g=e;g<s;g+=e)u=i[g],f=i[g+1],u<a&&(a=u),f<l&&(l=f),u>c&&(c=u),f>h&&(h=f);m=Math.max(c-a,h-l),m=m!==0?32767/m:0}return Er(r,o,e,a,l,m,0),o}};function vu(i,t,e,n,s){let r,o;if(s===qg(i,t,e,n)>0)for(r=t;r<e;r+=n)o=ch(r,i[r],i[r+1],o);else for(r=e-n;r>=t;r-=n)o=ch(r,i[r],i[r+1],o);return o&&Ko(o,o.next)&&(Ar(o),o=o.next),o}function fs(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Ko(e,e.next)||Fe(e.prev,e,e.next)===0)){if(Ar(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Er(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Bg(i,n,s,r);let a=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?Pg(i,n,s,r):Lg(i)){t.push(l.i/e|0),t.push(i.i/e|0),t.push(c.i/e|0),Ar(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Dg(fs(i),t,e),Er(i,t,e,n,s,r,2)):o===2&&Fg(i,t,e,n,s,r):Er(fs(i),t,e,n,s,r,1);break}}}function Lg(i){const t=i.prev,e=i,n=i.next;if(Fe(t,e,n)>=0)return!1;const s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=s<r?s<o?s:o:r<o?r:o,u=a<l?a<c?a:c:l<c?l:c,f=s>r?s>o?s:o:r>o?r:o,m=a>l?a>c?a:c:l>c?l:c;let g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=m&&ks(s,a,r,l,o,c,g.x,g.y)&&Fe(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Pg(i,t,e,n){const s=i.prev,r=i,o=i.next;if(Fe(s,r,o)>=0)return!1;const a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,f=o.y,m=a<l?a<c?a:c:l<c?l:c,g=h<u?h<f?h:f:u<f?u:f,v=a>l?a>c?a:c:l>c?l:c,p=h>u?h>f?h:f:u>f?u:f,d=mc(m,g,t,e,n),_=mc(v,p,t,e,n);let x=i.prevZ,M=i.nextZ;for(;x&&x.z>=d&&M&&M.z<=_;){if(x.x>=m&&x.x<=v&&x.y>=g&&x.y<=p&&x!==s&&x!==o&&ks(a,h,l,u,c,f,x.x,x.y)&&Fe(x.prev,x,x.next)>=0||(x=x.prevZ,M.x>=m&&M.x<=v&&M.y>=g&&M.y<=p&&M!==s&&M!==o&&ks(a,h,l,u,c,f,M.x,M.y)&&Fe(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;x&&x.z>=d;){if(x.x>=m&&x.x<=v&&x.y>=g&&x.y<=p&&x!==s&&x!==o&&ks(a,h,l,u,c,f,x.x,x.y)&&Fe(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;M&&M.z<=_;){if(M.x>=m&&M.x<=v&&M.y>=g&&M.y<=p&&M!==s&&M!==o&&ks(a,h,l,u,c,f,M.x,M.y)&&Fe(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Dg(i,t,e){let n=i;do{const s=n.prev,r=n.next.next;!Ko(s,r)&&xu(s,n,n.next,r)&&Tr(s,r)&&Tr(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),Ar(n),Ar(n.next),n=i=r),n=n.next}while(n!==i);return fs(n)}function Fg(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Hg(o,a)){let l=_u(o,a);o=fs(o,o.next),l=fs(l,l.next),Er(o,t,e,n,s,r,0),Er(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Ug(i,t,e,n){const s=[];let r,o,a,l,c;for(r=0,o=t.length;r<o;r++)a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=vu(i,a,l,n,!1),c===c.next&&(c.steiner=!0),s.push(Gg(c));for(s.sort(zg),r=0;r<s.length;r++)e=Ig(s[r],e);return e}function zg(i,t){return i.x-t.x}function Ig(i,t){const e=Ng(i,t);if(!e)return t;const n=_u(e,i);return fs(n,n.next),fs(e,e.next)}function Ng(i,t){let e=t,n=-1/0,s;const r=i.x,o=i.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){const f=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=r&&f>n&&(n=f,s=e.x<e.next.x?e:e.next,f===r))return s}e=e.next}while(e!==t);if(!s)return null;const a=s,l=s.x,c=s.y;let h=1/0,u;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&ks(o<c?r:n,o,l,c,o<c?n:r,o,e.x,e.y)&&(u=Math.abs(o-e.y)/(r-e.x),Tr(e,i)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&Og(s,e)))&&(s=e,h=u)),e=e.next;while(e!==a);return s}function Og(i,t){return Fe(i.prev,i,t.prev)<0&&Fe(t.next,i,i.next)<0}function Bg(i,t,e,n){let s=i;do s.z===0&&(s.z=mc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,kg(s)}function kg(i){let t,e,n,s,r,o,a,l,c=1;do{for(e=i,i=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<c&&(a++,n=n.nextZ,!!n);t++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,c*=2}while(o>1);return i}function mc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Gg(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function ks(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Hg(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Vg(i,t)&&(Tr(i,t)&&Tr(t,i)&&Wg(i,t)&&(Fe(i.prev,i,t.prev)||Fe(i,t.prev,t))||Ko(i,t)&&Fe(i.prev,i,i.next)>0&&Fe(t.prev,t,t.next)>0)}function Fe(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Ko(i,t){return i.x===t.x&&i.y===t.y}function xu(i,t,e,n){const s=ho(Fe(i,t,e)),r=ho(Fe(i,t,n)),o=ho(Fe(e,n,i)),a=ho(Fe(e,n,t));return!!(s!==r&&o!==a||s===0&&lo(i,e,t)||r===0&&lo(i,n,t)||o===0&&lo(e,i,n)||a===0&&lo(e,t,n))}function lo(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function ho(i){return i>0?1:i<0?-1:0}function Vg(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&xu(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Tr(i,t){return Fe(i.prev,i,i.next)<0?Fe(i,t,i.next)>=0&&Fe(i,i.prev,t)>=0:Fe(i,t,i.prev)<0||Fe(i,i.next,t)<0}function Wg(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function _u(i,t){const e=new gc(i.i,i.x,i.y),n=new gc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function ch(i,t,e,n){const s=new gc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ar(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function gc(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function qg(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}class Mr{static area(t){const e=t.length;let n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return Mr.area(t)<0}static triangulateShape(t,e){const n=[],s=[],r=[];lh(t),hh(n,t);let o=t.length;e.forEach(lh);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,hh(n,e[l]);const a=Cg.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}}function lh(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function hh(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class Jo extends Te{constructor(t=new Gc([new _t(.5,.5),new _t(-.5,.5),new _t(-.5,-.5),new _t(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){const c=t[a];o(c)}this.setAttribute("position",new Zt(s,3)),this.setAttribute("uv",new Zt(r,2)),this.computeVertexNormals();function o(a){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,m=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:m-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3;const d=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:Xg;let x,M=!1,y,S,w,T;d&&(x=d.getSpacedPoints(h),M=!0,f=!1,y=d.computeFrenetFrames(h,!1),S=new C,w=new C,T=new C),f||(p=0,m=0,g=0,v=0);const b=a.extractPoints(c);let E=b.shape;const P=b.holes;if(!Mr.isClockWise(E)){E=E.reverse();for(let z=0,mt=P.length;z<mt;z++){const tt=P[z];Mr.isClockWise(tt)&&(P[z]=tt.reverse())}}const Y=Mr.triangulateShape(E,P),U=E;for(let z=0,mt=P.length;z<mt;z++){const tt=P[z];E=E.concat(tt)}function D(z,mt,tt){return mt||console.error("THREE.ExtrudeGeometry: vec does not exist"),z.clone().addScaledVector(mt,tt)}const F=E.length,I=Y.length;function H(z,mt,tt){let vt,et,Gt;const At=z.x-mt.x,R=z.y-mt.y,A=tt.x-z.x,V=tt.y-z.y,ht=At*At+R*R,at=At*V-R*A;if(Math.abs(at)>Number.EPSILON){const rt=Math.sqrt(ht),It=Math.sqrt(A*A+V*V),yt=mt.x-R/rt,Rt=mt.y+At/rt,Wt=tt.x-V/It,$t=tt.y+A/It,ft=((Wt-yt)*V-($t-Rt)*A)/(At*V-R*A);vt=yt+At*ft-z.x,et=Rt+R*ft-z.y;const fe=vt*vt+et*et;if(fe<=2)return new _t(vt,et);Gt=Math.sqrt(fe/2)}else{let rt=!1;At>Number.EPSILON?A>Number.EPSILON&&(rt=!0):At<-Number.EPSILON?A<-Number.EPSILON&&(rt=!0):Math.sign(R)===Math.sign(V)&&(rt=!0),rt?(vt=-R,et=At,Gt=Math.sqrt(ht)):(vt=At,et=R,Gt=Math.sqrt(ht/2))}return new _t(vt/Gt,et/Gt)}const N=[];for(let z=0,mt=U.length,tt=mt-1,vt=z+1;z<mt;z++,tt++,vt++)tt===mt&&(tt=0),vt===mt&&(vt=0),N[z]=H(U[z],U[tt],U[vt]);const $=[];let k,j=N.concat();for(let z=0,mt=P.length;z<mt;z++){const tt=P[z];k=[];for(let vt=0,et=tt.length,Gt=et-1,At=vt+1;vt<et;vt++,Gt++,At++)Gt===et&&(Gt=0),At===et&&(At=0),k[vt]=H(tt[vt],tt[Gt],tt[At]);$.push(k),j=j.concat(k)}for(let z=0;z<p;z++){const mt=z/p,tt=m*Math.cos(mt*Math.PI/2),vt=g*Math.sin(mt*Math.PI/2)+v;for(let et=0,Gt=U.length;et<Gt;et++){const At=D(U[et],N[et],vt);st(At.x,At.y,-tt)}for(let et=0,Gt=P.length;et<Gt;et++){const At=P[et];k=$[et];for(let R=0,A=At.length;R<A;R++){const V=D(At[R],k[R],vt);st(V.x,V.y,-tt)}}}const q=g+v;for(let z=0;z<F;z++){const mt=f?D(E[z],j[z],q):E[z];M?(w.copy(y.normals[0]).multiplyScalar(mt.x),S.copy(y.binormals[0]).multiplyScalar(mt.y),T.copy(x[0]).add(w).add(S),st(T.x,T.y,T.z)):st(mt.x,mt.y,0)}for(let z=1;z<=h;z++)for(let mt=0;mt<F;mt++){const tt=f?D(E[mt],j[mt],q):E[mt];M?(w.copy(y.normals[z]).multiplyScalar(tt.x),S.copy(y.binormals[z]).multiplyScalar(tt.y),T.copy(x[z]).add(w).add(S),st(T.x,T.y,T.z)):st(tt.x,tt.y,u/h*z)}for(let z=p-1;z>=0;z--){const mt=z/p,tt=m*Math.cos(mt*Math.PI/2),vt=g*Math.sin(mt*Math.PI/2)+v;for(let et=0,Gt=U.length;et<Gt;et++){const At=D(U[et],N[et],vt);st(At.x,At.y,u+tt)}for(let et=0,Gt=P.length;et<Gt;et++){const At=P[et];k=$[et];for(let R=0,A=At.length;R<A;R++){const V=D(At[R],k[R],vt);M?st(V.x,V.y+x[h-1].y,x[h-1].x+tt):st(V.x,V.y,u+tt)}}}W(),nt();function W(){const z=s.length/3;if(f){let mt=0,tt=F*mt;for(let vt=0;vt<I;vt++){const et=Y[vt];St(et[2]+tt,et[1]+tt,et[0]+tt)}mt=h+p*2,tt=F*mt;for(let vt=0;vt<I;vt++){const et=Y[vt];St(et[0]+tt,et[1]+tt,et[2]+tt)}}else{for(let mt=0;mt<I;mt++){const tt=Y[mt];St(tt[2],tt[1],tt[0])}for(let mt=0;mt<I;mt++){const tt=Y[mt];St(tt[0]+F*h,tt[1]+F*h,tt[2]+F*h)}}n.addGroup(z,s.length/3-z,0)}function nt(){const z=s.length/3;let mt=0;pt(U,mt),mt+=U.length;for(let tt=0,vt=P.length;tt<vt;tt++){const et=P[tt];pt(et,mt),mt+=et.length}n.addGroup(z,s.length/3-z,1)}function pt(z,mt){let tt=z.length;for(;--tt>=0;){const vt=tt;let et=tt-1;et<0&&(et=z.length-1);for(let Gt=0,At=h+p*2;Gt<At;Gt++){const R=F*Gt,A=F*(Gt+1),V=mt+vt+R,ht=mt+et+R,at=mt+et+A,rt=mt+vt+A;Lt(V,ht,at,rt)}}}function st(z,mt,tt){l.push(z),l.push(mt),l.push(tt)}function St(z,mt,tt){Mt(z),Mt(mt),Mt(tt);const vt=s.length/3,et=_.generateTopUV(n,s,vt-3,vt-2,vt-1);Pt(et[0]),Pt(et[1]),Pt(et[2])}function Lt(z,mt,tt,vt){Mt(z),Mt(mt),Mt(vt),Mt(mt),Mt(tt),Mt(vt);const et=s.length/3,Gt=_.generateSideWallUV(n,s,et-6,et-3,et-2,et-1);Pt(Gt[0]),Pt(Gt[1]),Pt(Gt[3]),Pt(Gt[1]),Pt(Gt[2]),Pt(Gt[3])}function Mt(z){s.push(l[z*3+0]),s.push(l[z*3+1]),s.push(l[z*3+2])}function Pt(z){r.push(z.x),r.push(z.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Yg(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,o=t.shapes.length;r<o;r++){const a=e[t.shapes[r]];n.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new dc[s.type]().fromJSON(s)),new Jo(n,t.options)}}const Xg={generateTopUV:function(i,t,e,n,s){const r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new _t(r,o),new _t(a,l),new _t(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){const o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[s*3],m=t[s*3+1],g=t[s*3+2],v=t[r*3],p=t[r*3+1],d=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new _t(o,1-l),new _t(c,1-u),new _t(f,1-g),new _t(v,1-d)]:[new _t(a,1-l),new _t(h,1-u),new _t(m,1-g),new _t(p,1-d)]}};function Yg(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Hc extends kc{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Hc(t.radius,t.detail)}}class Vc extends Te{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);const a=[],l=[],c=[],h=[];let u=t;const f=(e-t)/s,m=new C,g=new _t;for(let v=0;v<=s;v++){for(let p=0;p<=n;p++){const d=r+p/n*o;m.x=u*Math.cos(d),m.y=u*Math.sin(d),l.push(m.x,m.y,m.z),c.push(0,0,1),g.x=(m.x/e+1)/2,g.y=(m.y/e+1)/2,h.push(g.x,g.y)}u+=f}for(let v=0;v<s;v++){const p=v*(n+1);for(let d=0;d<n;d++){const _=d+p,x=_,M=_+n+1,y=_+n+2,S=_+1;a.push(x,M,S),a.push(M,y,S)}}this.setIndex(a),this.setAttribute("position",new Zt(l,3)),this.setAttribute("normal",new Zt(c,3)),this.setAttribute("uv",new Zt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Vc(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Wc extends Te{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const h=[],u=new C,f=new C,m=[],g=[],v=[],p=[];for(let d=0;d<=n;d++){const _=[],x=d/n;let M=0;d===0&&o===0?M=.5/e:d===n&&l===Math.PI&&(M=-.5/e);for(let y=0;y<=e;y++){const S=y/e;u.x=-t*Math.cos(s+S*r)*Math.sin(o+x*a),u.y=t*Math.cos(o+x*a),u.z=t*Math.sin(s+S*r)*Math.sin(o+x*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),p.push(S+M,1-x),_.push(c++)}h.push(_)}for(let d=0;d<n;d++)for(let _=0;_<e;_++){const x=h[d][_+1],M=h[d][_],y=h[d+1][_],S=h[d+1][_+1];(d!==0||o>0)&&m.push(x,M,S),(d!==n-1||l<Math.PI)&&m.push(M,y,S)}this.setIndex(m),this.setAttribute("position",new Zt(g,3)),this.setAttribute("normal",new Zt(v,3)),this.setAttribute("uv",new Zt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Wc(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class $s extends Te{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const o=[],a=[],l=[],c=[],h=new C,u=new C,f=new C;for(let m=0;m<=n;m++)for(let g=0;g<=s;g++){const v=g/s*r,p=m/n*Math.PI*2;u.x=(t+e*Math.cos(p))*Math.cos(v),u.y=(t+e*Math.cos(p))*Math.sin(v),u.z=e*Math.sin(p),a.push(u.x,u.y,u.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(g/s),c.push(m/n)}for(let m=1;m<=n;m++)for(let g=1;g<=s;g++){const v=(s+1)*m+g-1,p=(s+1)*(m-1)+g-1,d=(s+1)*(m-1)+g,_=(s+1)*m+g;o.push(v,p,_),o.push(p,d,_)}this.setIndex(o),this.setAttribute("position",new Zt(a,3)),this.setAttribute("normal",new Zt(l,3)),this.setAttribute("uv",new Zt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new $s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class _n extends ms{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new qt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new _t(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class $g extends ms{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new _t(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class qc extends $e{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new qt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),e}}class Mu extends qc{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy($e.DEFAULT_UP),this.updateMatrix(),this.groundColor=new qt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const ka=new Ot,uh=new C,fh=new C;class yu{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new _t(512,512),this.map=null,this.mapPass=null,this.matrix=new Ot,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new $o,this._frameExtents=new _t(1,1),this._viewportCount=1,this._viewports=[new Ee(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;uh.setFromMatrixPosition(t.matrixWorld),e.position.copy(uh),fh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(fh),e.updateMatrixWorld(),ka.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ka),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ka)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const dh=new Ot,hr=new C,Ga=new C;class jg extends yu{constructor(){super(new Tn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new _t(4,2),this._viewportCount=6,this._viewports=[new Ee(2,1,1,1),new Ee(0,1,1,1),new Ee(3,1,1,1),new Ee(1,1,1,1),new Ee(3,0,1,1),new Ee(1,0,1,1)],this._cubeDirections=[new C(1,0,0),new C(-1,0,0),new C(0,0,1),new C(0,0,-1),new C(0,1,0),new C(0,-1,0)],this._cubeUps=[new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,0,1),new C(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),hr.setFromMatrixPosition(t.matrixWorld),n.position.copy(hr),Ga.copy(n.position),Ga.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Ga),n.updateMatrixWorld(),s.makeTranslation(-hr.x,-hr.y,-hr.z),dh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(dh)}}class Zg extends qc{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new jg}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Kg extends yu{constructor(){super(new Ks(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class bu extends qc{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy($e.DEFAULT_UP),this.updateMatrix(),this.target=new $e,this.shadow=new Kg}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Su extends Te{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Lc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Lc);let Jn=Yt.shadowmap_pars_fragment;const wu=Jn.indexOf("#if defined( SHADOWMAP_TYPE_PCF )"),Jg=Jn.indexOf("#elif defined( SHADOWMAP_TYPE_PCF_SOFT )",wu);Jn=Jn.slice(0,wu)+`#if defined( SHADOWMAP_TYPE_PCF )
 vec2 ts=1./shadowMapSize,uv=shadowCoord.xy*shadowMapSize-.5,f=fract(uv);uv=(floor(uv)+.5)*ts;float z=shadowCoord.z;
 shadow=mix(mix(texture2DCompare(shadowMap,uv,z),texture2DCompare(shadowMap,uv+vec2(ts.x,0.),z),f.x),mix(texture2DCompare(shadowMap,uv+vec2(0.,ts.y),z),texture2DCompare(shadowMap,uv+ts,z),f.x),f.y);
`+Jn.slice(Jg);const ph=Jn.indexOf("return shadow;",Jn.indexOf("float getShadow"));Jn=Jn.slice(0,ph)+`{vec2 ed=abs(shadowCoord.xy-.5)*2.;shadow=mix(shadow,1.,smoothstep(.86,1.,max(ed.x,ed.y)));}
`+Jn.slice(ph);Yt.shadowmap_pars_fragment=Jn;class Qg{constructor(t){this.s=new wr,this.c=new Ks(-1,1,1,-1,0,1);const e=this.rt=new Qn(4,4,{samples:Math.min(4,t.capabilities.maxSamples),depthBuffer:!0,stencilBuffer:!1});e.texture.colorSpace=Ie,e.texture.internalFormat="RGBA8",e.texture.generateMipmaps=!1,e.isXRRenderTarget=!0,this.m=new Mn({depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:{t:{value:e.texture},px:{value:new _t},k:{value:.5}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`uniform sampler2D t;uniform vec2 px;uniform float k;varying vec2 u;
      vec3 cr(vec2 uv){// smooth-edged enlarging (Catmull-Rom in five reads)
        vec2 s=1./px,p=uv*s,c=floor(p-.5)+.5,f=p-c;vec2 w0=f*(-.5+f*(1.-.5*f)),w1=1.+f*f*(-2.5+1.5*f),w2=f*(.5+f*(2.-1.5*f)),w3=f*f*(-.5+.5*f),w12=w1+w2;vec2 a=(c-1.)*px,b=(c+w2/w12)*px,d=(c+2.)*px;
        vec4 q=vec4(texture2D(t,vec2(b.x,a.y)).rgb,1.)*(w12.x*w0.y)+vec4(texture2D(t,vec2(a.x,b.y)).rgb,1.)*(w0.x*w12.y)+vec4(texture2D(t,b).rgb,1.)*(w12.x*w12.y)+vec4(texture2D(t,vec2(d.x,b.y)).rgb,1.)*(w3.x*w12.y)+vec4(texture2D(t,vec2(b.x,d.y)).rgb,1.)*(w12.x*w3.y);return q.rgb/q.a;}
      void main(){vec3 c=cr(u);vec3 a=texture2D(t,u+vec2(px.x,0.)).rgb,b=texture2D(t,u-vec2(px.x,0.)).rgb,d=texture2D(t,u+vec2(0.,px.y)).rgb,e=texture2D(t,u-vec2(0.,px.y)).rgb;
        vec3 mn=min(c,min(min(a,b),min(d,e))),mx=max(c,max(max(a,b),max(d,e)));vec3 am=sqrt(clamp(min(mn,1.-mx)/max(mx,vec3(.02)),0.,1.));c=clamp(c+(c-(a+b+d+e)*.25)*k*(.35+.65*am),mn-.015,mx+.015);
        // deeper darks, richer colour, a little warmth in the light
        float l=dot(c,vec3(.30,.59,.11));c=mix(vec3(l),c,1.10);vec3 s=c*c*(3.-2.*c);c=mix(c,s,.27);c*=mix(vec3(.985,1.,1.03),vec3(1.02,1.,.975),smoothstep(.2,.8,l));vec2 v=u-.5;c*=1.-dot(v,v)*.26;
        gl_FragColor=vec4(clamp(c,0.,1.),1.);}`});const n=new ce(new fi(2,2),this.m);n.frustumCulled=!1,this.s.add(n),this.s.matrixWorldAutoUpdate=!1}size(t,e,n){t=Math.max(4,Math.round(t)),e=Math.max(4,Math.round(e)),(t!=this.rt.width||e!=this.rt.height)&&this.rt.setSize(t,e),this.m.uniforms.px.value.set(1/t,1/e),this.m.uniforms.k.value=n<.98?.95:.55}show(t){t.setRenderTarget(null);const e=t.shadowMap.enabled;t.shadowMap.enabled=!1,t.render(this.s,this.c),t.shadowMap.enabled=e}}const os={done:0,total:1,cb:null},Eu="./";async function Vs(i){const t=await(await fetch(Eu+i)).arrayBuffer(),e=new DataView(t).getUint32(0,!0),n=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,e))),s={int16:Int16Array,int8:Int8Array,uint8:Uint8Array,uint16:Uint16Array,uint32:Uint32Array,float32:Float32Array},r={};for(const[o,a,l,c]of n.arr)r[o]=new s[a](t,4+e+l,c);return Xc(),{h:n,a:r}}const Xc=()=>{os.done++,os.cb?.(os.done/os.total)};async function ze(i,t=!1,e=4){const n=URL.createObjectURL(await(await fetch(Eu+i)).blob()),s=new Image;await new Promise((o,a)=>{s.onload=o,s.onerror=()=>a(Error("Could not load "+i)),s.src=n});const r=new dn(s);return r.flipY=!1,t&&(r.colorSpace=Ie),r.anisotropy=e,r.needsUpdate=!0,Xc(),setTimeout(()=>URL.revokeObjectURL(n),8e3),r}function ss(i,t,e="",n=!1){const s=new Te,r=new Float32Array(i["p"+e].length);for(let o=0;o<r.length;o++)r[o]=i["p"+e][o]/t;if(s.setAttribute("position",new oe(r,3)),s.setAttribute("normal",new oe(i["n"+e],3,!0)),i["u"+e]&&s.setAttribute("uv",new oe(i["u"+e],2,!0)),i["c"+e]){const o=i["c"+e],a=new Float32Array(o.length);for(let l=0;l<a.length;l++)a[l]=Math.pow(o[l]/255,2.2);s.setAttribute("color",new oe(a,3))}return s.setIndex(new oe(i["i"+e],1)),n&&(s.setAttribute("skinIndex",new oe(i["si"+e],4)),s.setAttribute("skinWeight",new oe(i["sw"+e],4,!0))),s.computeBoundingSphere(),s}const No=()=>new C,tr=()=>new Me,Re=new C(1,0,0),yi=new C(0,1,0),Xe=(i,t,e)=>i<t?t:i>e?e:i,ve=(i,t,e)=>i+(t-i)*e;let me=null;const t1=["Spine","Spine1","Spine2","Neck"],e1=[null,{j:5988680,p:5133375,a:3817520,b:7696722,w:4145715,h:5264959,c:1},{j:7172728,p:5659489,a:4409165,b:8225416,w:3093046,h:6054247,c:1},{j:4015698,p:3423046,a:0,b:0,w:2369581,h:3225150,c:0},{j:10127976,p:8747091,a:8022088,b:11575932,w:7102277,h:10588786,c:1},{j:7039566,p:5723711,a:0,b:0,w:3355690,h:4671546,c:0},{j:5786173,p:4538426,a:3419173,b:7891030,w:2894118,h:3814962,c:1},{j:8290684,p:7764600,a:6317162,b:10264475,w:5593178,h:10856354,c:1}];function n1(){const t=new Uint8Array(65536),e=(s,r)=>{const o=s/128*Math.PI*2*16,a=r/128*Math.PI*2*16,l=Math.sin(o)*Math.sin(a)>0;return Math.abs(Math.cos(l?o*.5:a*.5))+Math.sin(s*12.9+r*78.2)*.5*.25};for(let s=0;s<128;s++)for(let r=0;r<128;r++){const o=(e(r+1,s)-e(r-1,s))*.9,a=(e(r,s+1)-e(r,s-1))*.9,l=Math.hypot(o,a,1),c=(s*128+r)*4;t[c]=127.5-o/l*127,t[c+1]=127.5-a/l*127,t[c+2]=e(r,s)*200,t[c+3]=255}const n=new Qs(t,128,128,1023);return n.wrapS=n.wrapT=1e3,n.generateMipmaps=!0,n.minFilter=1008,n.magFilter=1006,n.anisotropy=4,n.needsUpdate=!0,n}const uo=new qt(7629398),i1=new qt(5131324),s1=new qt(8420980);function Ha(i,t,e,n,s=!1){const r=i.clone(),o=(c,h)=>{const u=new qt(c);return new C(u.r/h.r,u.g/h.g,u.b/h.b)},a=new C(1,1,1),l={wv:{value:n}};return e&&(l.mk={value:e}),t&&Object.assign(l,{cj:{value:o(t.j,uo)},cp:{value:o(t.p,uo)},ca:{value:t.c?o(t.a,uo):a},cb:{value:t.c?o(t.b,uo):a},cw:{value:o(t.w,i1)},ch:{value:o(t.h,s1)}}),r.onBeforeCompile=c=>{Object.assign(c.uniforms,l),c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vRe;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vRe=position;`),c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
      varying vec3 vRe;uniform sampler2D wv;${e?"uniform sampler2D mk;":""}${t?"uniform vec3 cj,cp,ca,cb,cw,ch;":""}vec4 wvs;float clm;
      float h3(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
      float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}`).replace("#include <map_fragment>",`#include <map_fragment>
      vec3 mm=${e?"texture2D(mk,vMapUv).rgb":"vec3(0.,1.,0.)"};clm=max(mm.r,mm.g);${s?"{vec4 rm=texture2D(roughnessMap,vRoughnessMapUv);clm=smoothstep(.45,.75,rm.g)*(1.-rm.b);}":""}wvs=texture2D(wv,vMapUv*vec2(46.));
      ${t?`vec3 cc=vRe.y<1.06&&abs(vRe.x)<.32?cp:cj;${t.c?"vec3 q=vRe*vec3(9.,13.,9.);float n1=n3(q)*.65+n3(q*2.3+7.)*.35,n2=n3(q*1.2+31.)*.6+n3(q*2.9+3.)*.4;cc=mix(cc,cb,smoothstep(.56,.585,n2));cc=mix(cc,ca,smoothstep(.55,.575,n1));":""}
      diffuseColor.rgb*=mix(vec3(1.),cc,mm.r)*mix(vec3(1.),cw,mm.g)*mix(vec3(1.),ch,mm.b);`:""}
      diffuseColor.rgb*=1.+clm*(wvs.b-.42)*.42;`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
      {vec2 w=(wvs.xy*2.-1.)*clm*.55;vec3 a=abs(normal.y)<.9?normalize(cross(normal,vec3(0.,1.,0.))):vec3(1.,0.,0.);normal=normalize(normal+a*w.x+cross(normal,a)*w.y);}`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
      // soft light round the edges, as cloth does
      {float rim=pow(1.-max(dot(normal,normalize(vViewPosition)),0.),3.);reflectedLight.indirectDiffuse+=diffuseColor.rgb*rim*vec3(.55,.60,.68)*.55*(.35+.65*clm);}`)},r.customProgramCacheKey=()=>"fit"+(t?1+(t.c||0):0)+(e?"m":"")+(s?"p":""),r}async function r1(){const[i,t,e,n,s,r,o,a,l,c,h,u,f,m]=await Promise.all([Vs("hero.bin"),ze("hero_c.webp",!0,8),ze("hero_n.webp",!1,4),ze("hero_r.webp"),ze("hero_e.webp",!0),Vs("sol.bin"),Vs("pack.bin"),ze("sol_c.webp",!0,8),ze("sol_n.webp",!1,4),ze("sol_r.webp"),ze("sol_m.webp"),ze("pack_c.webp",!0),ze("pack_n.webp"),ze("pack_r.webp")]),g=ss(r.a,r.h.q,"",!0),v=ss(r.a,r.h.q,"1",!0),p=new _n({map:a,normalMap:l,roughnessMap:c,metalnessMap:c,roughness:1,metalness:1,envMapIntensity:1}),d=new _n({vertexColors:!0,roughness:.9}),_=new _n({map:u,normalMap:f,roughnessMap:m,metalnessMap:m,roughness:1,metalness:1}),x=r.h.bones,M={};x.forEach((D,F)=>M[D.n]=F);const y=n1(),S=e1.map(D=>{const F=d.clone();if(D){const I=new qt(D.j).lerp(new qt(D.p),.4);F.color.setRGB(I.r/.17,I.g/.145,I.b/.1)}return{hi:Ha(p,D,h,y),lo:F,bag:Ha(_,D?{...D,c:0}:null,null,y)}}),T={hi:Ha(new _n({map:t,normalMap:e,roughnessMap:n,metalnessMap:n,roughness:1,metalness:1,emissiveMap:s,emissive:16777215,emissiveIntensity:.75}),null,null,y,!0),lo:d.clone(),bag:S[0].bag,geo:ss(i.a,i.h.q,"",!0),geoLo:ss(i.a,i.h.q,"1",!0)},b=[],E=[],P=[],B=new Ot().compose(new C(...r.h.root.t),new Me(...r.h.root.q),new C(...r.h.root.s)),Y=[];x.forEach((D,F)=>{const I=new Ot().compose(new C(...D.t),new Me(...D.q),new C(1,1,1));I.premultiply(D.p<0?B:Y[D.p]),Y.push(I);const H=tr(),N=No(),$=No();I.decompose(N,H,$),b.push(H),E.push(N),P.push(I.clone().invert())});const U={};for(const D in r.h.clips){const F=r.h.clips[D];U[D]={d:F.d,k:F.k,q:r.a["a_"+D],h:r.a["h_"+D]}}return me={hero:T,looks:S,hi:g,lo:v,mat:p,mlo:d,mp:_,pack:ss(o.a,o.h.q),B:x,idx:M,restQ:b,restP:E,inv:P,clips:U,root:r.h.root},me}const yr=65;function Va(i,t,e,n,s,r){const o=(t%i.d+i.d)%i.d/i.d*(i.k-1),a=o|0,l=Math.min(i.k-1,a+1),c=o-a,h=i.q;for(let u=0;u<yr;u++){const f=u*4,m=(a*yr+u)*4,g=(l*yr+u)*4;let v=h[m]+(h[g]-h[m])*c,p=h[m+1]+(h[g+1]-h[m+1])*c,d=h[m+2]+(h[g+2]-h[m+2])*c,_=h[m+3]+(h[g+3]-h[m+3])*c;const x=n/Math.sqrt(v*v+p*p+d*d+_*_);if(s)e[f]=v*x,e[f+1]=p*x,e[f+2]=d*x,e[f+3]=_*x;else{const M=e[f]*v+e[f+1]*p+e[f+2]*d+e[f+3]*_<0?-x:x;e[f]+=v*M,e[f+1]+=p*M,e[f+2]+=d*M,e[f+3]+=_*M}}for(let u=0;u<3;u++)r[u]=(s?0:r[u])+(i.h[a*3+u]+(i.h[l*3+u]-i.h[a*3+u])*c)*n}const ge=tr(),ti=tr(),Qe=tr(),mh=tr(),Ki=new Float32Array(yr*4),Us=[0,0,0],Tu=[],Au=[];for(let i=0;i<1024;i++)Tu.push(new C),Au.push(new Me);let gh=0,vh=0;const te=(i=0,t=0,e=0)=>Tu[gh=gh+1&1023].set(i,t,e),wn=()=>Au[vh=vh+1&1023].set(0,0,0,1),fo=new C(0,0,1),Ui=new bn,o1=["Hips","Spine2","Head","LeftArm","RightArm","LeftForeArm","RightForeArm","LeftHand","RightHand","LeftUpLeg","RightUpLeg","LeftLeg","RightLeg","LeftFoot","RightFoot","HeadTop_End"],po=[[0,1],[1,2],[1,3],[1,4],[3,4],[3,9],[4,10],[0,9],[0,10],[9,10],[3,5],[5,7],[4,6],[6,8],[9,11],[11,13],[10,12],[12,14],[1,9],[1,10],[2,3],[2,4],[2,15],[1,15],[3,10],[4,9],[0,3],[0,4]],a1=[[1,11,.5,.68],[1,12,.5,.65],[0,13,.58,.78],[0,14,.58,.72],[3,7,.34],[4,8,.34],[11,12,.2],[13,14,.18],[2,0,.455],[7,0,.24],[8,0,.24],[15,9,.55],[15,10,.55],[15,1,.33],[5,6,.36],[5,1,.28],[6,1,.28],[7,1,.24],[8,1,.24]],Ji=[[.195,-.5,.27,.85],[.32,-.665,.5,1.25],[.43,-.5,.64,1.35],[.55,-.08,.6,1],[.66,.28,.47,.45],[.78,.52,.33,0],[.9,.475,.19,-.24],[1,.32,.13,-.1],[1.07,.05,.12,.05]],mo=[0,0,0],En=96,go=[];function xh(i){const t=new Float32Array(En*3),e=[0,0,0],n=new Float32Array(En*3);for(let o=0;o<En;o++)l1(o/En,i?4.3:3.3,i,e),t.set(e,o*3);const s=En*.03,r=Math.ceil(s*3);for(let o=0;o<En;o++)for(let a=0;a<3;a++){let l=0,c=0;for(let h=-r;h<=r;h++){const u=Math.exp(-h*h/(2*s*s));l+=t[(o+h+En)%En*3+a]*u,c+=u}n[o*3+a]=l/c}return n}function c1(i,t,e){go.length||go.push(xh(0),xh(1)),i=(i-Math.floor(i))*En;const n=i|0,s=i-n,r=s*s,o=r*s,a=-.5*o+r-.5*s,l=1.5*o-2.5*r+1,c=-1.5*o+2*r+.5*s,h=.5*o-.5*r;for(let u=0;u<3;u++){const f=m=>m[(n+En-1)%En*3+u]*a+m[n%En*3+u]*l+m[(n+1)%En*3+u]*c+m[(n+2)%En*3+u]*h;e[u]=ve(f(go[0]),f(go[1]),t)}return e}function l1(i,t,e,n){i-=Math.floor(i);const s=.195,r=.32*ve(.88,1,e);if(i<s){const _=i/s;return n[0]=r-t*i,n[1]=ve(.13,.12,Math.min(1,_*2.5))+Math.max(0,_-.45)**2*.495*ve(.8,1,e),n[2]=_<.33?ve(-.1,.05,_/.33):ve(.05,.85,((_-.33)/.67)**1.5),n}let o=0;for(;o<Ji.length-2&&i>Ji[o+1][0];)o++;const a=Ji[Math.max(0,o-1)],l=Ji[o],c=Ji[o+1],h=Ji[Math.min(Ji.length-1,o+2)],u=c[0]-l[0],f=(i-l[0])/u,m=f*f,g=m*f,v=r-t*s;for(let _=1;_<4;_++){let x=(c[_]-a[_])/Math.max(.01,c[0]-a[0]),M=(h[_]-l[_])/(h[0]-l[0]);o==0&&(x=_==1?-t*.75:_==2?2.6:4.6),n[_-1]=(2*g-3*m+1)*l[_]+(g-2*m+f)*u*x+(3*m-2*g)*c[_]+(g-m)*u*M}const p=1-Xe((i-s)/.16,0,1),d=ve(.7,1,e);return n[0]=n[0]*ve(.88,1,e)+(v+.5*ve(.88,1,e))*p,n[1]=.13+(n[1]-.13)*ve(d,ve(.8,1,e),p),n[2]*=ve(.85,1,e),n}class Ru{constructor(t){this.g=new an,this.bones=[],this.gun=new an,this.hold=null,this.speed=0,this.dir=0,this.crouch=0,this.air=0,this.pitch=0,this.aim=0,this.fall=0,this.chute=0,this.swim=0,this.sit=0,this.reload=0,this.recoil=0,this.throwT=0,this.heal=0,this.dive=0,this.bank=0,this.turnV=0,this.hurt=0,this.hurtX=0,this.land=0,this.sy=0,this.ph=0,this.t=Math.random()*9,this.hy=0,this.c=0,this.ai=0,this.arm=0,this.near=!0,this.rag=null,this.gl=[0,0],this.gd=0,this.sprint=0,this.floor=null,this.swX=0,this.swY=0,this.back=null,this.bk="";const e=me,n=new an;n.position.set(...e.root.t),n.quaternion.set(...e.root.q),n.scale.set(...e.root.s),this.holder=n,this.g.add(n),e.B.forEach((a,l)=>{const c=new hu;c.name=a.n,c.position.set(a.t[0],a.t[1],a.t[2]),c.quaternion.set(a.q[0],a.q[1],a.q[2],a.q[3]),(a.p<0?n:this.bones[a.p]).add(c),this.bones.push(c)});const s=new Ic(this.bones,e.inv),r=t||e.looks?.[0]||{hi:e.mat,lo:e.mlo};this.mesh=new Jl(r.geo||e.hi,r.hi),this.far=new Jl(r.geoLo||e.lo,r.lo);for(const a of[this.mesh,this.far])a.bind(s,new Ot),a.receiveShadow=!0,a.frustumCulled=!1,this.g.add(a);this.far.visible=!1,this.bag=new ce(e.pack,r.bag||e.mp),this.b("Spine2").add(this.bag),this.bag.matrixAutoUpdate=!1,this.bag.matrix.copy(e.inv[e.idx.Spine2]),this.bag.visible=!1,this.g.add(this.gun)}b(t){return this.bones[me.idx[t]]}turn(t,e,n){Math.abs(n)<1e-4||(t.parent.getWorldQuaternion(ge),this.g.getWorldQuaternion(ti),ge.premultiply(ti.invert()),Qe.setFromAxisAngle(e,n),mh.copy(ge).invert().multiply(Qe).multiply(ge),t.quaternion.premultiply(mh),t.updateWorldMatrix(!1,!1))}lay(t,e,n){ge.setFromUnitVectors(e.normalize(),n.normalize()),t.getWorldQuaternion(ti),ti.premultiply(ge),t.parent.getWorldQuaternion(Qe),t.quaternion.copy(Qe.invert().multiply(ti)),t.updateWorldMatrix(!1,!1)}ik(t,e,n,s,r,o,a=1){const l=this.b(t),c=this.b(e),h=this.b(n);l.updateWorldMatrix(!0,!1),c.updateWorldMatrix(!1,!1),h.updateWorldMatrix(!1,!1);const u=te().setFromMatrixPosition(l.matrixWorld),f=te().setFromMatrixPosition(c.matrixWorld),m=te().setFromMatrixPosition(h.matrixWorld),g=u.distanceTo(f),v=f.distanceTo(m),p=te().copy(m).lerp(s,a).sub(u);let d=Xe(p.length(),.08,(g+v)*1.2);{const T=g+v,b=d/T;t.endsWith("UpLeg")?b>.91&&(d=T*(.91+.085*(1-Math.exp(-(b-.91)/.085)))):d=Math.min(d,T*.992)}p.normalize();const _=Xe((g*g+d*d-v*v)/(2*g*d),-1,1),x=Math.sqrt(1-_*_),M=te().copy(r).addScaledVector(p,-r.dot(p)).normalize(),y=te().copy(u).addScaledVector(p,g*_).addScaledVector(M,g*x);this.lay(l,te().copy(f).sub(u),te().copy(y).sub(u)),c.updateWorldMatrix(!1,!1),h.updateWorldMatrix(!1,!1);const S=te().setFromMatrixPosition(c.matrixWorld),w=te().setFromMatrixPosition(h.matrixWorld);if(this.lay(c,w.sub(S),te().copy(u).addScaledVector(p,d).sub(S)),h.updateWorldMatrix(!1,!1),o){c.getWorldQuaternion(Qe),ge.copy(Qe.invert()).multiply(o),h.quaternion.slerp(ge,a);const T=me.B[me.idx[h.name]].q;ge.set(T[0],T[1],T[2],T[3]).invert().premultiply(h.quaternion);const b=ge.y,E=ge.w;if(Math.hypot(b,E)>.05){let B=2*Math.atan2(b,E);B>Math.PI&&(B-=6.28319),B<-Math.PI&&(B+=6.28319),B*=.5,ti.setFromAxisAngle(yi,B),c.quaternion.multiply(ti),h.quaternion.premultiply(ti.invert()),c.updateWorldMatrix(!1,!1),h.updateWorldMatrix(!1,!1)}}}setBack(t,e,n){if(t==this.bk||(this.bk=t,this.back&&(this.back.removeFromParent(),this.back=null),!e))return;const s=new Ot().compose(new C(.035,1.3,n?.455:.262),new Me().setFromEuler(new bn(Math.PI/2-.1,0,0)).premultiply(new Me().setFromAxisAngle(new C(0,0,1),.42)),new C(1,1,1));e.matrixAutoUpdate=!1,e.matrix.copy(me.inv[me.idx.Spine2]).multiply(s),this.b("Spine2").add(e),this.back=e}setGun(t,e){this.gun.clear(),t&&this.gun.add(t),this.hold=e}lod(t,e=!0){this.mesh.visible=!t,this.far.visible=t||e,this.far.layers.mask=(t?1:0)|(e?2:0),this.near=!t;const n=this.gun.children[0];n&&(n.layers.mask=1|(e?2:0))}update(t){if(this.rag){this.ragStep(t);return}const e=me,n=e.clips,s=this.bones;this.t+=t;const r=1-Math.exp(-t*10);this.c+=(Math.max(this.crouch,this.land)-this.c)*r,this.ai+=((this.hold?this.aim:0)-this.ai)*(1-Math.exp(-t*13)),this.arm+=((this.hold?1:0)-this.arm)*r,this.hurt*=Math.exp(-t*7);const o=this.speed,a=Math.cos(this.dir),l=a<-.3;let c=l?this.dir-Math.PI*Math.sign(this.dir||1):this.dir;o<.25&&(c=0),this.hy+=(Xe(c,-1,1)-this.hy)*(1-Math.exp(-t*9));const h=o>.25?Xe(c-this.hy,-.75,.75):0,u=Xe((o-2.9)/(4.2-2.9),0,1),f=Xe(o/.8,0,1),m=ve(2.05,3.3+Xe((o-4.5)/2,0,1),u);this.ph+=t*o/m*(l?-1:1),this.sprint+=(Xe((o-5.3)/.8,0,1)-this.sprint)*r,Va(n.Idle,this.t,Ki,1-f,!0,Us),f>0&&(u<1&&Va(n.Walk,this.ph*n.Walk.d,Ki,f*(1-u),!1,Us),u>0&&Va(n.Run,this.ph*n.Run.d,Ki,f*u,!1,Us));const g=Math.max(this.fall,this.chute),v=Xe(Math.max(g,this.air*.55,this.swim),0,1);for(let F=0;F<yr;F++){const I=F*4;if(s[F].quaternion.set(Ki[I],Ki[I+1],Ki[I+2],Ki[I+3]).normalize(),v>.01){const H=e.B[F].q;ge.set(H[0],H[1],H[2],H[3]),s[F].quaternion.slerp(ge,F==0?g:v)}}const p=this.near?u*(1-v)*(1-Xe(this.c*1.4,0,1)):0,d=this.sprint,_=this.ph-.36;if(this.sy=0,p>0)for(const F of t1){const I=e.idx[F],H=e.B[I].q;ge.set(H[0],H[1],H[2],H[3]),s[I].quaternion.slerp(ge,p*.9)}const x=e.B[0].t;s[0].position.set(ve(Us[0],x[0],g),ve(Us[1],x[1],g),ve(Us[2],x[2],g));const M=this.g;M.updateMatrixWorld(!0);const y=this.b("Hips"),S=M.getWorldQuaternion(wn()),w=M.getWorldPosition(te()),T=(F,I,H)=>te(F,I,H).applyQuaternion(S).add(w),b=(F,I,H)=>te(F,I,H).applyQuaternion(S),E=me.root.s[0],P=(F,I,H)=>{const N=te(F,I,H);ge.copy(this.holder.quaternion).invert(),N.applyQuaternion(ge).multiplyScalar(1/E),y.position.add(N),y.updateMatrixWorld(!0)};if(g>.01||this.swim>.01){this.skyPose(b,P),s[0].updateMatrixWorld(!0);return}if(this.turn(y,yi,-this.hy),p>0){const I=-ve(.1,.15,d)*Math.cos(6.28319*(_-.93)),H=.055*Math.sin(6.28319*(_-.1));this.sy=-I*ve(1,1.25,d)*p;const N=l?-.4:1,$=wn().copy(S).multiply(ge.setFromEuler(Ui.set(-ve(.05,.13,d)*N,-this.hy+I,H,"YXZ"))).multiply(me.restQ[0]);y.parent.getWorldQuaternion(Qe),ge.copy(Qe.invert()).multiply($),y.quaternion.slerp(ge,p);const k=te().setFromMatrixPosition(y.matrixWorld),j=ve(.98,.965,d)+ve(.02,.027,d)*Math.cos(2*6.28319*(_-.352));P(-te().copy(k).sub(w).applyQuaternion(ti.copy(S).invert()).x*p+Math.sin(6.28319*(_-.1))*-.018*p,(j-(k.y-w.y))*p,0)}if(this.near&&this.air<.5&&this.sit<.01){const F=["Left","Right"].map(W=>te().setFromMatrixPosition(this.b(W+"Foot").matrixWorld)),I=[0,0];p>0&&F.forEach((W,nt)=>{c1(_+nt*.5,d,mo);const pt=(nt?1:-1)*ve(.085,.055,d),st=Math.cos(this.hy),St=Math.sin(this.hy),Lt=0,Mt=l?.55:1,Pt=mo[0];I[nt]=mo[2]*(l?.4:1),W.lerp(T(pt*st+St*Pt,.13+(mo[1]-.13)*Mt,pt*St-st*Pt+Lt),p)});const H=te().setFromMatrixPosition(y.matrixWorld),N=Math.cos(-h),$=Math.sin(-h);let k=0;F.forEach((W,nt)=>{if(Math.abs(h)>.02){const st=W.x-H.x,St=W.z-H.z;W.x=H.x+st*N+St*$,W.z=H.z-st*$+St*N}let pt=0;this.floor&&(pt=Xe(this.floor(W.x,W.z,w.y+.55)-w.y,-.42,.42)),this.gl[nt]+=(pt-this.gl[nt])*(1-Math.exp(-t*14)),k=Math.min(k,this.gl[nt])}),this.gd+=(k-this.gd)*(1-Math.exp(-t*12));const j=this.c*(o>.3?.28:.4)*(this.land>this.crouch?.8:1)-this.gd*(o>3?.5:1);P(0,-j,.05*this.c),this.c>.01&&this.turn(y,Re,-.34*this.c),y.updateMatrixWorld(!0);const q=b(Math.sin(this.hy+h),0,-Math.cos(this.hy+h));["Left","Right"].forEach((W,nt)=>{const pt=F[nt];o<.4&&pt.add(b(nt?.1:-.04,nt?.02:0,nt?.2:-.16).multiplyScalar(this.c)),pt.y+=this.gl[nt],pt.y=Math.max(pt.y,w.y+this.gl[nt]+.105);const st=this.b(W+"Foot"),St=st.getWorldQuaternion(wn());p>0&&St.slerp(wn().copy(S).multiply(ge.setFromEuler(Ui.set(-I[nt],-this.hy,0,"YXZ"))).multiply(me.restQ[me.idx[W+"Foot"]]),p),Math.abs(h)>.02&&St.premultiply(ge.setFromAxisAngle(yi,-h)),this.ik(W+"UpLeg",W+"Leg",W+"Foot",pt,te().copy(q).addScaledVector(b(1,0,0),nt?.16+.2*this.c:-.16-.2*this.c)),st.parent.getWorldQuaternion(Qe),st.quaternion.copy(Qe.invert().multiply(St)),st.updateWorldMatrix(!1,!1),o<.4&&nt&&this.c>.05&&this.turn(st,Re,-.5*this.c),this.land>.01})}else this.c>.01&&(P(0,-this.c*.36,0),["Left","Right"].forEach((F,I)=>{this.turn(this.b(F+"UpLeg"),Re,(.95+(I?-.2:.2))*this.c),this.turn(this.b(F+"Leg"),Re,-1.75*this.c)}));if(this.air>.01){const F=this.air;["Left","Right"].forEach((I,H)=>{this.turn(this.b(I+"UpLeg"),Re,(H?.95:.35)*F),this.turn(this.b(I+"Leg"),Re,-(H?1.25:.75)*F),this.turn(this.b(I+"Foot"),Re,-.35*F)})}if(this.sit>.01){["Left","Right"].forEach((F,I)=>{this.turn(this.b(F+"UpLeg"),Re,1.45*this.sit),this.turn(this.b(F+"Leg"),Re,-1.25*this.sit)});for(const F of["Left","Right"])this.ik(F+"Arm",F+"ForeArm",F+"Hand",T(F=="Left"?-.17:.17,1.28,-.62),b(F=="Left"?-1:1,-.7,0),void 0,1);["Left","Right"].forEach(F=>this.curl(F,1.1))}const B=(.25*this.sprint+.1*u)*(1-this.ai*.8)*(a>.3?1:0),Y=this.pitch*(this.hold?.9:.4),U=Math.sin(this.t*1.9)*.008;["Spine","Spine1","Spine2"].forEach(F=>{const I=this.b(F);I.updateWorldMatrix(!0,!1),this.turn(I,yi,(this.hy+this.sy*1.75)/3),this.turn(I,Re,(Y+this.c*.33-B+U+this.recoil*.045*(this.ai+.3)-this.hurt*.22)/3),this.hurt>.01&&this.turn(I,fo,this.hurtX*this.hurt*.16)});const D=this.b("Head");D.parent.updateWorldMatrix(!0,!1);{const F=wn().copy(S).multiply(ge.setFromAxisAngle(Re,this.pitch*.85-this.hurt*.3));this.hold&&F.multiply(ge.setFromAxisAngle(fo,-.17*this.ai)),F.multiply(me.restQ[me.idx.Head]),D.parent.getWorldQuaternion(Qe),D.quaternion.copy(Qe.invert().multiply(F)),D.updateWorldMatrix(!1,!0)}if(this.sit<.01)if(this.hold)this.carry(t,S,b);else if(o<.6){const F=1-f;["Left","Right"].forEach((I,H)=>{const N=H?1:-1,$=te().setFromMatrixPosition(this.b(I+"Arm").matrixWorld);this.ik(I+"Arm",I+"ForeArm",I+"Hand",$.add(b(N*.1,-.485+Math.sin(this.t*1.9)*.006,-.1)),b(N*.5,-.1,1),void 0,F*.9),this.curl(I,.45)})}else["Left","Right"].forEach((F,I)=>{if(p>0){const H=I?1:-1,N=.5-.5*Math.cos(6.28319*(_+I*.5-.9)),$=ve(.72,1,d),k=te().setFromMatrixPosition(this.b(F+"Arm").matrixWorld),j=N*N*(3-2*N);this.ik(F+"Arm",F+"ForeArm",F+"Hand",k.add(b(H*ve(.13,-.05,j),ve(-.29,-.17+.09*$,j),ve(.17*$,-.33*$,j))),b(H*.45,-.35,1).normalize(),void 0,p)}this.curl(F,.95)});if(this.throwT>0){const F=1-this.throwT/.55,I=F<.45?qa(F/.45):1-qa((F-.45)/.55),H=te().setFromMatrixPosition(this.b("RightArm").matrixWorld);this.ik("RightArm","RightForeArm","RightHand",H.add(b(.14+.1*I,F<.45?.34*I:.05+.3*I,F<.45?.2*I:-.52+.2*I)),b(1,-.2,.4),void 0,Math.min(1,I*2+.2))}s[0].updateMatrixWorld(!0)}curl(t,e,n=0){const s=t=="Left"?1:-1,r=(o,a,l)=>{const c=me.idx[o],h=me.B[c].q,u=te().copy(a).applyQuaternion(ti.copy(me.restQ[c]).invert());ge.setFromAxisAngle(u,l),this.bones[c].quaternion.set(h[0],h[1],h[2],h[3]).multiply(ge)};for(const o of["Index","Middle","Ring","Pinky"])for(let a=1;a<=3;a++)r(t+"Hand"+o+a,fo,s*(o=="Index"&&n?e*(a==1?.35:.62):e)*(a==1?.85:a==2?1.05:.8));for(const o of[1,2])r(t+"HandThumb"+o,te(0,.86,s*.5*0+s*.5),s*e*(o==1?.12:.42))}carry(t,e,n){const s=this.hold,r=this.gun;this.b("Spine2").updateWorldMatrix(!0,!1);const a=te().setFromMatrixPosition(this.b("RightArm").matrixWorld);r.parent.worldToLocal(a);const l=te().setFromMatrixPosition(this.b("Head").matrixWorld);r.parent.worldToLocal(l);const c=this.sprint*(1-this.ai),h=this.reload>0?Math.sin(Math.min(1,this.reload)*Math.PI):0,u=qa(this.ai),f=te(a.x-.075+(s.one?-.09:0),l.y+.068-(s.one?.02:0),a.z-.02),m=wn().setFromAxisAngle(Re,this.pitch),g=te(a.x-.02,a.y-.15,a.z-.1),v=wn().setFromEuler(Ui.set(-.4+this.pitch*.35,.55,.1,"YXZ"));c>0&&(g.lerp(te(a.x-.035,a.y-.235,a.z-.17),c),v.slerp(ge.setFromEuler(Ui.set(-.2,1.12,.16,"YXZ")),c)),s.one&&(g.set(a.x-.12,a.y-.26,a.z-.24),v.setFromEuler(Ui.set(-.75,.25,0,"YXZ")));const p=this.ph*12.566,d=Xe(this.speed/4.5,0,1.2)*(1-u*.75);this.swX+=(Xe(this.turnV*.05,-.16,.16)-this.swX)*(1-Math.exp(-t*9));const _=g.lerp(f,u),x=v.slerp(m,u),M=c*(1-u);if(_.y+=Math.sin(p)*ve(.012,.01,M)*d+Math.sin(this.t*1.9)*.003,_.x+=Math.cos(p*.5)*.01*d,x.multiply(ge.setFromEuler(Ui.set(Math.sin(p+.6)*ve(.018,.016,M)*d,this.swX*(1-u*.6),Math.cos(p*.5)*ve(.025,.06,M)*d))),this.sy){const b=this.sy*(1-u*.7)*1.15,E=Math.cos(b),P=Math.sin(b),B=_.x,Y=_.z;_.x=B*E+Y*P,_.z=Y*E-B*P,x.premultiply(ge.setFromAxisAngle(yi,b))}h&&(_.y-=.05*h,x.multiply(ge.setFromEuler(Ui.set(.2*h,.16*h,-.42*h)))),this.heal>0&&(_.y-=.12,x.multiply(ge.setFromEuler(Ui.set(-.5,0,0))));const y=te(0,0,-(s.one?.42:s.stock)*ve(.72,1,u)+this.recoil*.045).applyQuaternion(x);_.add(y),r.position.copy(_),r.quaternion.copy(x).multiply(ge.setFromAxisAngle(Re,this.recoil*.038)),r.updateMatrixWorld(!0);const S=r.getWorldQuaternion(wn()),w=te().copy(s.grip);r.localToWorld(w),this.ik("RightArm","RightForeArm","RightHand",w,n(.75,-.75,.25).normalize(),wn().copy(S).multiply(Cu).multiply(me.restQ[me.idx.RightHand]));const T=te().copy(s.fore);s.one||T.add(te(-.045,-.008,.045)),h&&T.lerp(te(-.04,-.17-.12*Math.abs(Math.sin(this.reload*9)),ve(s.fore.z,-.06,.8)),Math.min(1,h*1.7)),r.localToWorld(T),this.ik("LeftArm","LeftForeArm","LeftHand",T,n(-.55,-.85,.1).normalize(),wn().copy(S).multiply(s.one?Pu:Lu).multiply(me.restQ[me.idx.LeftHand])),this.curl("Right",1.15,1),this.curl("Left",s.one?1.1:.85)}skyPose(t,e){const n=this.fall*(1-this.chute),s=this.chute,r=this.t,o=(c,h)=>Math.sin(r*c+h)*.045*(1+this.dive),a=this.b("Hips"),l=fo;for(const[c,h,u]of[["Left",-1,0],["Right",1,2.1]]){const f=this.b(c+"Arm"),m=this.b(c+"ForeArm"),g=this.b(c+"UpLeg"),v=this.b(c+"Leg"),p=this.b(c+"Foot");if(n>.01){const d=this.dive;this.turn(f,yi,h*(-.25+d*1.1+o(9,u))*n),this.turn(f,l,h*(.1-d*.25+o(7,u+1))*n),this.turn(m,yi,h*(1.15-d*1+o(11,u))*n),this.turn(g,l,h*(.3-d*.2)*n),this.turn(g,Re,(-.12+o(6,u)*.6)*n),this.turn(v,Re,(-.85+d*.65+o(8,u+2))*n),this.turn(p,Re,-.7*n),this.curl(c,.25)}s>.01&&(this.turn(g,Re,(h>0?.34:.2)*s+Math.sin(r*1.7+u)*.05*s),this.turn(g,l,h*.09*s),this.turn(v,Re,-(h>0?.55:.32)*s+Math.sin(r*1.7+u+1)*.06*s),this.turn(p,Re,-.45*s))}if(this.swim>.01&&n<.01&&s<.01){const c=this.swim,h=r*2.4;for(const[f,m]of[["Left",-1],["Right",1]])this.turn(this.b(f+"Arm"),yi,m*(.9+Math.sin(h)*.55)*c),this.turn(this.b(f+"ForeArm"),yi,m*(.5+Math.cos(h)*.35)*c),this.turn(this.b(f+"UpLeg"),Re,Math.sin(h*2+(m>0?3.1:0))*.3*c),this.turn(this.b(f+"Leg"),Re,-.35*c);e(0,.25*c,0),this.turn(a,Re,-1.05*c);const u=this.b("Neck");u.updateWorldMatrix(!0,!1),this.turn(u,Re,.7*c);return}if(n>.01){const c=(1.22+this.dive*.72)*n;this.turn(a,l,-this.bank*.5*n),this.turn(a,Re,-c+o(3.1,0)*.8),e(0,.12*n,0);const h=this.b("Neck");h.updateWorldMatrix(!0,!1),this.turn(h,Re,(.55-this.dive*.3)*n)}if(a.updateMatrixWorld(!0),s>.01)for(const[c,h]of[["Left",-1],["Right",1]]){const u=te().setFromMatrixPosition(this.b(c+"Arm").matrixWorld).add(t(h*(.11+.03*this.bank*h),.43-.1*Math.max(0,this.bank*h),-.1));this.ik(c+"Arm",c+"ForeArm",c+"Hand",u,t(h,-.1,.35),void 0,s),this.curl(c,1.25)}}drop(t,e,n,s,r,o,a,l){this.g.updateMatrixWorld(!0);const c=o1.map(p=>new C().setFromMatrixPosition(this.b(p).matrixWorld)),h=1/60,u=c.map((p,d)=>{const _=d==1||d==2||d==3||d==4||d==15?1:.35,x=a?d==2||d==15?1.5:.35:_;return p.clone().sub(new C((t+s*x)*h,(e+r*x)*h,(n+o*x)*h))});this.rag={P:c,O:u,L:po.map(([p,d])=>c[p].distanceTo(c[d])),t:0,acc:0,floor:l,w0:this.bones.map(p=>p.quaternion.clone()),h0:null,still:0};const f=this.b("Hips");this.rag.hq=f.getWorldQuaternion(new Me),this.rag.f0=vo(c[0],c[1],c[9],c[10]).clone().invert().multiply(this.rag.hq);const m=this.b("Spine2");this.rag.c0=vo(c[0],c[2],c[3],c[4]).clone().invert().multiply(m.getWorldQuaternion(new Me));const g=p=>p.clone().invert(),v=m.getWorldQuaternion(new Me);this.rag.sp=["Spine","Spine1"].map(p=>{const d=this.b(p).getWorldQuaternion(new Me);return[g(this.rag.hq).multiply(d),g(v).multiply(d)]}),this.rag.tw=Xe(_h(c),-.5,.5),this.rag.rel=g(this.rag.hq).multiply(v),this.gun.visible=!1}ragStep(t){const e=this.rag;if(e.t+=t,e.still>40||e.t>4)return;e.acc=Math.min(.1,e.acc+t);const{P:n,O:s,L:r}=e,o=1/60;for(;e.acc>=o;){e.acc-=o;let f=0;const m=.985-.3*Xe((e.t-1.5)/1.5,0,1);for(let v=0;v<n.length;v++){const p=n[v],d=s[v],_=(p.x-d.x)*m,x=(p.y-d.y)*m,M=(p.z-d.z)*m;d.copy(p),p.x+=_,p.y+=x-17*o*o,p.z+=M,f=Math.max(f,Math.abs(_)+Math.abs(x)+Math.abs(M))}const g=Xe((e.t-.22)/.5,0,1);{const v=e.floor(n[0].x,n[0].z,n[0].y+.45),p=Xe((n[1].y-v-.24)/.3,0,1)*g;if(p>0){let d=n[1].x-n[0].x,_=n[1].z-n[0].z;const x=(n[11].x+n[12].x+n[13].x+n[14].x)/4-n[0].x,M=(n[11].z+n[12].z+n[13].z+n[14].z)/4-n[0].z,y=Math.hypot(x,M);y>.12&&(d=d*.6-x/y*.25,_=_*.6-M/y*.25);const S=Math.hypot(d,_)||1,w=p*15*o*o;for(const T of[1,2,15,3,4])n[T].x+=d/S*w,n[T].z+=_/S*w;e.still=0}}{const v=_h(n)-e.tw,p=Math.atan2(Math.sin(v),Math.cos(v)),d=Math.abs(p)>.45?(p-Math.sign(p)*.45)*.42:0;d&&(Mh(n,3,4,[3,4,5,6,7,8],-d),Mh(n,9,10,[9,10,11,12,13,14],d))}for(let v=0;v<10;v++){for(let p=0;p<po.length;p++){const d=n[po[p][0]],_=n[po[p][1]],x=_.x-d.x,M=_.y-d.y,y=_.z-d.z,S=Math.hypot(x,M,y)||1e-5,w=p>=18&&p<24?.5:1,T=(S-r[p])/S*.5*w;d.x+=x*T,d.y+=M*T,d.z+=y*T,_.x-=x*T,_.y-=M*T,_.z-=y*T}for(let p=0;p<n.length;p++){const d=n[p],_=p==0||p==1?.13:p==2||p==15?.11:p>12?.06:.055,x=e.floor(d.x,d.z,d.y+.45)+_;if(d.y<x){d.y=x;const M=s[p];M.x+=(d.x-M.x)*.35,M.z+=(d.z-M.z)*.35}}for(const[p,d,_,x]of a1){const M=x?_+(x-_)*g:_,y=n[p],S=n[d],w=S.x-y.x,T=S.y-y.y,b=S.z-y.z,E=Math.hypot(w,T,b)||1e-5;if(E<M){const P=(E-M)/E*.35;y.x+=w*P,y.y+=T*P,y.z+=b*P,S.x-=w*P,S.y-=T*P,S.z-=b*P}}}e.still=f<.006?e.still+1:0}this.bones.forEach((f,m)=>f.quaternion.copy(e.w0[m]));const a=this.g,l=this.b("Hips");a.updateMatrixWorld(!0);const c=vo(n[0],n[1],n[9],n[10]).multiply(e.f0);l.parent.getWorldQuaternion(Qe),l.quaternion.copy(Qe.invert().multiply(c)),l.position.copy(l.parent.worldToLocal(te().copy(n[0]))),l.updateMatrixWorld(!0);const h=vo(n[0],n[2],n[3],n[4]).multiply(e.c0);{const f=wn().copy(c).multiply(e.rel),m=f.angleTo(h);m>1&&h.copy(f.slerp(h,1/m))}["Spine","Spine1"].forEach((f,m)=>{const g=this.b(f),v=wn().copy(c).multiply(e.sp[m][0]),p=wn().copy(h).multiply(e.sp[m][1]);v.slerp(p,m?.66:.33),g.parent.getWorldQuaternion(Qe),g.quaternion.copy(Qe.invert().multiply(v)),g.updateMatrixWorld(!0)});{const f=this.b("Spine2");f.parent.updateWorldMatrix(!0,!1),f.parent.getWorldQuaternion(Qe),f.quaternion.copy(Qe.invert().multiply(h)),f.updateMatrixWorld(!0)}const u=(f,m,g,v)=>{const p=this.b(f),d=this.b(m);p.updateWorldMatrix(!0,!1),d.updateWorldMatrix(!1,!1);const _=te().setFromMatrixPosition(p.matrixWorld),x=te().setFromMatrixPosition(d.matrixWorld);this.lay(p,x.sub(_),te().copy(n[v]).sub(_))};u("Neck","HeadTop_End",2,15),u("LeftArm","LeftForeArm",3,5),u("LeftForeArm","LeftHand",5,7),u("RightArm","RightForeArm",4,6),u("RightForeArm","RightHand",6,8),u("LeftUpLeg","LeftLeg",9,11),u("LeftLeg","LeftFoot",11,13),u("RightUpLeg","RightLeg",10,12),u("RightLeg","RightFoot",12,14),this.bones[0].updateMatrixWorld(!0)}}const ns=new C,ur=new C,fr=new C,Wa=new C,h1=new C;function _h(i){return ns.copy(i[1]).sub(i[0]).normalize(),ur.copy(i[10]).sub(i[9]),ur.addScaledVector(ns,-ur.dot(ns)),fr.copy(i[4]).sub(i[3]),fr.addScaledVector(ns,-fr.dot(ns)),Math.atan2(h1.crossVectors(ur,fr).dot(ns),ur.dot(fr))}function Mh(i,t,e,n,s){Wa.copy(i[t]).add(i[e]).multiplyScalar(.5);for(const r of n)i[r].sub(Wa).applyAxisAngle(ns,r<5||r==9||r==10?s:s*.6).add(Wa)}const qa=i=>(i=Xe(i,0,1),i*i*(3-2*i)),yh=new Ot;function vo(i,t,e,n){const s=te().copy(t).sub(i).normalize(),r=te().copy(n).sub(e);r.addScaledVector(s,-r.dot(s)).normalize();const o=te().crossVectors(r,s);return yh.makeBasis(r,s,o),wn().setFromRotationMatrix(yh)}const gs=(i,t)=>{const e=No().crossVectors(i,t).normalize();return t=No().crossVectors(e,i).normalize(),tr().setFromRotationMatrix(new Ot().makeBasis(i,t,e))},Cu=gs(new C(0,-.32,-.95).normalize(),new C(1,0,0)),Lu=gs(new C(-.62,0,.78).normalize(),new C(-.25,-1,0)),Pu=gs(new C(-.35,.2,.9).normalize(),new C(-1,-.2,0)),tn=(i,t,e)=>new C(i,t,e),Rn={rifle:{id:"rifle",name:"RW-4 Rifle",ammo:"am1",mag:30,dmg:33,rof:.088,auto:!0,vel:720,spread:.0022,hip:.02,rx:.0042,ry:.0088,reload:2.2,zoom:1.7,sight:.132,range:400,tier:3,snd:"rifle",muz:tn(0,.063,-.59),hold:{grip:tn(.02,-.035,.055),fore:tn(-.012,.018,-.27),len:.59,stock:.3}},heavy:{id:"heavy",name:"KR-7 Rifle",ammo:"am2",mag:30,dmg:41,rof:.104,auto:!0,vel:640,spread:.003,hip:.024,rx:.0068,ry:.0125,reload:2.5,zoom:1.7,sight:.127,range:380,tier:3,snd:"heavy",muz:tn(0,.055,-.62),hold:{grip:tn(.02,-.035,.055),fore:tn(-.012,.005,-.26),len:.62,stock:.3}},smg:{id:"smg",name:"VK-9 SMG",ammo:"am3",mag:32,dmg:24,rof:.068,auto:!0,vel:400,spread:.0052,hip:.014,rx:.0032,ry:.0052,reload:1.9,zoom:1.4,sight:.117,range:160,tier:2,snd:"smg",muz:tn(0,.05,-.35),hold:{grip:tn(.022,-.035,.055),fore:tn(-.012,-.01,-.215),len:.35,stock:.2}},shot:{id:"shot",name:"Brace-12 Shotgun",ammo:"am4",mag:6,dmg:16,rof:.78,auto:!1,vel:360,spread:.034,hip:.046,rx:.014,ry:.04,reload:3,pellets:9,zoom:1.3,sight:.085,range:55,tier:2,bolt:.5,snd:"shot",muz:tn(0,.058,-.58),hold:{grip:tn(.02,-.03,.075),fore:tn(-.012,-.005,-.27),len:.58,stock:.29}},snip:{id:"snip",name:"Longbow Sniper",ammo:"am2",mag:5,dmg:92,rof:1.55,auto:!1,vel:900,spread:4e-4,hip:.06,rx:.008,ry:.05,reload:3.2,zoom:6,sight:.132,range:900,tier:4,bolt:1.1,snd:"snip",muz:tn(0,.062,-.76),hold:{grip:tn(.02,-.035,.06),fore:tn(-.012,-.02,-.25),len:.76,stock:.31}},pist:{id:"pist",name:"P-9 Pistol",ammo:"am3",mag:15,dmg:26,rof:.15,auto:!1,vel:360,spread:.007,hip:.016,rx:.004,ry:.014,reload:1.5,zoom:1.3,sight:.058,range:90,tier:1,snd:"pist",muz:tn(0,.038,-.165),hold:{grip:tn(.022,-.03,.06),fore:tn(-.022,-.045,.03),len:.16,stock:0,one:!0}}},zn={am1:{name:"Rifle ammo",n:30,kind:"ammo",icon:"ammo"},am2:{name:"Heavy ammo",n:20,kind:"ammo",icon:"ammo"},am3:{name:"Light ammo",n:30,kind:"ammo",icon:"ammo"},am4:{name:"Shells",n:8,kind:"ammo",icon:"shell"},band:{name:"Bandages",n:2,kind:"heal",icon:"band"},med:{name:"First aid kit",n:1,kind:"heal",icon:"med"},drink:{name:"Energy drink",n:1,kind:"heal",icon:"drink"},frag:{name:"Grenade",n:1,kind:"throw",icon:"frag"},smoke:{name:"Smoke",n:1,kind:"throw",icon:"smoke"},vest1:{name:"Light vest",kind:"vest",icon:"vest"},vest2:{name:"Combat vest",kind:"vest",icon:"vest"},vest3:{name:"Heavy vest",kind:"vest",icon:"vest"},helm1:{name:"Light helmet",kind:"helm",icon:"helm"},helm2:{name:"Combat helmet",kind:"helm",icon:"helm"},helm3:{name:"Heavy helmet",kind:"helm",icon:"helm"},bag:{name:"Backpack",kind:"bag",icon:"bag"},scope:{name:"4x scope",kind:"scope",icon:"scope"}};for(const i in Rn)zn[i]={name:Rn[i].name,kind:"gun",icon:"gun"};const Kn={};let li;async function u1(){const[i,t,e,n]=await Promise.all([Vs("item.bin"),ze("item_c.webp",!0,8),ze("item_n.webp"),ze("item_r.webp")]);li=new _n({map:t,normalMap:e,roughnessMap:n,metalnessMap:n,roughness:1,metalness:1,envMapIntensity:1.3});for(const s of i.h.names){const r=new Te,o=i.a["p_"+s],a=new Float32Array(o.length);for(let l=0;l<a.length;l++)a[l]=o[l]/i.h.q;r.setAttribute("position",new oe(a,3)),r.setAttribute("normal",new oe(i.a["n_"+s],3,!0)),r.setAttribute("uv",new oe(i.a["u_"+s],2,!0)),r.setIndex(new oe(i.a["i_"+s],1)),r.computeBoundingBox(),r.computeBoundingSphere(),Kn[s]=r}}const bh=i=>new ce(Kn[i],li),wt=600,on=5,Le=240,Vn=0,Dt=(i,t,e)=>i<t?t:i>e?e:i,dt=(i,t,e)=>i+(t-i)*e,Hn=(i,t,e)=>(e=Dt((e-i)/(t-i),0,1),e*e*(3-2*e));function Qo(i){return()=>{i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}const xo=(i,t,e)=>{let n=Math.imul(i,374761393)+Math.imul(t,668265263)+Math.imul(e,1274126177)|0;return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967296};function ci(i,t,e=0){const n=Math.floor(i),s=Math.floor(t);let r=i-n,o=t-s;return r=r*r*(3-2*r),o=o*o*(3-2*o),(xo(n,s,e)*(1-r)+xo(n+1,s,e)*r)*(1-o)+(xo(n,s+1,e)*(1-r)+xo(n+1,s+1,e)*r)*o}function hi(i,t,e=4,n=0){let s=.5,r=0,o=0;for(let a=0;a<e;a++)r+=s*ci(i,t,n+a*7),o+=s,s*=.5,i=i*2.03+11.7,t=t*2.03+5.3;return r/o}const xn=new Float32Array((Le+1)*(Le+1));function xt(i,t){const e=Dt((i+wt)/on,0,Le-.001),n=Dt((t+wt)/on,0,Le-.001),s=e|0,r=n|0,o=e-s,a=n-r,l=r*(Le+1)+s,c=xn[l],h=xn[l+1],u=xn[l+Le+1],f=xn[l+Le+2];return o+a<1?c+(h-c)*o+(u-c)*a:f+(u-f)*(1-o)+(h-f)*(1-a)}function br(i,t){const n=xt(i+2,t)-xt(i-2,t),s=xt(i,t+2)-xt(i,t-2);return Math.hypot(n,s)/(2*2)}const lt=[],vc=[],Bi=10,On=Math.ceil(wt*2/Bi),vs=[];for(let i=0;i<On*On;i++)vs.push([]);function He(i,t,e,n,s,r,o=0,a=0){const l=lt.length/7;lt.push(i,t,e,n,s,r,o),vc.push(a);for(let c=Ve(i);c<=Ve(n);c++)for(let h=Ve(e);h<=Ve(r);h++)vs[h*On+c].push(l);return l}const Ve=i=>Dt(Math.floor((i+wt)/Bi),0,On-1);function f1(i){const t=i*7;for(let e=Ve(lt[t]);e<=Ve(lt[t+3]);e++)for(let n=Ve(lt[t+2]);n<=Ve(lt[t+5]);n++){const s=vs[n*On+e],r=s.indexOf(i);r>=0&&s.splice(r,1)}}const Du=(i,t,e)=>{const n=lt[i+6],s=n==1?(t-lt[i])/(lt[i+3]-lt[i]):n==2?(lt[i+3]-t)/(lt[i+3]-lt[i]):n==3?(e-lt[i+2])/(lt[i+5]-lt[i+2]):(lt[i+5]-e)/(lt[i+5]-lt[i+2]);return lt[i+1]+(lt[i+4]-lt[i+1])*Dt(s,0,1)};function ui(i,t,e,n=.22){let s=xt(i,t);s>e&&s>e+3&&(s=s);const r=Ve(i-n),o=Ve(i+n),a=Ve(t-n),l=Ve(t+n);for(let c=r;c<=o;c++)for(let h=a;h<=l;h++)for(const u of vs[h*On+c]){const f=u*7;if(lt[f+6]==5||lt[f+3]-lt[f]<.56&&lt[f+5]-lt[f+2]<.56||i+n<lt[f]||i-n>lt[f+3]||t+n<lt[f+2]||t-n>lt[f+5])continue;const m=lt[f+6]?Du(f,i,t):lt[f+4];m<=e&&m>s&&(s=m)}return s}const Fu=.5;function d1(i,t){i.hit=0;const e=Math.max(1,Math.ceil(Math.hypot(i.vx,i.vz)*t/.25)),n=i.vx*t/e,s=i.vz*t/e;for(let o=0;o<e;o++)i.x+=n,Oo(i,0,n),i.z+=s,Oo(i,1,s);i.x=Dt(i.x,-wt+3,wt-3),i.z=Dt(i.z,-wt+3,wt-3),i.vy-=19*t,i.vy<-55&&(i.vy=-55);const r=i.y+i.vy*t;if(i.vy>0){const o=p1(i.x,i.z,i.y+i.h,i.r);r+i.h>o?(i.vy=0,i.y=o-i.h-.01):i.y=r,i.on=!1}else{const o=ui(i.x,i.z,i.y+(i.on?Fu:.34),i.r*.7),a=i.on?.42:0;if(r<=o+a){const l=i.vy;i.y=i.on?o>i.y?Math.min(o,i.y+Math.max(t*5.5,(o-i.y)*Math.min(1,t*16))):Math.max(o,i.y-Math.max(t*7,(i.y-o)*Math.min(1,t*18))):o>i.y?i.y:o,i.hit=i.on?0:-l,i.on=!0,i.vy=0}else i.y=r,i.on=!1}}function p1(i,t,e,n){let s=1e9;for(let r=Ve(i-n);r<=Ve(i+n);r++)for(let o=Ve(t-n);o<=Ve(t+n);o++)for(const a of vs[o*On+r]){const l=a*7;lt[l+6]||i+n*.7<lt[l]||i-n*.7>lt[l+3]||t+n*.7<lt[l+2]||t-n*.7>lt[l+5]||lt[l+1]>=e-.3&&lt[l+1]<s&&(s=lt[l+1])}return s}function m1(i,t,e){const n=Math.max(1,Math.ceil(Math.hypot(t,e)/.25));for(let s=0;s<n;s++)i.x+=t/n,Oo(i,0,t/n),i.z+=e/n,Oo(i,1,e/n);i.x=Dt(i.x,-wt+3,wt-3),i.z=Dt(i.z,-wt+3,wt-3)}function Oo(i,t,e){const n=i.r,s=i.on?.5:.3;for(let r=Ve(i.x-n);r<=Ve(i.x+n);r++)for(let o=Ve(i.z-n);o<=Ve(i.z+n);o++)for(const a of vs[o*On+r]){const l=a*7;if(lt[l+6]||i.x+n<=lt[l]||i.x-n>=lt[l+3]||i.z+n<=lt[l+2]||i.z-n>=lt[l+5]||i.y+s>=lt[l+4]||i.y+i.h<=lt[l+1])continue;const c=t?i.z:i.x,h=lt[l+(t?2:0)],u=lt[l+(t?5:3)];let f;if(e>0)f=h-n-.001;else if(e<0)f=u+n+.001;else continue;if(Math.abs(f-c)>Math.abs(e)+.12){const m=[i.x-(lt[l]-n),lt[l+3]+n-i.x,i.z-(lt[l+2]-n),lt[l+5]+n-i.z],g=Math.min(...m);g==m[0]?i.x=lt[l]-n-.001:g==m[1]?i.x=lt[l+3]+n+.001:g==m[2]?i.z=lt[l+2]-n-.001:i.z=lt[l+5]+n+.001;continue}t?(i.z=f,i.vz*=0):(i.x=f,i.vx*=0)}}const _e={t:0,nx:0,ny:0,nz:0,id:-1,thick:!1};function fn(i,t,e,n,s,r,o,a=!1){let l=o;_e.id=-1,_e.nx=0,_e.ny=1,_e.nz=0;const c=1/(Math.abs(n)<1e-9?1e-9*(n<0?-1:1):n),h=1/(Math.abs(s)<1e-9?1e-9*(s<0?-1:1):s),u=1/(Math.abs(r)<1e-9?1e-9*(r<0?-1:1):r);let f=Math.floor((i+wt)/Bi),m=Math.floor((e+wt)/Bi);const g=n>0?1:-1,v=r>0?1:-1;let p=((f+(n>0?1:0))*Bi-wt-i)*c,d=((m+(r>0?1:0))*Bi-wt-e)*u;const _=Math.abs(Bi*c),x=Math.abs(Bi*u);let M=0;for(;M<l;){if(f>=0&&m>=0&&f<On&&m<On)for(const T of vs[m*On+f]){const b=T*7,E=lt[b+6];if(E==5&&!a||_e.thick&&lt[b+3]-lt[b]<.6&&lt[b+5]-lt[b+2]<.6)continue;let P=(lt[b]-i)*c,B=(lt[b+3]-i)*c,Y=Math.min(P,B),U=Math.max(P,B),D=0;P=(lt[b+1]-t)*h,B=(lt[b+4]-t)*h;const F=Math.min(P,B);F>Y&&(Y=F,D=1),U=Math.min(U,Math.max(P,B)),P=(lt[b+2]-e)*u,B=(lt[b+5]-e)*u;const I=Math.min(P,B);if(I>Y&&(Y=I,D=2),U=Math.min(U,Math.max(P,B)),!(Y>U||U<0||Y>=l)){if(E&&E<5){let H=-1;const N=Math.max(0,Y);for(let $=0;$<=8;$++){const k=N+(U-N)*$/8,j=t+s*k,q=Du(b,i+n*k,e+r*k);if(j<q&&j>q-.35){H=k;break}}H>=0&&H<l&&(l=H,_e.id=T,_e.nx=0,_e.ny=1,_e.nz=0);continue}Y<0||(l=Y,_e.id=T,_e.nx=D==0?-Math.sign(n):0,_e.ny=D==1?-Math.sign(s):0,_e.nz=D==2?-Math.sign(r):0)}}if(p<d?(M=p,p+=_,f+=g):(M=d,d+=x,m+=v),f<0&&g<0||m<0&&v<0||f>=On&&g>0||m>=On&&v>0)break}let y=0,S=1.2;const w=Math.min(l,o);for(t-xt(i,e);y<w;){const T=Math.min(w,y+S),b=t+s*T-xt(i+n*T,e+r*T);if(b<0){let E=y,P=T;for(let B=0;B<7;B++){const Y=(E+P)/2;t+s*Y-xt(i+n*Y,e+r*Y)<0?P=Y:E=Y}if(P<l){l=P,_e.id=-2;const B=i+n*P,Y=e+r*P,U=1,D=xt(B-U,Y)-xt(B+U,Y),F=xt(B,Y-U)-xt(B,Y+U),I=Math.hypot(D,2*U,F);_e.nx=D/I,_e.ny=2*U/I,_e.nz=F/I}break}y=T,S=Math.max(1.2,Math.min(14,b*.55))}return _e.t=l,l}const Bo=(i,t,e,n,s,r)=>{const o=n-i,a=s-t,l=r-e,c=Math.hypot(o,a,l);return c<.01||fn(i,t,e,o/c,a/c,l/c,c,!0)>=c-.05},Qt=1200,wi=new Uint8Array(Qt*Qt);function g1(){for(let i=0;i<Qt;i++)for(let t=0;t<Qt;t++){const e=t-wt+.5,n=i-wt+.5;(xt(e,n)<Vn-.6||br(e,n)>1.15)&&(wi[i*Qt+t]=1)}for(let i=0;i<lt.length;i+=7){if(lt[i+6]==5)continue;const t=lt[i]-.3,e=lt[i+3]+.3,n=lt[i+2]-.3,s=lt[i+5]+.3;for(let r=Math.max(0,Math.floor(n+wt+.5));r<=Math.min(Qt-1,Math.floor(s+wt-.5));r++)for(let o=Math.max(0,Math.floor(t+wt+.5));o<=Math.min(Qt-1,Math.floor(e+wt-.5));o++){const a=o-wt+.5,l=r-wt+.5,c=xt(a,l);let h=c;ko[r*Qt+o]>c&&(h=ko[r*Qt+o]),lt[i+4]>h+Fu&&lt[i+1]<h+1.7&&(wi[r*Qt+o]=1)}}}const ko=new Float32Array(Qt*Qt).fill(-99),_o=new Float32Array(Qt*Qt),Xa=new Int32Array(Qt*Qt),Ya=new Int32Array(Qt*Qt);let Mo=0;function v1(i,t,e,n,s=2600){const r=v=>Dt(Math.floor(v+wt),0,Qt-1);let o=r(t)*Qt+r(i),a=r(n)*Qt+r(e);if(wi[a]){let v=-1;for(let p=1;p<5&&v<0;p++)for(let d=0;d<12;d++){const _=r(n+Math.sin(d/12*6.283)*p)*Qt+r(e+Math.cos(d/12*6.283)*p);if(!wi[_]){v=_;break}}if(v<0)return null;a=v}Mo++;const l=a%Qt,c=a/Qt|0,h=v=>{const p=Math.abs(v%Qt-l),d=Math.abs((v/Qt|0)-c);return Math.max(p,d)+.41*Math.min(p,d)},u=[o],f=[h(o)];_o[o]=0,Xa[o]=Mo,Ya[o]=-1;let m=0;const g=v=>{for(;v;){const p=v-1>>1;if(f[p]<=f[v])break;const d=f[p],_=u[p];f[p]=f[v],u[p]=u[v],f[v]=d,u[v]=_,v=p}};for(;u.length&&m++<s;){const v=u[0],p=u.pop(),d=f.pop();if(u.length){u[0]=p,f[0]=d;let M=0;for(;;){let y=2*M+1;if(y>=u.length||(y+1<u.length&&f[y+1]<f[y]&&y++,f[y]>=f[M]))break;const S=f[y],w=u[y];f[y]=f[M],u[y]=u[M],f[M]=S,u[M]=w,M=y}}if(v==a){const M=[];let y=v;for(;y>=0;)M.push(y%Qt-wt+.5,(y/Qt|0)-wt+.5),y=Ya[y];const S=[];for(let b=M.length-2;b>=0;b-=2)S.push(M[b],M[b+1]);const w=[];let T=0;for(;T<S.length-2;){let b=Math.min(S.length-2,T+44);for(;b>T+2&&!xc(S[T],S[T+1],S[b],S[b+1]);)b-=2;w.push(S[b],S[b+1]),T=b}return w.length?w:[e,n]}const _=v%Qt,x=v/Qt|0;for(let M=0;M<8;M++){const y=[1,-1,0,0,1,1,-1,-1][M],S=[0,0,1,-1,1,-1,1,-1][M],w=_+y,T=x+S;if(w<0||T<0||w>=Qt||T>=Qt)continue;const b=T*Qt+w;if(wi[b]||M>3&&(wi[x*Qt+w]||wi[T*Qt+_]))continue;const E=_o[v]+(M>3?1.41:1);(Xa[b]!=Mo||E<_o[b]-.001)&&(Xa[b]=Mo,_o[b]=E,Ya[b]=v,u.push(b),f.push(E+h(b)),g(u.length-1))}}return null}function xc(i,t,e,n){const s=Math.hypot(e-i,n-t),r=Math.ceil(s*2);for(let o=0;o<=r;o++){const a=i+(e-i)*o/r,l=t+(n-t)*o/r;if(wi[Dt(Math.floor(l+wt),0,Qt-1)*Qt+Dt(Math.floor(a+wt),0,Qt-1)])return!1}return!0}const G={conc:0,plas:1,brick:2,asph:3,corr:4,plank:5,tile:6,inner:7,rubble:8,grass:9,soil:10,rock:11,sand:12,paint:13,bag:14,floor:15},Uu=[3.9,4.6,1.9,4,2.6,2,2.6,3.2,3.2,3.4,3.2,4.5,4,2.4,1.5,2.4],Ti=60,An=wt*2/Ti,oi={y:null};class Go{constructor(){this.h=[],this.hb=0,this.p=[],this.n=[],this.u=[],this.c=[],this.m=[],this.i=[],this.v=0}}const ta=[],Rr=[];for(let i=0;i<An*An;i++)ta.push(new Go),Rr.push(new Go);let _c=null;function Yc(i){const t=_c=new Go;return i(),_c=null,Ou(t)}const zu=(i,t,e=!1)=>_c||(e?Rr:ta)[Dt(Math.floor((t+wt)/Ti),0,An-1)*An+Dt(Math.floor((i+wt)/Ti),0,An-1)],$c=[1,1,1],Iu=(i,t,e,n,s,r,o,a,l,c,h,u)=>(i.p.push(t,e,n),i.n.push(s*127,r*127,o*127,0),i.u.push(a,l),i.c.push(c[0]*200,c[1]*200,c[2]*200,h*255),i.m.push(u),i.h.push(e-(oi.y??i.hb)),i.v++);function Ho(i,t,e,n=$c,s=1,r){const[o,a,l,c]=t;i.hb=Math.min(o[1],a[1],l[1],c[1]);let h=a[0]-o[0],u=a[1]-o[1],f=a[2]-o[2],m=l[0]-o[0],g=l[1]-o[1],v=l[2]-o[2],p=u*v-f*g,d=f*m-h*v,_=h*g-u*m;const x=Math.hypot(p,d,_)||1;p/=x,d/=x,_/=x;const M=1/Uu[e],y=Math.abs(p),S=Math.abs(d),w=Math.abs(_),T=t.map((b,E)=>{let P,B;return r?(P=r[E][0]*M,B=r[E][1]*M):S>.94?(P=b[0]*M,B=b[2]*M):y>w?(P=b[2]*M,B=-b[1]*M/Math.max(.35,Math.sqrt(1-d*d))):(P=b[0]*M,B=-b[1]*M/Math.max(.35,Math.sqrt(1-d*d))),Iu(i,b[0],b[1],b[2],p,d,_,P,B,n,Array.isArray(s)?s[E]:s,e)});i.i.push(T[0],T[1],T[2],T[0],T[2],T[3])}function we(i,t,e,n,s,r,o,a=!0,l=0){if(n<=i||s<=t||r<=e)return;const c=oi.y==null;c&&(oi.y=t);const h=zu((i+n)/2,(e+r)/2,!a),u=Array.isArray(o)?o:[o,o,o,o,o,o],f=[[[i,t,e],[i,t,r],[i,s,r],[i,s,e]],[[n,t,r],[n,t,e],[n,s,e],[n,s,r]],[[i,t,e],[n,t,e],[n,t,r],[i,t,r]],[[i,s,r],[n,s,r],[n,s,e],[i,s,e]],[[n,t,e],[i,t,e],[i,s,e],[n,s,e]],[[i,t,r],[n,t,r],[n,s,r],[i,s,r]]];for(let m=0;m<6;m++){const g=u[m];g&&Ho(h,f[m],g.m,g.c||$c,g.ao??1)}c&&(oi.y=null),a&&He(i,t,e,n,s,r,0,l||(Array.isArray(o)?o.find(m=>m)?.m??0:o.m))}const x1=new C,_1=new C;function ae(i,t,e,n=$c,s=1,r=!1){const o=i.index?i.toNonIndexed():i,a=o.attributes.position,l=o.attributes.normal,c=t.elements[12],h=t.elements[14],u=zu(c,h,r),f=new se().getNormalMatrix(t),m=1/Uu[e];u.hb=t.elements[13]-1;for(let g=0;g<a.count;g+=3){const v=[0,1,2].map(y=>new C().fromBufferAttribute(a,g+y).applyMatrix4(t)),p=x1.subVectors(v[1],v[0]).cross(_1.subVectors(v[2],v[0])),d=Math.abs(p.x),_=Math.abs(p.y),x=Math.abs(p.z),M=_>d&&_>x?1:d>x?0:2;for(let y=0;y<3;y++){const S=v[y],w=new C().fromBufferAttribute(l,g+y).applyMatrix3(f).normalize();u.i.push(Iu(u,S.x,S.y,S.z,w.x,w.y,w.z,(M==0?S.z:S.x)*m,(M==1?S.z:-S.y)*m,n,s,e))}}}let ei;function Ur(){if(ei)return ei;const i=256,t=new Uint8Array(i*i*4);for(let e=0;e<4;e++){let n=e*7919+13;const s=()=>(n=n*16807%2147483647)/2147483647,r=new Float32Array(i*i);let o=1,a=0;for(const l of[4,8,16,32,64]){const c=Array.from({length:l*l},s);a+=o;for(let h=0;h<i;h++)for(let u=0;u<i;u++){const f=u/i*l,m=h/i*l,g=f|0,v=m|0;let p=f-g,d=m-v;p=p*p*(3-2*p),d=d*d*(3-2*d);const _=(x,M)=>c[M%l*l+x%l];r[h*i+u]+=o*((_(g,v)*(1-p)+_(g+1,v)*p)*(1-d)+(_(g,v+1)*(1-p)+_(g+1,v+1)*p)*d)}o*=.62}for(let l=0;l<i*i;l++)t[l*4+e]=Math.max(0,Math.min(255,((r[l]/a-.5)*1.7+.5)*255))}return ei=new Qs(t,i,i,1023),ei.wrapS=ei.wrapT=1e3,ei.generateMipmaps=!0,ei.minFilter=1008,ei.magFilter=1006,ei.needsUpdate=!0,ei}let Cr=!0;const M1=i=>{Cr=i};let Mc=4;const y1=i=>{Mc=i};let ea,na;async function b1(i=512,t=512){const e=async(n,s,r)=>{const o=await ze(n),a=o.image,l=a.width/4,c=document.createElement("canvas");c.width=c.height=s;const h=c.getContext("2d",{willReadFrequently:!0}),u=new Uint8Array(s*s*4*16);for(let m=0;m<16;m++)h.drawImage(a,m%4*l,(m>>2)*l,l,l,0,0,s,s),u.set(h.getImageData(0,0,s,s).data,m*s*s*4);const f=new Dc(u,s,s,16);return f.format=1023,f.wrapS=f.wrapT=1e3,f.minFilter=1008,f.magFilter=1006,f.generateMipmaps=!0,f.anisotropy=r?Mc:Math.max(1,Mc>>1),r&&(f.colorSpace=Ie),f.needsUpdate=!0,o.dispose(),o.image=null,c.width=c.height=0,f.onUpdate=()=>{f.image.data=null,f.onUpdate=null},f};[ea,na]=await Promise.all([e(i>512?"surf_c2.webp":"surf_c.webp",i,!0),e(t>512?"surf_n2.webp":"surf_n.webp",t,!1)])}const Nu="vec3 tnApply(vec3 N,vec3 p,vec2 uv,vec3 m,float fd){vec3 q0=dFdx(p),q1=dFdy(p);vec2 s0=dFdx(uv),s1=dFdy(uv);vec3 a=cross(q1,N),b=cross(N,q0);vec3 T=a*s0.x+b*s1.x,B=a*s0.y+b*s1.y;float d=max(dot(T,T),dot(B,B));float k=d==0.?0.:fd/sqrt(d);return normalize(T*(m.x*k)+B*(m.y*k)+N*m.z);}",as=`vec3 skyL(vec3 n){float u=n.y*.5+.5;vec3 c=mix(vec3(.33,.31,.26),vec3(.46,.57,.77),u*u*(3.-2.*u));c+=vec3(.40,.37,.30)*pow(max(dot(n,vec3(.42,.74,-.5253)),0.),1.5)*.55;return c;}
float ign(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}`;function $a(i=0,t=!1){const e=new _n({roughness:1,metalness:0});return e.onBeforeCompile=n=>{n.uniforms.sc={value:ea},n.uniforms.sn={value:na},n.uniforms.fd={value:i},n.uniforms.nz={value:Ur()},n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 tuv;attribute vec4 tint;attribute float layer,hgt;varying vec2 vT;varying vec4 vTi;varying float vL,vH;varying vec3 vWp;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vT=tuv;vTi=tint;vL=layer;vH=hgt;vWp=position;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
precision highp sampler2DArray;uniform sampler2DArray sc,sn;uniform sampler2D nz;uniform float fd;varying vec2 vT;varying vec4 vTi;varying float vL,vH;varying vec3 vWp;vec4 wN;`+Nu+as).replace("#include <map_fragment>",`float vd=length(vViewPosition);${i?"if(smoothstep(fd*.72,fd,vd)>ign(gl_FragCoord.xy))discard;":""}
        float L=floor(vL+.5);vec4 wc=texture(sc,vec3(vT,L),-.35);wN=texture(sn,vec3(vT,L),-.35);
        vec4 zn=texture2D(nz,vec2(vWp.x*.021+vWp.z*.016,vWp.y*.011+vWp.z*.006-vWp.x*.004));float mac=.72+.36*zn.g,gr=.08+.27*zn.r;
        ${Cr?`{// a second reading, turned and shifted, breaks up the repeat of flaked and stained walls
          vec2 t2=vT*.731+vec2(.37,.61);float q=smoothstep(.40,.60,zn.b);vec4 w2=texture(sc,vec3(t2,L)),n2=texture(sn,vec3(t2,L));float on=step(.5,L)*step(L,1.5)*q;wc=mix(wc,w2,on);wN=mix(wN,n2,on);}`:""}
        diffuseColor.rgb=wc.rgb*(vTi.rgb*1.275)*(.72+.75*gr)*(.8+.22*mac);
        float nd=1.-smoothstep(4.,17.,vd);if(nd>.01){vec4 dt=texture(sn,vec3(vT*5.3+.37,L==13.||L==4.?13.:0.));wN.xy+=(dt.xy-.5)*.5*nd;diffuseColor.rgb*=1.+(dt.x+dt.y-1.)*.4*nd;}
        // splashed dirt and damp low on the walls
        float dl=smoothstep(1.5,-.05,vH+(gr-.2)*3.)*step(-.6,vH);diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.52,.47,.38)+vec3(.012,.010,.006),dl*.72);
        ${t?"diffuseColor.rgb*=vec3(.12,.10,.09);":""}`).replace("#include <roughnessmap_fragment>","float roughnessFactor=min(1.,wN.b+dl*.2);").replace("#include <normal_fragment_maps>","normal=tnApply(normal,-vViewPosition,vT,normalize(vec3(wN.xy*2.-1.,.86)),faceDirection);").replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
reflectedLight.directDiffuse*=smoothstep(-.02,.10,dot(normalize(vNormal)*faceDirection,normalize((viewMatrix*vec4(.42,.74,-.5253,0.)).xyz)));{vec3 nw=inverseTransformDirection(normal,viewMatrix);vec3 sl=skyL(nw);reflectedLight.indirectDiffuse+=sl*diffuseColor.rgb;float fr=pow(1.-max(dot(normal,normalize(vViewPosition)),0.),4.)*(1.-roughnessFactor)*.5;reflectedLight.indirectSpecular+=skyL(reflect(-inverseTransformDirection(normalize(vViewPosition),viewMatrix),nw))*(fr+.04*(1.-roughnessFactor));}`).replace("#include <aomap_fragment>","reflectedLight.indirectDiffuse*=vTi.a;reflectedLight.indirectSpecular*=vTi.a*vTi.a;")},e.customProgramCacheKey=()=>"w"+(Cr?1:0)+(i?1:0)+(t?1:0),e}function S1(i,t){return{big:Sh(ta,i,!0),small:Sh(Rr,t,!1)}}function w1(i){const t=function(){this.array=null};for(const e in i.attributes)i.attributes[e].onUpload(t);i.index&&i.index.onUpload(t)}function Sh(i,t,e){const n=[];return i.forEach((s,r)=>{if(!s.v)return;const o=Ou(s);o.computeBoundingSphere(),w1(o);const a=new ce(o,t);a.castShadow=e,a.receiveShadow=!0,a.matrixAutoUpdate=!1,n.push(a),i[r]=new Go}),n}function Ou(i){const t=new Te;return t.setAttribute("position",new oe(new Float32Array(i.p),3)),t.setAttribute("normal",new oe(new Int8Array(i.n),4,!0)),t.setAttribute("tuv",new oe(new Float32Array(i.u),2)),t.setAttribute("tint",new oe(new Uint8Array(i.c.map(e=>e>255?255:e)),4,!0)),t.setAttribute("hgt",new oe(new Float32Array(i.h),1)),t.setAttribute("layer",new oe(new Uint8Array(i.m),1)),t.setIndex(i.v>65535?new oe(new Uint32Array(i.i),1):new oe(new Uint16Array(i.i),1)),t.computeBoundingSphere(),t.computeBoundingBox(),t}const Q=Qo(90210),it=(i,t)=>i+(t-i)*Q(),Ye=[{n:"Greyhall",x:20,z:10,r:150},{n:"Millbrook",x:-330,z:-270,r:74},{n:"Foundry",x:340,z:-60,r:92},{n:"Camp Sable",x:60,z:355,r:88},{n:"Orchard Farm",x:-300,z:250,r:62},{n:"Saltmarsh",x:330,z:290,r:66},{n:"North Quarry",x:130,z:-350,r:62},{n:"Mast Hill",x:-240,z:-20,r:26},{n:"Lighthouse",x:-60,z:-500,r:22}],Ei=[],Ws=[],ki=[],Gs=[],Bu=[],ku=(i,t,e,n=0)=>Ws.push({x:i,y:t,z:e,q:n,g:t-xt(i,e)<1.2}),Ln=[],pn=(i,t,e)=>Ln.every(n=>Math.hypot(n.x-i,n.z-t)>n.r+e);function E1(){for(const n of Ye)n.y=0;const i=(n,s)=>{const r=Math.hypot(n,s*1.02)+(hi(n*.006+9,s*.006,3,3)-.5)*150,o=1-Hn(430,585,r),a=hi(n*.0042+3,s*.0042+8,5,1),l=Hn(.5,.78,hi(n*.0028+20,s*.0028+4,3,5));let c=-9+o*(13.5+a*20+l*44*Hn(.3,.7,a));return c+=(hi(n*.03,s*.03,3,9)-.5)*2.4*o,c},t={Greyhall:12,Millbrook:14,Foundry:9,"Camp Sable":10,"Orchard Farm":12,Saltmarsh:3.2,"North Quarry":9,"Mast Hill":50,Lighthouse:13};Ye.forEach(n=>n.y=t[n.n]);for(let n=0;n<=Le;n++)for(let s=0;s<=Le;s++){const r=s*on-wt,o=n*on-wt;let a=i(r,o);for(const l of Ye){const c=Math.hypot(r-l.x,o-l.z);if(l.n=="Mast Hill"){a=dt(a,l.y,1-Hn(16,120,c));continue}if(l.n=="Lighthouse"){a=dt(a,l.y,1-Hn(18,64,c));continue}if(l.n=="North Quarry"){const h=Hn(46,62,c)*(1-Hn(62,128,c));a=dt(a,l.y,1-Hn(44,64,c)),a+=h*19*(.55+.9*ci(r*.03,o*.03,4))*(o>l.z-10&&Math.abs(r-l.x)<16&&o>l.z?0:1);continue}a=dt(a,l.y+(ci(r*.02,o*.02,2)-.5)*.6,1-Hn(l.r+2,l.r+62,c))}xn[n*(Le+1)+s]=a}Ye[0];const e=(...n)=>Ei.push(n);e([-10,-120],[-6,-160],[36,-215],[92,-262],[130,-300]),e([-116,-24],[-150,-30],[-200,-90],[-262,-190],[-330,-222]),e([152,28],[190,24],[232,2],[262,-40],[300,-50]),e([44,144],[42,180],[32,222],[52,268]),e([-116,80],[-140,88],[-190,130],[-248,190],[-290,205]),e([340,30],[352,110],[338,180],[330,232]),e([140,340],[205,330],[270,318]),e([-262,-190],[-190,-300],[-110,-400],[-62,-480]),e([-190,130],[-225,60],[-238,8]),e([-240,280],[-140,330],[-28,352]);for(const n of Ei){const s=Lr(n),r=s.map(a=>xt(a[0],a[1]));for(let a=0;a<14;a++)for(let l=1;l<r.length-1;l++)r[l]=(r[l-1]+r[l]*2+r[l+1])/4;const o=new Map;s.forEach((a,l)=>{const c=Math.round((a[0]+wt)/on),h=Math.round((a[1]+wt)/on);for(let u=h-4;u<=h+4;u++)for(let f=c-4;f<=c+4;f++){if(f<0||u<0||f>Le||u>Le)continue;const m=Math.hypot(f*on-wt-a[0],u*on-wt-a[1]),g=u*(Le+1)+f,v=o.get(g);(!v||m<v[0])&&o.set(g,[m,r[l]])}}),o.forEach(([a,l],c)=>{xn[c]=dt(xn[c],l,1-Hn(5.5,17,a))})}}function Lr(i,t=3){const e=new fu(i.map(n=>new C(n[0],0,n[1])),!1,"centripetal");return e.getSpacedPoints(Math.ceil(e.getLength()/t)).map(n=>[n.x,n.z])}const Hi=(i,t)=>[i[0]*t,i[1]*t,i[2]*t];let pi=class{constructor(t,e,n,s,r=null){this.x=t,this.z=e,this.y=n,this.r=s,this.dmg=r}p(t,e){const n=this.r;return n==0?[this.x+t,this.z+e]:n==1?[this.x-e,this.z+t]:n==2?[this.x-t,this.z-e]:[this.x+e,this.z-t]}top(t,e){return this.dmg?this.dmg(t,e):1e9}box(t,e,n,s,r,o,a,l=!0){const c=this.p(t,n),h=this.p(s,o);let u=a;if(Array.isArray(a)){[[0,1,4,5],[5,4,0,1],[1,0,5,4],[4,5,1,0]][this.r];const m=[[0,1,4,5],[5,4,0,1],[1,0,5,4],[4,5,1,0]][this.r];u=[a[m[0]],a[m[1]],a[2],a[3],a[m[2]],a[m[3]]]}const f=oi.y;oi.y=this.y,we(Math.min(c[0],h[0]),this.y+e,Math.min(c[1],h[1]),Math.max(c[0],h[0]),this.y+r,Math.max(c[1],h[1]),u,l),oi.y=f}stairs(t,e,n,s,r,o,a,l=G.conc,c=.5,h=[.9,.9,.9]){const u=Math.round((o-r)/.2),f=a<3;for(let p=0;p<u;p++){const d=p/u,_=(p+1)/u,x=r+(o-r)*_,M=a==1||a==3?d:1-_,y=a==1||a==3?_:1-d,S=f?dt(t,n,M):t,w=f?dt(t,n,y):n,T=f?e:dt(e,s,M),b=f?s:dt(e,s,y);this.box(S,Math.max(r,x-.42),T,w,x,b,{m:l,ao:c,c:h},!1)}const m=this.p(t,e),g=this.p(n,s),v=[[0,1,2,3,4],[0,3,4,2,1],[0,2,1,4,3],[0,4,3,1,2]][this.r][a];He(Math.min(m[0],g[0]),this.y+r,Math.min(m[1],g[1]),Math.max(m[0],g[0]),this.y+o,Math.max(m[1],g[1]),v,l)}spot(t,e,n,s=0){const r=this.p(t,n);ku(r[0],this.y+e,r[1],s)}mesh(t,e,n,s,r,o,a=1,l=0,c=0,h=0,u=1){const f=this.p(e,s);ae(t,new Ot().compose(new C(f[0],this.y+n,f[1]),new Me().setFromEuler(new bn(c,l-this.r*Math.PI/2,h,"YXZ")),new C(u,u,u)),r,o,a)}quad(t,e,n,s=1,r){const o=t.map(c=>{const h=this.p(c[0],c[2]);return[h[0],this.y+c[1],h[1]]}),a=this.p(0,0),l=oi.y;oi.y=this.y,Ho(ta[Dt(Math.floor((a[1]+wt)/Ti),0,An-1)*An+Dt(Math.floor((a[0]+wt)/Ti),0,An-1)],o,e,n,s,r),oi.y=l}wall(t,e,n,s,r,o,a,l,c,h,u=[],f=[.5,.46,.4]){const m=new Set([n,s]);if(u.forEach(d=>{m.add(d.a),m.add(d.b)}),this.dmg){const d=Math.max(1,Math.round((s-n)/.85));for(let _=1;_<d;_++)m.add(n+(s-n)*_/d)}const g=[...m].filter(d=>d>=n-1e-6&&d<=s+1e-6).sort((d,_)=>d-_),v=[];for(let d=0;d<g.length-1;d++){if(g[d+1]-g[d]<1e-4)continue;const _=(g[d]+g[d+1])/2;let x=r+o;if(this.dmg&&(x=Math.min(x,t?this.top(e,_):this.top(_,e))),x<=r+.05)continue;let M=[[r,x]];for(const S of u)if(S.a<=_&&S.b>=_){const w=[];for(const[T,b]of M)S.y0>T&&w.push([T,Math.min(b,S.y0)]),S.y1<b&&w.push([Math.max(T,S.y1),b]);M=w.filter(T=>T[1]-T[0]>.02)}const y=v[v.length-1];y&&Math.abs(y.b-g[d])<1e-5&&y.s.length==M.length&&y.s.every((S,w)=>Math.abs(S[0]-M[w][0])<1e-4&&Math.abs(S[1]-M[w][1])<1e-4)?y.b=g[d+1]:v.push({a:g[d],b:g[d+1],s:M})}const p={m:G.conc,c:[.8,.78,.75],ao:.8};for(const d of v)for(const[_,x]of d.s)t?this.box(e-a/2,_,d.a,e+a/2,x,d.b,l>0?[h,c,p,p,p,p]:l<0?[c,h,p,p,p,p]:[h,h,p,p,p,p]):this.box(d.a,_,e-a/2,d.b,x,e+a/2,l>0?[p,p,p,p,h,c]:l<0?[p,p,p,p,c,h]:[p,p,p,p,h,h]);if(f)for(const d of u){const _=(d.a+d.b)/2;if(this.dmg&&(t?this.top(e,_):this.top(_,e))<d.y1+.25)continue;const x={m:G.paint,c:f,ao:.8},M=.07,y=a/2+.03,S=(w,T,b,E)=>t?this.box(e-y,b,w,e+y,E,T,x,!1):this.box(w,b,e-y,T,E,e+y,x,!1);if(S(d.a-.02,d.a+M,d.y0,d.y1),S(d.b-M,d.b+.02,d.y0,d.y1),S(d.a+M,d.b-M,d.y1-M,d.y1+.02),!d.door){S(d.a-.06,d.b+.06,d.y0-.03,d.y0+.05);const w=.022,T=(b,E,P,B)=>t?this.box(e-w,P,b,e+w,B,E,x,!1):this.box(b,P,e-w,E,B,e+w,x,!1);Q()<.7&&T(_-.025,_+.025,d.y0+.05,d.y1-M)}}}floor(t,e,n,s,r,o,a,l,c=[]){const h=new Set([t,n]),u=new Set([e,s]);if(c.forEach(g=>{h.add(g[0]),h.add(g[2]),u.add(g[1]),u.add(g[3])}),this.dmg){for(let g=t+1.1;g<n-.3;g+=1.1)h.add(g);for(let g=e+1.1;g<s-.3;g+=1.1)u.add(g)}const f=[...h].filter(g=>g>=t&&g<=n).sort((g,v)=>g-v),m=[...u].filter(g=>g>=e&&g<=s).sort((g,v)=>g-v);for(let g=0;g<m.length-1;g++){let v=-1;const p=d=>{v>=0&&this.box(f[v],r-o,m[g],f[d],r,m[g+1],[l,l,l,a,l,l]),v=-1};for(let d=0;d<f.length-1;d++){const _=(f[d]+f[d+1])/2,x=(m[g]+m[g+1])/2,M=!c.some(y=>_>y[0]&&_<y[2]&&x>y[1]&&x<y[3])&&this.top(_,x)>r+(r>.5?.75:-.1);M&&v<0&&(v=d),M||p(d)}p(f.length-1)}}nav(t,e,n,s,r){const o=this.p(t,e),a=this.p(n,s);for(let l=Math.floor(Math.min(o[1],a[1])+wt);l<=Math.max(o[1],a[1])+wt;l++)for(let c=Math.floor(Math.min(o[0],a[0])+wt);c<=Math.max(o[0],a[0])+wt;c++)c>=0&&l>=0&&c<Qt&&l<Qt&&(ko[l*Qt+c]=Math.max(ko[l*Qt+c],this.y+r))}};const Zn=(i,t,e,n,s=1.15,r=1.25,o=.95)=>{const a=[];for(let l=0;l<n;l++){const c=dt(i,t,(l+.5)/n);a.push({a:c-s/2,b:c+s/2,y0:e+o,y1:e+o+r})}return a},yc=[[1,.96,.86],[.86,.92,.95],[.98,.86,.74],[.84,.9,.8],[1,1,.98],[.9,.82,.76],[.78,.84,.9]],jc=(i,t,e,n,s)=>{const r=(Q()<.5?-1:1)*i/2,o=(Q()<.5?-1:1)*t/2;return(a,l)=>{const c=Math.hypot(a-r,l-o)/Math.hypot(i,t),h=(ci(a*.55+s,l*.55,s|0)-.5)*3.2+(ci(a*1.7+s,l*1.7,3)-.5)*1.3;return Math.max(.9+h*.3,e*(1-n)+c*e*n*1.65+h)}},Gu=[0,1,2].map(i=>{const t=new Hc(1,2),e=t.attributes.position,n=Qo(i+5),s=n()*50;for(let o=0;o<e.count;o++){const a=e.getX(o),l=e.getY(o),c=e.getZ(o),h=.72+.55*hi(a*1.3+s,c*1.3+l*1.7+s,3,i);e.setXYZ(o,a*h,l*h*.8,c*h)}return t.computeVertexNormals(),T1(t)});function T1(i){const t=i.attributes.position,e=new Map,n=i.attributes.normal,s=r=>`${t.getX(r).toFixed(3)},${t.getY(r).toFixed(3)},${t.getZ(r).toFixed(3)}`;for(let r=0;r<t.count;r++){const o=e.get(s(r))||new C;o.add(new C().fromBufferAttribute(n,r)),e.set(s(r),o)}for(let r=0;r<t.count;r++){const o=e.get(s(r)).clone().normalize();n.setXYZ(r,o.x,o.y,o.z)}return i}const Hu=new Wn(1,1,1);function gr(i,t,e,n,s=G.rubble){const r=xt(i,t),o=new Ot;ae(Gu[0],o.compose(new C(i,r-.15,t),new Me().setFromAxisAngle(new C(0,1,0),Q()*6),new C(e,n*1.15,e*it(.7,1))),s,[.95,.93,.9],.85);for(let a=0;a<5+e*2;a++){const l=Q()*6.28,c=Math.sqrt(Q())*e*1.25,h=it(.18,.62);ae(Hu,o.compose(new C(i+Math.cos(l)*c,r+n*Math.max(0,1-c/e)*.8+h*.12,t+Math.sin(l)*c),new Me().setFromEuler(new bn(Q()*3,Q()*3,Q()*3)),new C(h*it(.8,2),h*.5,h)),Q()<.7?G.conc:G.brick,[.95,.92,.88],.9)}n>.55&&He(i-e*.55,r-1,t-e*.5,i+e*.55,r+n*.62,t+e*.5,0,G.rubble)}function wh(i,t,e){const n=xt(i,t),s=new Ot,r=Q()*6;ae(Gu[Q()*3|0],s.compose(new C(i,n+e*.18,t),new Me().setFromEuler(new bn(it(-.3,.3),r,it(-.3,.3))),new C(e*it(.9,1.4),e,e)),G.rock,[1,.98,.95],1),He(i-e*.72,n-2,t-e*.62,i+e*.72,n+e*.72,t+e*.62,0,G.rock),Ln.push({x:i,z:t,r:e})}const Sr=(i,t,e,n=1.1,s=G.plank)=>{we(i-n/2,t,e-n/2,i+n/2,t+n,e+n/2,{m:s,c:[1,.95,.85]});const r={m:s,c:[.72,.66,.58]};for(const o of[-1,1])for(const a of[-1,1])we(i+o*n/2-(o>0?.08:.04),t,e+a*n/2-(a>0?.08:.04),i+o*n/2+(o>0?.04:.08),t+n+.03,e+a*n/2+(a>0?.04:.08),r,!1)},Zc=[[.7,.3,.22],[.26,.42,.55],[.38,.46,.34],[.78,.66,.4],[.55,.56,.57]];function zi(i,t,e,n=xt(i,t),s=!1){const r=Zc[Q()*5|0],o=6.1,a=2.45,l=2.6,c={m:G.corr,c:r},h={m:G.corr,c:Hi(r,.7),ao:.35},u=new pi(i,t,n,e?0:1);s?(u.box(-o/2,0,-a/2,o/2,.14,a/2,[c,c,c,{m:G.plank,ao:.4},c,c]),u.box(-o/2,l-.1,-a/2,o/2,l,a/2,[c,c,h,c,c,c]),u.box(-o/2,.14,-a/2,o/2,l-.1,-a/2+.08,[c,c,c,c,c,h]),u.box(-o/2,.14,a/2-.08,o/2,l-.1,a/2,[c,c,c,c,h,c]),u.box(-o/2,.14,-a/2+.08,-o/2+.08,l-.1,a/2-.08,[c,h,c,c,c,c]),u.spot(-1.6,.16,0,1),u.nav(-o/2,-a/2,o/2,a/2,.14)):u.box(-o/2,0,-a/2,o/2,l,a/2,c);const f={m:G.paint,c:Hi(r,.75)};for(const m of[-1,1])for(const g of[-1,1])u.box(m*o/2-.09,0,g*a/2-.09,m*o/2+.09,l+.04,g*a/2+.09,f,!1);u.box(-o/2,l-.02,-a/2-.05,o/2,l+.05,-a/2+.06,f,!1),u.box(-o/2,l-.02,a/2-.06,o/2,l+.05,a/2+.05,f,!1),Ln.push({x:i,z:t,r:3.4})}function ja(i,t,e,n=1){for(let s=0;s<n;s++){const r=e?i+s*2.3:i,o=e?t:t+s*2.3,a=xt(r,o),l=new pi(r,o,a,e?0:1),c={m:G.conc,c:[1.1,1.08,1.04]};l.box(-1.08,-.2,-.32,1.08,.26,.32,c),l.box(-1.08,.26,-.19,1.08,.9,.19,c)}}function yo(i,t,e,n=4,s=1.05){const r=xt(i,t),o=new pi(i,t,r,e?0:1),a={m:G.bag};o.box(-n/2,-.2,-.34,n/2,s*.5,.34,a),o.box(-n/2+.12,s*.5,-.27,n/2-.12,s,.27,a)}function A1(i,t,e=7){const n=xt(i,t),s={m:G.paint,c:[.42,.44,.46]};we(i-.08,n,t-.08,i+.08,n+e,t+.08,s),we(i-.05,n+e-.1,t-.05,i+1.5,n+e,t+.05,s,!1),we(i+1.1,n+e-.2,t-.12,i+1.7,n+e-.08,t+.12,s,!1)}const R1=new Ne(.36,.36,.24,12).rotateX(Math.PI/2);function zs(i,t,e,n=Q()<.5){const s=xt(i,t)+.02,r=n?[.34,.3,.28]:Zc[Q()*5|0],o=new Ot().compose(new C(i,s,t),new Me().setFromEuler(new bn(0,e,it(-.03,.03))),new C(1,1,1)),a=(v,p,d,_,x,M)=>ae(v,new Ot().makeTranslation(p,d,_).premultiply(o),x,M,.9);a(C1,0,0,0,G.paint,r),a(L1,0,0,0,G.paint,Hi(r,.55)),a(P1,0,0,0,G.paint,[.08,.1,.12]);for(const v of[-1.35,1.35])for(const p of[-.82,.82])Q()<.85&&a(R1,v,.34,p,G.asph,[.45,.45,.45]);const l=Math.abs(Math.cos(e)),c=Math.abs(Math.sin(e)),h=2.05*l+.9*c,u=2.05*c+.9*l,f=Math.min(l,c)>.35?.72:1;He(i-h*f,s,t-u*f,i+h*f,s+.95,t+u*f,0,G.paint);const m=i-.2*Math.cos(e),g=t+.2*Math.sin(e);He(m-h*.45,s+.9,g-u*.45,m+h*.45,s+1.45,g+u*.45,0,G.paint),Ln.push({x:i,z:t,r:2.6})}const Kc=(i,t)=>{const e=new Gc(i.map(s=>new _t(s[0],s[1]))),n=new Jo(e,{depth:t-.12,bevelEnabled:!0,bevelSize:.06,bevelThickness:.06,bevelSegments:2,steps:1});return n.translate(0,0,-(t-.12)/2),n},C1=Kc([[-2.05,.32],[-1.8,.3],[-1.72,.55],[-1.5,.7],[-1.2,.7],[-.98,.55],[-.92,.26],[.92,.26],[.98,.55],[1.2,.7],[1.5,.7],[1.72,.55],[1.8,.3],[2.1,.34],[2.14,.62],[2.02,.82],[1,.95],[-1.95,.98],[-2.12,.75]],1.72),L1=Kc([[-1.7,.95],[-1.25,1.42],[.18,1.44],[.95,.95]],1.46),P1=Kc([[-1.5,.99],[-1.17,1.36],[.12,1.375],[.72,.99]],1.5),D1=(i,t,e)=>{const n=new C().subVectors(t,i),s=new Ne(e,e,n.length(),5,1);return s.applyQuaternion(new Me().setFromUnitVectors(new C(0,1,0),n.clone().normalize())),s.translate((i.x+t.x)/2,(i.y+t.y)/2,(i.z+t.z)/2),s},Oi=(i,t,e,n=G.paint,s=[.5,.5,.5])=>{const r=new C(...i),o=new C(...t),a=D1(r,o,e),l=(r.x+o.x)/2,c=(r.z+o.z)/2;a.translate(-l,0,-c),ae(a,new Ot().makeTranslation(l,0,c),n,s)};function bc(i,t,e,n,s,r,o=0){const a={m:G.plank,c:[.85,.75,.62],ao:.5},l=1+(Q()*2|0);if(!(i.top((t+n)/2,(e+s)/2)<r+2.4)){for(let c=0;c<l;c++){const h=Q(),u=it(t+.8,n-.8),f=Q()<.5?e+.5:s-.5;if(h<.35)i.box(u-.55,r,f-.25,u+.55,r+it(1.2,1.95),f+.25,a);else if(h<.7){i.box(u-.7,r+.68,f-.38,u+.7,r+.75,f+.38,a);for(const g of[-1,1])for(const v of[-1,1])i.box(u+g*(.7-.08)-.03,r,f+v*.3-.03,u+g*(.7-.08)+.03,r+.7,f+v*.3+.03,a,!1)}else i.box(u-.9,r,f-.42,u+.9,r+.42,f+.42,{m:G.inner,c:[.8,.84,.9],ao:.5}),i.box(u-.92,r,f-.44,u-.84,r+.85,f+.44,a,!1)}i.spot(it(t+.9,n-.9),r+.02,it(e+1.1,Math.max(e+1.2,s-1.1)),o),Q()<.55&&i.spot(it(t+.9,n-.9),r+.02,it(e+1.1,Math.max(e+1.2,s-1.1)),o)}}function Jc(i,t,e,n,s,r=.45,o=[1,1,1],a=G.tile){const l=t/2+r,c=e/2+r,h=r*s/(e/2);i.quad([[-l,n-h,c],[l,n-h,c],[l,n+s,0],[-l,n+s,0]],a,o),i.quad([[l,n-h,-c],[-l,n-h,-c],[-l,n+s,0],[l,n+s,0]],a,o);const u=[.6,.54,.46];i.quad([[-l,n-h-.1,c],[-l,n+s-.1,0],[l,n+s-.1,0],[l,n-h-.1,c]],G.plank,u,.62),i.quad([[l,n-h-.1,-c],[l,n+s-.1,0],[-l,n+s-.1,0],[-l,n-h-.1,-c]],G.plank,u,.62);for(const f of[1,-1])i.quad(f>0?[[-l,n-h-.12,f*c],[l,n-h-.12,f*c],[l,n-h,f*c],[-l,n-h,f*c]]:[[l,n-h-.12,f*c],[-l,n-h-.12,f*c],[-l,n-h,f*c],[l,n-h,f*c]],G.plank,u);for(let f=0;f<4;f++){const m=c*(1-f/4),g=c*(1-(f+1)/4),v=n-h+(s+h)*(f+.6)/4;for(const p of[1,-1]){const d=i.p(-l,p*m),_=i.p(l,p*g);He(Math.min(d[0],_[0]),i.y+v-.35,Math.min(d[1],_[1]),Math.max(d[0],_[0]),i.y+v,Math.max(d[1],_[1]),0,a)}}}function Vu(i,t,e,n,s,r,o){for(const a of[-1,1]){const l=a*t/2,c=[[l,n,e/2],[l,n,-e/2],[l,n+s,0],[l,n+s,0]],h=[[l-a*.2,n,-e/2],[l-a*.2,n,e/2],[l-a*.2,n+s,0],[l-a*.2,n+s,0]];a>0?(i.quad(c,r.m,r.c),i.quad(h,o.m,o.c,.45)):(i.quad([c[1],c[0],c[2],c[3]],r.m,r.c),i.quad([h[1],h[0],h[2],h[3]],o.m,o.c,.45))}}function Ii(i,t,e,n={}){const s=n.w||it(8.4,10.5),r=n.d||it(7.6,9),o=n.f||(Q()<.55?2:1),a=2.95,l=n.y??xt(i,t)+.22,c=.24,h=n.ruin?jc(s,r,o*a+.6,n.ruin,Q()*90):null,u=new pi(i,t,l,e,h),f=Q()<.42,m=yc[Q()*7|0],g={m:f?G.brick:G.plas,c:f?[1,1,1]:m},v={m:G.inner,c:yc[Q()*7|0],ao:.6},p=s/2,d=r/2;u.box(-p-.12,-1.6,-d-.12,p+.12,0,d+.12,[{m:G.conc},{m:G.conc},null,{m:Q()<.5?G.plank:G.floor,ao:.5},{m:G.conc},{m:G.conc}]),u.nav(-p,-d,p,d,0);const _=p-c/2-1.12,x=4.1,M=-d+c+.95,y=it(-.8,.6);for(let w=0;w<o;w++){const T=w*a,b=(D,F=1.15)=>({a:D-F/2,b:D+F/2,y0:T,y1:T+2.15,door:!0}),E=[.82,.8,.74],P=Zn(-p+.6,p-.6,T,3),B=Zn(-p+.6,p-.6,T,3);w||(P[1]=b(0,1.25),B[0]=b((-p+.6)*.66,1.2)),u.wall(0,d,-p-c/2,p+c/2,T,a,c,1,g,v,P,E),u.wall(0,-d,-p-c/2,p+c/2,T,a,c,-1,g,v,B,E);const Y=Zn(-d+.4,d-.4,T,2);u.wall(1,-p,-d+c/2,d-c/2,T,a,c,-1,g,v,Y,E),u.wall(1,p,-d+c/2,d-c/2,T,a,c,1,g,v,o>1?[Zn(-d+.4,d-.4,T,2)[1]]:Zn(-d+.4,d-.4,T,2),E);const U=-.5+it(-.2,.4);if(u.wall(1,y,-d+c/2,U,T,a,.14,0,v,v,[b(dt(-d,U,.55),1.15)],[.6,.5,.4]),u.wall(0,U,-p+c/2,y,T,a,.14,0,v,v,[b(dt(-p,y,.55),1.15)],[.6,.5,.4]),w<o-1||n.flat){const D=w<o-1?[[_-.02,M,p-c/2,M+x]]:[];u.floor(-p+c/2,-d+c/2,p-c/2,d-c/2,T+a,.2,w<o-1?{m:G.plank,ao:.5,c:[.9,.85,.78]}:{m:G.conc},{m:G.inner,ao:.5,c:[.8,.78,.74]},D),w<o-1&&u.stairs(_,M,p-c/2-.02,M+x,T,T+a,3,G.plank,.5,[.8,.7,.58])}bc(u,-p+.3,U+.2,p-1.6,d-.3,T,w?1:0),bc(u,-p+.3,-d+.3,y-.2,U-.2,T,1)}{const w={m:G.paint,c:[.62,.62,.6]};for(const[T,b]of[[-p+.3,d+.17],[p-.3,-d-.17]]){const E=h?h(T*.96,b*.96):o*a;E>2&&u.box(T-.045,.1,b-.045,T+.045,Math.min(E-.2,o*a),b+.045,w,!1)}if(!h&&Q()<.6){const T=-p*.55;u.box(T-.75,.02,d+.35,T+.75,.4,d+.42,{m:G.plank},!1),u.box(T-.75,.4,d+.32,T+.75,.45,d+.72,{m:G.plank},!1),u.box(T-.68,0,d+.36,T-.6,.4,d+.68,{m:G.plank},!1),u.box(T+.6,0,d+.36,T+.68,.4,d+.68,{m:G.plank},!1)}if(!h&&o==2){u.box(-1.3,a-.35,d+.12,1.3,a-.25,d+1.3,{m:G.tile},!1);for(const T of[-1.2,1.2])u.box(T-.05,0,d+1.15,T+.05,a-.35,d+1.25,{m:G.plank},!1)}}const S=o*a;if(h)Qc(u,s,r,2);else if(n.flat)for(const w of[-1,1])u.box(-p-.16,S-.2,w*d-.16,p+.16,S+.5,w*d+.16,g),u.box(w*p-.16,S-.2,-d+.16,w*p+.16,S+.5,d-.16,g);else{const w=it(1.9,2.6);u.floor(-p+c/2,-d+c/2,p-c/2,d-c/2,S+.02,.12,{m:G.plank,ao:.3},{m:G.inner,ao:.38}),Vu(u,s+c,r+c,S,w,g,v),Jc(u,s,r,S,w,.5,Q()<.6?[1,1,1]:[.62,.68,.72]);const T=-p*.5;u.box(T-.3,S+.4,-1,T+.3,S+w+.75,-.4,{m:G.brick})}u.box(-1,-.6,d+.12,1,-.02,d+1.1,{m:G.conc}),u.box((-p+.6)*.66-.8,-.6,-d-1,(-p+.6)*.66+.8,-.02,-d-.12,{m:G.conc}),Ln.push({x:i,z:t,r:Math.max(s,r)*.72})}function Qc(i,t,e,n){for(let s=0;s<n;s++){const r=Q()<.5?-1:1,o=Q()<.5,a=o?r*(t/2+1.2):it(-t/2,t/2),l=o?it(-e/2,e/2):r*(e/2+1.2);if(Math.abs(a)<1.8||Math.abs(a+t*.33)<1.6)continue;const c=i.p(a,l);gr(c[0],c[1],it(1.5,2.7),it(.7,1.4))}}const F1=new Ne(.29,.29,.88,16),U1=new $s(.3,.11,8,18).rotateX(Math.PI/2),Vo=(i,t,e,n=0,s=0,r=0)=>new Ot().compose(new C(i,t,e),new Me().setFromEuler(new bn(s,n,r,"YXZ")),new C(1,1,1));function Za(i,t,e=xt(i,t)){const n=[[.72,.3,.16],[.22,.36,.5],[.32,.36,.28],[.55,.54,.52]][Q()*4|0];ae(F1,Vo(i,e+.44,t,Q()*6),G.paint,n);for(const s of[.3,.59])ae(new $s(.292,.014,5,18).rotateX(Math.PI/2),Vo(i,e+s,t),G.paint,Hi(n,.9));He(i-.27,e,t-.27,i+.27,e+.88,t+.27,0,G.paint)}function Eh(i,t){const e=xt(i,t),n=2+(Q()*3|0);for(let s=0;s<n;s++)ae(U1,Vo(i+it(-.05,.05),e+.11+s*.21,t+it(-.05,.05)),G.asph,[.36,.36,.37]);He(i-.36,e,t-.36,i+.36,e+n*.21,t+.36,0,G.asph)}function Th(i,t,e=1){const n=xt(i,t);for(let s=0;s<e;s++){const r=n+s*.15,o={m:G.plank,c:[1.05,.95,.82]};for(let a=0;a<6;a++)we(i-.6,r+.11,t-.5+a*.18,i+.6,r+.135,t-.38+a*.18,o,!1);for(const a of[-.55,-.05,.45])we(i+a,r,t-.5,i+a+.1,r+.11,t+.52,o,!1)}e>2&&He(i-.6,n,t-.5,i+.6,n+e*.15,t+.52,0,G.plank)}function Ah(i,t,e){const n=xt(i,t),s=new pi(i,t,n,e?0:1),r={m:G.paint,c:[[.3,.42,.32],[.62,.44,.16],[.3,.34,.42]][Q()*3|0]};s.box(-1.1,.12,-.65,1.1,1.15,-.58,r),s.box(-1.1,.12,.58,1.1,1.15,.65,r),s.box(-1.1,.12,-.58,-1.03,1.15,.58,r),s.box(1.03,.12,-.58,1.1,1.15,.58,r),s.box(-1.03,.12,-.58,1.03,.7,.58,{m:G.rubble,ao:.7});for(const o of[-1,1])s.box(o*.35-.05,.2,-.68,o*.35+.05,1.1,.68,r,!1);s.box(-1.14,1.12,-.7,1.14,1.2,-.62,r,!1),s.box(-1.14,1.12,.62,1.14,1.2,.7,r,!1)}function z1(i,t,e,n,s,r,o,a){const l={m:G.paint,c:[.52,.53,.52]},c={m:G.paint,c:[.26,.27,.28]};for(const[h,u]of[[-1,1],[1,1],[1,-1]]){const f=h*(t-.35),m=u*(e+.2),g=Math.min(n*s,a(f*.96,m*.96)-.2);if(g>2){i.box(f-.05,.15,m-.05,f+.05,g,m+.05,l,!1);for(let v=1.2;v<g;v+=2.2)i.box(f-.075,v,m-.075,f+.075,v+.06,m+.075,c,!1);i.box(f-.05,.1,m-.05+(u>0?0:-.14),f+.05,.2,m+.05+(u>0?.14:0),l,!1)}}for(let h=1;h<n;h++)for(const u of r){const f=h*s;if(a(u,e*.98)<f+2.6)continue;const m=Q();if(m<.17)i.box(u+.35,f+.05,e+.14,u+1.15,f+.65,e+.5,{m:G.paint,c:[.88,.87,.82]},!1),i.mesh(new Ne(.23,.23,.02,14).rotateX(Math.PI/2),u+.66,f+.35,e+.51,G.paint,[.2,.2,.21]),i.box(u+.4,f-.02,e+.12,u+.46,f+.05,e+.5,c,!1),i.box(u+1.02,f-.02,e+.12,u+1.08,f+.05,e+.5,c,!1);else if(m<.3){i.box(u-1,f-.08,e+.12,u+1,f+.05,e+1.05,{m:G.conc,c:[.95,.93,.9]},!1);const g=i.p(u-1,e+.12),v=i.p(u+1,e+1.05);He(Math.min(g[0],v[0]),i.y+f-.08,Math.min(g[1],v[1]),Math.max(g[0],v[0]),i.y+f+.05,Math.max(g[1],v[1]),0,G.conc);for(let p=0;p<=10;p++)i.box(u-.98+p*.196-.012,f+.05,e+1,u-.98+p*.196+.012,f+.95,e+1.025,c,!1);for(const p of[-1,1])for(let d=0;d<4;d++)i.box(u+p*.985-.012,f+.05,e+.2+d*.22,u+p*.985+.012,f+.95,e+.225+d*.22,c,!1);i.box(u-1.02,f+.93,e+.98,u+1.02,f+.98,e+1.05,c,!1);for(const p of[-1,1])i.box(u+p-.025,f+.93,e+.12,u+p+.025,f+.98,e+1.05,c,!1)}else if(m<.42){const g=[[.62,.25,.2],[.75,.7,.58],[.28,.36,.44]][Q()*3|0],v=f+it(.9,1.2);i.quad([[u-.6,v,e+.17],[u+.6,v,e+.17],[u+.55,f+2.3,e+.15],[u-.55,f+2.3,e+.15]],G.inner,g,.8)}}if(o&&a(0,e*.98)>3){const h=[[.5,.2,.16],[.2,.32,.3],[.62,.5,.26],[.22,.28,.4]][Q()*4|0];i.box(-t+.5,2.62,e+.14,t-.5,3.05,e+.26,{m:G.paint,c:h},!1);for(const u of[-.5,.5]){const f=u*t-t*.38,m=u*t+t*.38;i.quad([[f,2.15,e+1.35],[m,2.15,e+1.35],[m,2.6,e+.15],[f,2.6,e+.15]],G.inner,Hi(h,1.35)),i.quad([[m,2.13,e+1.35],[f,2.13,e+1.35],[f,2.58,e+.15],[m,2.58,e+.15]],G.inner,h,.5),i.quad([[f,1.95,e+1.355],[m,1.95,e+1.355],[m,2.15,e+1.35],[f,2.15,e+1.35]],G.inner,Hi(h,1.2));for(const g of[f,m])i.box(g-.02,2.1,e+.15,g+.02,2.16,e+1.35,c,!1)}}}function $n(i,t,e,n={}){const s=n.w||16,r=n.d||11,o=n.f||4,a=3.1,l=.28,c=(n.y??xt(i,t))+.16,h=s/2,u=r/2,f=n.ruin?jc(s,r,o*a+.7,n.ruin,Q()*90):null,m=new pi(i,t,c,e,f),g=n.s??Q()*3|0,v=yc[Q()*7|0],p=g==0?{m:G.conc,c:[1.05,1.03,1]}:g==1?{m:G.plas,c:v}:{m:G.brick},d={m:G.inner,c:[.96,.95,.92],ao:.58},_={m:G.conc,c:[1.02,1,.97]};m.box(-h-.15,-1.8,-u-.15,h+.15,0,u+.15,[_,_,null,{m:G.floor,ao:.62},_,_]),m.nav(-h,-u,h,u,0);const x=Math.round(s/2.7),M=Math.max(2,Math.round(r/3)),y=4.6,S=-y/2-.4,w=-u+l/2;for(let E=0;E<o;E++){const P=E*a,B=(k,j=1.3)=>({a:k-j/2,b:k+j/2,y0:P,y1:P+2.25,door:!0}),Y=!E&&n.shop,U=[.34,.35,.36];let D=Zn(-h+.5,h-.5,P,x,1.45,1.5,.8);if(!E){const k=(x-1)/2|0;D=Y?Zn(-h+.4,h-.4,P,Math.max(3,x>>1),s/Math.max(3,x>>1)-.9,2.1,.35):D,D[Y?1:k]=B((D[Y?1:k].a+D[Y?1:k].b)/2,1.7)}const F=Zn(-h+.5,h-.5,P,x,1.45,1.2,1.1).filter(k=>k.b<S-.1||k.a>S+y+.1);if(!E){const k=F[F.length-1];k&&(F[F.length-1]=B((k.a+k.b)/2,1.3))}m.wall(0,u,-h-l/2,h+l/2,P,a,l,1,p,d,D,U),m.wall(0,-u,-h-l/2,h+l/2,P,a,l,-1,p,d,F,U);for(const k of[-1,1]){const j=Zn(-u+.4,u-.4,P,M,1.3,1.4,.85);E||(j[M-1]=B((j[M-1].a+j[M-1].b)/2,1.3)),m.wall(1,k*h,-u+l/2,u-l/2,P,a,l,k,p,d,j,U)}const I=w+3.1,H=Math.max(2,Math.round(s/5.2)),N=[];for(let k=0;k<H;k++)N.push(B(dt(-h,h,(k+.5)/H),1.25));if(!Y){m.wall(0,I,-h+l/2,h-l/2,P,a,.16,0,d,d,N,[.5,.42,.34]);for(let k=1;k<H;k++)m.wall(1,dt(-h,h,k/H),I+.08,u-l/2,P,a,.16,0,d,d,Q()<.5?[B(dt(I,u,.5),1.2)]:[],[.5,.42,.34])}{const k=E==o-1,j=k&&!n.roof?[]:[[S,w,S+y,w+1.45]];m.floor(-h+l/2,-u+l/2,h-l/2,u-l/2,P+a,.24,k?{m:G.conc,c:[.9,.88,.85]}:{m:G.floor,ao:.62},{m:G.inner,ao:.5,c:[.86,.85,.82]},j),(!k||n.roof)&&m.top(S+y/2,w+.7)>P+a-.6&&(m.stairs(S,w,S+y,w+1.4,P,P+a,1,G.conc,.45),m.box(S,P,w+1.42,S+y,P+.05,w+1.5,_,!1))}if(E<7)for(let k=0;k<H;k++)Q()<.72&&bc(m,dt(-h,h,k/H)+.4,I+.3,dt(-h,h,(k+1)/H)-.4,u-.4,P,E>1?2:1);E&&!f&&(m.box(-h-.24,P-.12,u+.1,h+.24,P+.06,u+.26,_,!1),m.box(-h-.24,P-.12,-u-.26,h+.24,P+.06,-u-.1,_,!1))}const T=Zn(-h+.5,h-.5,0,x,1.45,1.5,.8).map(E=>(E.a+E.b)/2);z1(m,h,u,o,a,T,!!n.shop,(E,P)=>f?f(E,P):1e9);const b=o*a;if(!f){const E={m:G.paint,c:[.62,.62,.6]};m.box(h*.3,b,-u*.5,h*.3+1.5,b+.9,-u*.5+1.1,E),m.box(h*.3+.2,b+.9,-u*.5+.2,h*.3+1.3,b+1,-u*.5+.9,{m:G.paint,c:[.2,.2,.2]},!1);for(let P=0;P<3;P++){const B=it(-h*.8,h*.8),Y=it(-u*.2,u*.8);m.box(B-.12,b,Y-.12,B+.12,b+it(.4,.9),Y+.12,E,!1)}m.mesh(new Ne(.75,.75,1.5,18),h*.62,b+1.35,u*.45,G.corr,[.8,.8,.78]);for(const P of[-.45,.45])for(const B of[-.45,.45])m.box(h*.62+P-.05,b,u*.45+B-.05,h*.62+P+.05,b+.6,u*.45+B+.05,E,!1)}if(f)Qc(m,s,r,3+(Q()*3|0));else{for(const E of[-1,1])m.box(-h-.2,b,E*u-.14,h+.2,b+.85,E*u+.14,p),m.box(E*h-.14,b,-u+.14,E*h+.14,b+.85,u-.14,p);m.box(-h*.6,b,u*.1,-h*.6+1.8,b+1.2,u*.1+1.4,{m:G.paint,c:[.7,.7,.7]})}m.box(-1.6,-.5,u+.15,1.6,-.03,u+1.2,_),Ln.push({x:i,z:t,r:Math.hypot(s,r)*.52})}function I1(i,t,e={}){const n=e.w||15,s=e.d||13,r=e.f||11,o=3.3,a=xt(i,t)+.15,l=jc(n,s,r*o,e.ruin||.55,Q()*90),c=new pi(i,t,a,e.r||0,l),h=n/2,u=s/2,f={m:G.conc,c:[.98,.95,.92]},m={m:G.conc,c:[.9,.88,.85],ao:.45},g={m:G.conc,c:[.9,.87,.84],ao:.55};c.box(-h-.3,-2,-u-.3,h+.3,0,u+.3,f),c.nav(-h,-u,h,u,0);const v=4.8,p=-v/2;for(let d=0;d<r;d++){const _=d*o,x=4,M=3;for(let y=0;y<=x;y++)for(let S=0;S<=M;S++){if(y>0&&y<x&&S>0&&S<M&&(y+S)%2)continue;const w=dt(-h+.25,h-.25,y/x),T=dt(-u+.25,u-.25,S/M),b=Math.min(_+o,c.top(w,T));b>_+.4&&c.box(w-.31,_,T-.31,w+.31,b,T+.31,d<3?m:f,d<8)}c.floor(-h-.25,-u-.25,h+.25,u+.25,_+o,.28,g,{m:G.conc,ao:.34,c:[.85,.83,.8]},d<7?[[p,-u+.5,p+v,-u+2]]:[]),d<7&&c.top(0,-u+1.2)>_+o-.5&&c.stairs(p,-u+.52,p+v,-u+1.95,_,_+o,1,G.conc,.5);for(let y=0;y<x;y++)for(const S of[-1,1])if(Q()<(d?.5:.35)){const w=dt(-h+.25,h-.25,y/x)+.26,T=dt(-h+.25,h-.25,(y+1)/x)-.26,b=Q()<.35;c.wall(0,S*(u-.1),w,T,_,o-.28,.2,S,f,m,b?[]:[{a:w+.5,b:T-.5,y0:_+.9,y1:_+2.5}],null)}for(let y=0;y<M;y++)for(const S of[-1,1])if(Q()<(d?.5:.3)){const w=dt(-u+.25,u-.25,y/M)+.26,T=dt(-u+.25,u-.25,(y+1)/M)-.26;c.wall(1,S*(h-.1),w,T,_,o-.28,.2,S,f,m,Q()<.3?[]:[{a:w+.6,b:T-.6,y0:_+.9,y1:_+2.5}],null)}d<6&&(c.spot(it(-h+1.5,h-1.5),_+.02,it(0,u-1.5),2),Q()<.6&&c.spot(it(-h+1.5,h-1.5),_+.02,it(0,u-1.5),1))}for(let d=0;d<16;d++){const _=it(-h,h),x=it(-u,u),M=Math.min(r*o,c.top(_,x)),y=c.p(_,x);Oi([y[0],a+M-.3,y[1]],[y[0]+it(-.7,.7),a+M+it(.8,2.3),y[1]+it(-.7,.7)],.035,G.paint,[.42,.32,.26])}Qc(c,n,s,6),Ln.push({x:i,z:t,r:Math.hypot(n,s)*.55})}function bi(i,t,e,n={}){const s=n.w||26,r=n.d||15,o=n.h||6.4,a=.18,l=xt(i,t)+.14,c=s/2,h=r/2,u=new pi(i,t,l,e),f=Zc[Q()*5|0],m=[dt(f[0],.8,.45),dt(f[1],.8,.45),dt(f[2],.8,.45)],g={m:G.corr,c:m},v={m:G.corr,c:Hi(m,.8),ao:.85},p={m:G.conc};u.box(-c-.2,-1.6,-h-.2,c+.2,0,h+.2,[p,p,null,{m:G.conc,ao:.8,c:[.86,.85,.83]},p,p]),u.nav(-c,-h,c,h,0);const d=(w,T,b=3.6)=>({a:w-T/2,b:w+T/2,y0:0,y1:b,door:!0}),_=(w,T,b)=>Zn(T,b,o-2.1,w,1.9,.9,.4);u.wall(0,h,-c,c,0,o,a,1,g,v,[d(-c*.5,4.4),d(c*.55,1.4,2.3),..._(5,-c+1,c-1)],[.4,.4,.4]),u.wall(0,-h,-c,c,0,o,a,-1,g,v,[d(c*.45,4.4),d(-c*.6,1.4,2.3),..._(5,-c+1,c-1)],[.4,.4,.4]);for(const w of[-1,1])u.wall(1,w*c,-h+a/2,h-a/2,0,o,a,w,g,v,[d(0,w>0?1.4:4,w>0?2.3:3.6)],[.4,.4,.4]);const x={m:G.paint,c:[.45,.46,.47],ao:.6};for(let w=0;w<=5;w++){const T=dt(-c+.25,c-.25,w/5);for(const b of[-1,1])u.box(T-.11,0,b*(h-.28)-.11,T+.11,o,b*(h-.28)+.11,x);u.box(T-.09,o-.1,-h+.2,T+.09,o+.12,h-.2,x,!1)}Vu(u,s+a,r+a,o,1.9,g,v),Jc(u,s,r,o,1.9,.3,Hi(m,.95),G.corr);const M=-h+3.4,y=-c+.2,S=-c+10;u.floor(y,-h+.2,S,M,3.1,.16,{m:G.plank,ao:.6},{m:G.plank,ao:.35}),u.stairs(S,-h+1.9,S+4.6,-h+3.3,0,3.1,2,G.paint,.6,[.5,.5,.52]);for(let w=0;w<3;w++)u.box(dt(y+.3,S-.3,w/2)-.09,0,M-.2,dt(y+.3,S-.3,w/2)+.09,3,M-.02,x);u.box(y,4,M-.05,S-0,4.06,M,x,!1),u.box(y,3.55,M-.05,S,3.6,M,x,!1),u.spot(-c+2.5,3.12,-h+1.6,2),u.spot(-c+6,3.12,-h+1.6,2);for(let w=0;w<7;w++){const T=it(-c+2,c-2),b=it(-h+4.4,h-3),E=u.p(T,b);if(Math.abs(T+c*.5)<3||Math.abs(T-c*.45)<2.6)continue;const P=it(1,1.45);Sr(E[0],l,E[1],P),Q()<.5&&Sr(E[0]+.1,l+P,E[1],P*.8)}for(let w=0;w<5;w++)u.spot(it(-c+1.5,c-1.5),.02,it(-h+4.6,h-1.2),1);Ln.push({x:i,z:t,r:Math.hypot(s,r)*.5})}function Ka(i,t,e=11,n=2.4){const s=xt(i,t);ae(new Ne(n,n,e,20,1),new Ot().makeTranslation(i,s+e/2,t),G.corr,[.85,.85,.84]),ae(new Fr(n+.15,1.4,20),new Ot().makeTranslation(i,s+e+.7,t),G.corr,[.7,.7,.7]),He(i-n*.85,s-1,t-n*.85,i+n*.85,s+e,t+n*.85,0,G.corr),Ln.push({x:i,z:t,r:n+1})}function N1(i,t){const e=xt(i,t),n=new pi(i,t,e,0),s={m:G.plank,c:[.8,.72,.6]};for(const r of[-1,1])for(const o of[-1,1])n.box(r*1.6-.12,-1,o*1.6-.12,r*1.6+.12,7.6,o*1.6+.12,s);n.floor(-2,-2,2,2,5,.16,s,{m:G.plank,ao:.6},[[-1.7,.6,-.2+0,1.9]]);for(const r of[-1,1])n.box(-2,5,r*2-.06,2,6,r*2+.06,s),n.box(r*2-.06,5,-2,r*2+.06,6,2,s);Jc(n,3.8,3.8,7.5,.9,.35,[.6,.62,.6],G.corr),n.stairs(-7.2,.65,-.4,1.85,0,5,1,G.plank,.8,[.8,.72,.6]),n.box(-2.1,5,.6,-1.9,6.1,1.9,{m:G.plank},!1),n.spot(1,5.02,-1,2),Ln.push({x:i,z:t,r:5})}function O1(i,t,e,n=7){const s=new pi(i,t,xt(i,t)+.03,e),r=[.62,.64,.48],o=2.4,a=2.6,l=(c,h=1)=>s.quad(c,G.inner,r,h);for(const c of[-1,1]){const h=[[-n/2,0,c*o],[n/2,0,c*o],[n/2,a,0],[-n/2,a,0]];l(c>0?h:[h[1],h[0],h[3],h[2]]),l((c>0?[h[1],h[0],h[3],h[2]]:h).map(u=>[u[0],u[1]-.03,u[2]*.98]),.4)}s.quad([[-n/2,0,-o],[-n/2,0,o],[-n/2,a,0],[-n/2,a,0]],G.inner,r),s.quad([[-n/2+.02,0,o],[-n/2+.02,0,-o],[-n/2+.02,a,0],[-n/2+.02,a,0]],G.inner,r,.4);for(let c=0;c<3;c++)for(const h of[-1,1]){const u=s.p(-n/2,h*o*(1-c/3)),f=s.p(n/2,h*o*(1-(c+1)/3));He(Math.min(u[0],f[0]),s.y+a*c/3,Math.min(u[1],f[1]),Math.max(u[0],f[0]),s.y+a*(c+.8)/3+.15,Math.max(u[1],f[1]),0,G.bag)}s.spot(-1.4,0,.2,1),s.spot(1,0,-.2,1),s.box(-n/2+.4,0,.6,-n/2+1.5,.6,1.3,{m:G.plank,ao:.5}),Ln.push({x:i,z:t,r:4.6})}function Qi(i,t,e,n,s=[]){const r=Math.hypot(e-i,n-t),o=Math.round(r/3),a=Math.abs(e-i)>Math.abs(n-t);for(let l=0;l<o;l++){const c=l/o,h=(l+1)/o,u=dt(i,e,c),f=dt(t,n,c),m=dt(i,e,h),g=dt(t,n,h);if(s.some(d=>Math.hypot((u+m)/2-d[0],(f+g)/2-d[1])<d[2]))continue;const v=Math.min(xt(u,f),xt(m,g))-.3,p={m:G.conc,c:[1.02,1,.97]};we(Math.min(u,m)-(a?0:.09),v,Math.min(f,g)-(a?.09:0),Math.max(u,m)+(a?0:.09),v+2.6,Math.max(f,g)+(a?.09:0),p),we(u-.16,v,f-.16,u+.16,v+2.85,f+.16,p,!1)}}function Ja(i,t,e,n){const s=Math.hypot(e-i,n-t),r=Math.round(s/2.4),o=Math.abs(e-i)>Math.abs(n-t);for(let a=0;a<r;a++){if(Q()<.14)continue;const l=dt(i,e,a/r),c=dt(t,n,a/r),h=dt(i,e,(a+1)/r),u=dt(t,n,(a+1)/r),f=(xt(l,c)+xt(h,u))/2,m={m:G.plank,c:[.9,.85,.76]};we(Math.min(l,h)-(o?0:.04),f-.3,Math.min(c,u)-(o?.04:0),Math.max(l,h)+(o?0:.04),f+1.05,Math.max(c,u)+(o?.04:0),m)}}const gn=[];function B1(){E1();const i=Ye[0],t=[-112,-62,-10,44,96,146].map(r=>r+i.x-20),e=[-126,-74,-24,28,80,130].map(r=>r+i.z-10);for(const r of t)gn.push([r-4.6,i.z-138,r+4.6,i.z+140,1]);for(const r of e)gn.push([i.x-142,r-4.6,i.x+140,r+4.6,1]);gn.push([i.x-136,i.z-134,i.x+134,i.z+136,2]);const n=new Set(["1,1","3,0","2,3","4,2","0,3"]);for(let r=0;r<5;r++)for(let o=0;o<5;o++){const a=t[r]+6.4,l=t[r+1]-6.4,c=e[o]+6.4,h=e[o+1]-6.4,u=(a+l)/2,f=(c+h)/2;if(gn.push([a-1.4,c-1.4,l+1.4,h+1.4,3]),r==2&&o==2){for(let p=0;p<7;p++){const d=p/7*6.28;gr(u+Math.cos(d)*11,f+Math.sin(d)*11,it(1.2,2),it(.6,1.1))}we(u-2.4,i.y-.5,f-2.4,u+2.4,i.y+1.1,f+2.4,{m:G.conc}),we(u-1.1,i.y+1.1,f-1.1,u+1.1,i.y+4.6,f+1.1,{m:G.conc,c:[.9,.88,.86]}),we(u-1.4,i.y+4.6,f-1.4,u+1.4,i.y+4.9,f+1.4,{m:G.conc});for(const p of[-1,1])yo(u+p*8,f+3,!1,5),yo(u+3,f+p*9,!0,5),ku(u+p*6,xt(u+p*6,f),f,2);continue}if(n.has(r+","+o)){I1(u-7,f+it(-3,3),{f:9+(Q()*5|0),ruin:it(.42,.62)}),$n(l-6.4,f,1,{w:Math.min(h-c-2,24),d:10,f:2+(Q()*2|0),ruin:.5,shop:Q()<.5}),Gs.push({x:u-7,y:i.y+20,z:f,s:1.3});continue}const m=l-a,g=h-c,v=()=>Q()<.62?it(.35,.72):0;Q()<.55?($n(u,h-6,0,{w:m-3,d:10.5,f:3+(Q()*3|0),ruin:v(),shop:Q()<.5,roof:Q()<.5}),$n(u-m*.23,c+6,2,{w:m*.5-1.5,d:10.5,f:2+(Q()*3|0),ruin:v(),roof:Q()<.5}),Q()<.7&&$n(u+m*.27,c+6,2,{w:m*.44-1.5,d:10,f:1+(Q()*2|0),ruin:v(),shop:!0})):($n(a+6,f,3,{w:g-3,d:10.5,f:3+(Q()*3|0),ruin:v(),roof:Q()<.5}),$n(l-6,f-g*.2,1,{w:g*.55-1,d:10.5,f:2+(Q()*3|0),ruin:v(),shop:Q()<.5}),Ii(l-6,f+g*.31,1,{f:1,flat:!0,ruin:Q()<.4?.5:0,w:8,d:8}));for(let p=0;p<2;p++){const d=it(a+13,l-13),_=it(c+13,h-13);Q()<.6&&pn(d,_,2)&&gr(d,_,it(1.4,2.6),it(.7,1.3))}}for(let r=0;r<34;r++){const o=Q()<.5,a=o?t[Q()*6|0]+it(-3,3):it(i.x-125,i.x+125),l=o?it(i.z-125,i.z+125):e[Q()*6|0]+it(-3,3);pn(a,l,3)&&(Q()<.55?zs(a,l,(o?Math.PI/2:0)+it(-.5,.5)):ja(a,l,o,1+(Q()*3|0)))}for(let r=0;r<30;r++){const o=t[Q()*6|0]+(Q()<.5?-5.4:5.4),a=it(i.z-120,i.z+120);e.every(l=>Math.abs(l-a)>7)&&A1(o,a)}for(let r=0;r<26;r++){const o=it(i.x-128,i.x+128),a=it(i.z-128,i.z+128);pn(o,a,2.4)&&gr(o,a,it(.9,2.2),it(.4,1.2))}{const r=(c,h)=>xt(c,h),o={m:G.conc,c:[1.12,1.1,1.06]},a={c:[.98,.96,.9]};for(let c=0;c<5;c++)for(let h=0;h<5;h++){const u=t[c]+4.7,f=t[c+1]-4.7,m=e[h]+4.7,g=e[h+1]-4.7,v=12;for(let p=0;p<v;p++){const d=dt(u,f,p/v),_=dt(u,f,(p+1)/v);for(const y of[m,g])if(Q()>.05){const S=r((d+_)/2,y);we(d+.02,S-.3,y-.13,_-.02,S+.11,y+.13,o,!1)}const x=dt(m,g,p/v),M=dt(m,g,(p+1)/v);for(const y of[u,f])if(Q()>.05){const S=r(y,(x+M)/2);we(y-.13,S-.3,x+.02,y+.13,S+.11,M-.02,o,!1)}}}const l=(c,h,u,f)=>{pn(c,h,.2);const m=(v,p)=>xt(c+v,h+p)+.018,g=Rr[Dt(Math.floor((h+wt)/Ti),0,An-1)*An+Dt(Math.floor((c+wt)/Ti),0,An-1)];Ho(g,[[c-u,m(-u,f),h+f],[c+u,m(u,f),h+f],[c+u,m(u,-f),h-f],[c-u,m(-u,-f),h-f]],G.plas,a.c,1)};for(const c of t)for(let h=i.z-132;h<i.z+136;h+=6)Q()<.72&&e.every(u=>Math.abs(u-h)>7)&&l(c,h,.075,1.5);for(const c of e)for(let h=i.x-136;h<i.x+134;h+=6)Q()<.72&&t.every(u=>Math.abs(u-h)>7)&&l(h,c,1.5,.075);for(const c of t)for(const h of e){if(Q()<.7)for(let u=-3;u<=3;u++)Q()<.85&&l(c+u*1.15,h+6.2,.24,1.3);if(Q()<.7)for(let u=-3;u<=3;u++)Q()<.85&&l(c+6.2,h+u*1.15,1.3,.24)}for(let c=0;c<30;c++){const h=Q()<.5,u=h?t[Q()*6|0]+it(-2.4,2.4):it(i.x-120,i.x+120),f=h?it(i.z-120,i.z+120):e[Q()*6|0]+it(-2.4,2.4);ae(new Ne(.36,.36,.03,20),Vo(u,xt(u,f)+.008,f),G.paint,[.3,.3,.31])}for(let c=0;c<96;c++){const h=Q()<.5,u=h?t[Q()*6|0]+(Q()<.5?-5.9:5.9):it(i.x-128,i.x+128),f=h?it(i.z-128,i.z+128):e[Q()*6|0]+(Q()<.5?-5.9:5.9);if(!pn(u,f,1.2)||t.some(g=>!h&&Math.abs(g-u)<6)||e.some(g=>h&&Math.abs(g-f)<6))continue;const m=Q();m<.4?Za(u,f):m<.52?Eh(u,f):m<.68?Th(u,f,1+(Q()*5|0)):m<.8?Ah(u,f,!h):m<.9?Sr(u,xt(u,f),f,it(.6,1)):Za(u,f)}for(let c=0;c<420;c++){const h=it(i.x-134,i.x+134),u=it(i.z-134,i.z+134);if(!pn(h,u,.1))continue;const f=it(.05,.16);if(Q()<.35){const g=xt(h,u)+.012,v=Q()*3,p=it(.12,.22),d=Math.cos(v)*p,_=Math.sin(v)*p;Ho(Rr[Dt(Math.floor((u+wt)/Ti),0,An-1)*An+Dt(Math.floor((h+wt)/Ti),0,An-1)],[[h-d-_,g,u-_+d],[h+d-_,g+.01,u+_+d],[h+d+_,g,u+_-d],[h-d+_,g+.015,u-_-d]],G.inner,[1.15,1.12,1.02])}else ae(Hu,new Ot().compose(new C(h,xt(h,u)+f*.2,u),new Me().setFromEuler(new bn(Q()*3,Q()*3,Q()*3)),new C(f*it(1,2),f*.6,f)),Q()<.6?G.conc:G.brick)}for(let c=0;c<16;c++){const h=t[1+(Q()*4|0)],u=it(i.z-110,i.z+110),f=it(7,9.5);if(e.some(g=>Math.abs(g-u)<8))continue;let m=[h-7.2,xt(h,u)+f,u];for(let g=1;g<=6;g++){const v=g/6,p=[h-7.2+14.4*v,xt(h,u)+f-Math.sin(v*Math.PI)*.8,u+v*it(.2,.5)];Oi(m,p,.013,G.asph,[.28,.28,.28]),m=p}}}Gs.push({x:-40,y:16,z:70,s:1},{x:110,y:16,z:-60,s:1.1});{const r=Ye[1];gn.push([r.x-60,r.z+40,r.x+62,r.z+48,1],[r.x-4,r.z-60,r.x+4,r.z+44,1]);for(const[o,a,l]of[[-44,24,0],[-22,24,0],[22,26,0],[46,24,0],[-22,-4,3],[22,-6,1],[-24,-34,3],[23,-36,1],[-46,60,2],[-18,62,2],[14,61,2],[42,62,2]])Ii(r.x+o+it(-1.5,1.5),r.z+a,l==3?1:l==1?3:l),Q()<.6&&Ja(r.x+o-7,r.z+a+(l==2?8:-8),r.x+o+7,r.z+a+(l==2?8:-8));$n(r.x-52,r.z-18,3,{w:12,d:9,f:3,s:1,roof:!0}),zs(r.x+8,r.z+44,.2),zs(r.x-2,r.z-20,1.5)}{const r=Ye[2];gn.push([r.x-74,r.z-66,r.x+76,r.z+80,3],[r.x-6,r.z-66,r.x+5,r.z+90,1],[r.x-80,r.z+6,r.x+78,r.z+15,1]),bi(r.x-34,r.z-26,0,{w:38,d:20,h:8}),bi(r.x+38,r.z-30,1,{w:30,d:18}),bi(r.x-38,r.z+42,0,{w:30,d:16}),bi(r.x+42,r.z+44,0,{w:26,d:15});for(let a=0;a<4;a++)Ka(r.x+16+a%2*6.2,r.z-52+(a>>1)*6.2,11,2.5);for(let a=0;a<9;a++){const l=r.x-14+a%3*8,c=r.z+22+(a/3|0)*5.4;Math.abs(l-r.x)<7||(zi(l,c,!0,void 0,Q()<.3),Q()<.4&&zi(l,c,!0,xt(l,c)+2.62))}const o=34;for(const a of[-26,14])ae(new Ne(1.5,2.2,o,18),new Ot().makeTranslation(r.x+a,r.y+o/2,r.z+5-14),G.brick,[.95,.9,.86]),He(r.x+a-1.8,r.y-1,r.z-9-1.8,r.x+a+1.8,r.y+o,r.z-9+1.8,0,G.brick),Gs.push({x:r.x+a,y:r.y+o,z:r.z-9,s:.8});$n(r.x+2,r.z-54,0,{w:18,d:10,f:3,s:0,roof:!0}),Qi(r.x-80,r.z-72,r.x+80,r.z-72),Qi(r.x-80,r.z-72,r.x-80,r.z+84,[[r.x-80,r.z+10,9]]),Qi(r.x-80,r.z+84,r.x+80,r.z+84,[[r.x,r.z+84,9]])}{const r=Ye[3];gn.push([r.x-70,r.z-66,r.x+72,r.z+64,3],[r.x-14,r.z-90,r.x-4,r.z+60,1],[r.x-70,r.z-6,r.x+84,r.z+4,1]);for(let o=0;o<3;o++)$n(r.x-42,r.z-46+o*18+(o>1?14:0),0,{w:26,d:9.5,f:o==1?2:1,s:1,roof:o==1});bi(r.x+38,r.z-36,0,{w:34,d:22,h:8});for(let o=0;o<6;o++)O1(r.x+14+o%3*17,r.z+20+(o/3|0)*17,1);$n(r.x-44,r.z+42,0,{w:20,d:11,f:3,s:0,roof:!0});for(const[o,a]of[[-68,-64],[70,-64],[70,60],[-68,60]])N1(r.x+o*.92+5,r.z+a*.92);Qi(r.x-76,r.z-70,r.x+78,r.z-70,[[r.x-9,r.z-70,8]]),Qi(r.x-76,r.z+68,r.x+78,r.z+68,[[r.x+20,r.z+68,6]]),Qi(r.x-76,r.z-70,r.x-76,r.z+68,[[r.x-76,r.z-1,8]]),Qi(r.x+78,r.z-70,r.x+78,r.z+68,[[r.x+78,r.z-1,8]]);for(let o=0;o<8;o++)yo(r.x+it(-60,64),r.z+it(-14,14),Q()<.5,it(3,5));ja(r.x-12,r.z-76,!0,2),zi(r.x+62,r.z+6,!1),zi(r.x+62,r.z+14,!1,void 0,!0),Gs.push({x:r.x+58,y:r.y+4,z:r.z-10,s:.7})}{const r=Ye[4];gn.push([r.x-6,r.z-54,r.x+4,r.z+30,4],[r.x-34,r.z-20,r.x+40,r.z+24,4]),Ii(r.x-24,r.z-12,3,{f:2}),Ii(r.x-26,r.z+16,3,{f:1}),bi(r.x+26,r.z-10,0,{w:24,d:14,h:5.6}),bi(r.x+24,r.z+22,0,{w:18,d:11,h:4.6}),Ka(r.x+44,r.z-4,9,2.1),Ka(r.x+44,r.z+3,9,2.1);for(let o=0;o<14;o++){const a=r.x+it(-54,56),l=r.z+it(32,58),c=xt(a,l);pn(a,l,1.4)&&(ae(new Ne(.75,.75,1.3,16).rotateZ(Math.PI/2),new Ot().makeRotationY(Q()*3).setPosition(a,c+.72,l),G.sand,[1.05,.92,.58]),He(a-.7,c-.2,l-.7,a+.7,c+1.4,l+.7,0,G.sand),Ln.push({x:a,z:l,r:1}))}Ja(r.x-54,r.z+30,r.x+56,r.z+30),Ja(r.x-54,r.z+30,r.x-54,r.z+60),zs(r.x+4,r.z+4,.8,!1)}{const r=Ye[5];gn.push([r.x-52,r.z-48,r.x+56,r.z+50,3]),bi(r.x-24,r.z-26,0,{w:28,d:15}),$n(r.x+30,r.z-34,0,{w:16,d:10,f:2,s:1,roof:!0});for(let o=0;o<26;o++){const a=r.x-40+o%5*13+it(-.5,.5),l=r.z+2+(o/5|0)*7.2;Q()<.2||(zi(a,l,!0,void 0,Q()<.25),Q()<.38&&zi(a+it(-.4,.4),l,!0,xt(a,l)+2.62))}r.y+.2;for(const o of[-1,1])for(const a of[-1,1])Oi([r.x+36+o*4,r.y-1,r.z+20+a*8],[r.x+36+o*3,r.y+22,r.z+20+a*6],.3,G.paint,[.75,.52,.2]);we(r.x+32,r.y+22,r.z+13,r.x+40,r.y+23,r.z+27,{m:G.paint,c:[.75,.52,.2]}),we(r.x+34.6,r.y+23,r.z-8,r.x+37.4,r.y+24.4,r.z+52,{m:G.paint,c:[.75,.52,.2]})}{const r=Ye[6];gn.push([r.x-36,r.z-34,r.x+36,r.z+44,4]),bi(r.x-14,r.z-14,0,{w:20,d:12,h:5.4}),Ii(r.x+22,r.z-12,0,{f:1,flat:!0});for(let o=0;o<12;o++){const a=r.x+it(-38,38),l=r.z+it(-36,36);pn(a,l,3)&&wh(a,l,it(1.2,3))}for(let o=0;o<5;o++){const a=r.x+it(-30,30),l=r.z+it(4,34);pn(a,l,4)&&gr(a,l,it(2.4,4),it(1.4,2.4))}zi(r.x+18,r.z+12,!1,void 0,!0),zs(r.x-6,r.z+16,.6,!1)}{const r=Ye[7],o=xt(r.x,r.z),a=46;for(let l=0;l<8;l++){const c=l/8,h=(l+1)/8,u=2.4*(1-c*.86),f=2.4*(1-h*.86);for(const[m,g]of[[-1,-1],[1,-1],[1,1],[-1,1]]){Oi([r.x+m*u,o+a*c,r.z+g*u],[r.x+m*f,o+a*h,r.z+g*f],.09,G.paint,l%2?[.8,.78,.75]:[.7,.26,.2]);const[v,p]=[[1,-1],[1,1],[-1,1],[-1,-1]][[[-1,-1],[1,-1],[1,1],[-1,1]].findIndex(d=>d[0]==m&&d[1]==g)];Oi([r.x+m*u,o+a*c,r.z+g*u],[r.x+v*f,o+a*h,r.z+p*f],.05,G.paint,[.6,.6,.6])}}He(r.x-1.8,o,r.z-1.8,r.x+1.8,o+12,r.z+1.8,5),Ii(r.x+10,r.z+6,0,{f:1,flat:!0,w:8,d:7}),yo(r.x-8,r.z+6,!1,5),zi(r.x-6,r.z-9,!0,void 0,!0)}{const r=Ye[8],o=xt(r.x,r.z);ae(new Ne(2.3,3.4,20,24),new Ot().makeTranslation(r.x,o+10,r.z),G.plas,[1.08,1.05,1]),ae(new Ne(3.1,3.1,.5,24),new Ot().makeTranslation(r.x,o+20.2,r.z),G.conc),ae(new Ne(1.7,1.7,2.6,12),new Ot().makeTranslation(r.x,o+21.7,r.z),G.paint,[.3,.34,.38]),ae(new Fr(2.3,1.6,16),new Ot().makeTranslation(r.x,o+23.8,r.z),G.paint,[.66,.24,.2]),He(r.x-2.5,o-1,r.z-2.5,r.x+2.5,o+20.4,r.z+2.5,0,G.plas),Ii(r.x+11,r.z+5,1,{f:1}),Ln.push({x:r.x,z:r.z,r:5})}const s=[[-120,-210],[-430,-60],[-170,-160],[210,-190],[250,130],[160,220],[-120,240],[-90,420],[-420,120],[430,120],[-215,-400],[240,-330],[180,440],[-350,-120],[-60,-300],[400,-220]];for(const[r,o]of s){let a=[r,o],l=9;for(let c=0;c<40;c++){const h=r+it(-30,30),u=o+it(-30,30),f=br(h,u);xt(h,u)>3&&f<l&&pn(h,u,10)&&tc(h,u)>12&&(l=f,a=[h,u])}l<.25&&(k1(a[0],a[1],9),Ii(a[0],a[1],Q()*4|0,{ruin:Q()<.35?.5:0}),Q()<.6&&Sr(a[0]+8,xt(a[0]+8,a[1]),a[1]+3))}for(const r of Ei){const o=Lr(r,30);o.forEach((a,l)=>{if(l<1||l>o.length-2)return;const c=Q();if(c<.2)zs(a[0]+it(-2,2),a[1]+it(-2,2),Q()*6);else if(c<.32){const h=Q()<.5;ja(a[0]-2,a[1],h,2)}})}for(const r of[Ei[0],Ei[2],Ei[3],Ei[1]]){const o=Lr(r,34);let a=null;o.forEach((l,c)=>{const h=o[Math.min(o.length-1,c+1)],u=o[Math.max(0,c-1)],f=Math.atan2(h[1]-u[1],h[0]-u[0]),m=l[0]-Math.sin(f)*8,g=l[1]+Math.cos(f)*8,v=xt(m,g);if(!pn(m,g,1)){a=null;return}Oi([m,v-.5,g],[m+it(-.2,.2),v+8.4,g],.13,G.plank,[.72,.62,.5]),He(m-.14,v,g-.14,m+.14,v+8,g+.14,0,G.plank);const p=-Math.sin(f)*.9,d=Math.cos(f)*.9;if(Oi([m-p,v+7.7,g-d],[m+p,v+7.7,g+d],.06,G.plank,[.7,.6,.5]),a)for(const _ of[-1,1]){let x=[a[0]+_*a[3],a[1],a[2]+_*a[4]];for(let M=1;M<=5;M++){const y=M/5,S=[dt(a[0]+_*a[3],m+_*p,y),dt(a[1],v+7.75,y)-Math.sin(y*Math.PI)*1.1,dt(a[2]+_*a[4],g+_*d,y)];Oi(x,S,.014,G.asph,[.3,.3,.3]),x=S}}a=[m,v+7.75,g,p,d]})}for(let r=0;r<260;r++){const o=it(-540,540),a=it(-540,540);xt(o,a)<1||!pn(o,a,3)||tc(o,a)<8||Rh(o,a,8)||(br(o,a)>.35||Q()<.35)&&wh(o,a,it(.6,2.9))}for(let r=0;r<14e3&&ki.length<2100;r++){const o=it(-560,560),a=it(-560,560);if(xt(o,a)<2.2||br(o,a)>.75||tc(o,a)<7||Rh(o,a,-4)||!pn(o,a,1.6)||hi(o*.011+40,a*.011,3,21)<.47&&Q()<.965||ki.some(u=>Math.abs(u.x-o)<2.6&&Math.abs(u.z-a)<2.6))continue;const h=Q()<.1?2:hi(o*.008,a*.008+70,2,33)>.5?0:1;ki.push({x:o,z:a,s:it(.75,1.3),k:h,a:Q()*6.28})}{const r=Ye[4];for(let o=0;o<6;o++)for(let a=0;a<5;a++)ki.push({x:r.x-50+o*8+it(-.6,.6),z:r.z-52+a*7+it(-.6,.6),s:it(.55,.7),k:1,a:Q()*6})}for(let r=0;r<26;r++){const o=i.x+it(-125,125),a=i.z+it(-125,125);pn(o,a,1.2)&&ki.push({x:o,z:a,s:it(.6,.9),k:2,a:Q()*6})}for(const r of ki){const o=xt(r.x,r.z),a=r.k==1?.2*r.s:.24*r.s;He(r.x-a,o-.5,r.z-a,r.x+a,o+6*r.s,r.z+a,0,G.plank)}for(const r of Ye.slice(1,7))for(let o=0;o<30;o++){const a=r.x+it(-r.r*.85,r.r*.85),l=r.z+it(-r.r*.85,r.r*.85);if(!pn(a,l,1.5)||gn.some(h=>h[4]==1&&a>h[0]&&a<h[2]&&l>h[1]&&l<h[3]))continue;const c=Q();c<.42?Za(a,l):c<.55?Eh(a,l):c<.75?Th(a,l,1+(Q()*5|0)):c<.84?Ah(a,l,Q()<.5):Sr(a,xt(a,l),l,it(.6,1.1)),Ln.push({x:a,z:l,r:.8})}for(const[r,o]of[[-318,-218],[262,-18],[26,236],[-262,196],[336,206],[60,-240],[-150,-52],[200,16],[-120,-392],[176,334],[10,150],[-60,340],[-236,20],[112,-300]])Bu.push({x:r+it(-3,3),z:o+it(-3,3),a:Q()*6.28})}function k1(i,t,e){const n=Math.floor((i-e-8+wt)/on),s=Math.ceil((i+e+8+wt)/on),r=Math.floor((t-e-8+wt)/on),o=Math.ceil((t+e+8+wt)/on),a=xt(i,t);for(let l=r;l<=o;l++)for(let c=n;c<=s;c++){const h=Math.hypot(c*on-wt-i,l*on-wt-t),u=l*(Le+1)+c;xn[u]=dt(xn[u],a,1-Hn(e,e+8,h))}}let Qa=null;function tc(i,t){Qa||(Qa=Ei.flatMap(n=>Lr(n,4)));let e=1e9;for(const n of Qa){const s=(n[0]-i)**2+(n[1]-t)**2;s<e&&(e=s)}return Math.sqrt(e)}const Rh=(i,t,e)=>Ye.some(n=>n.n!="Mast Hill"&&n.n!="Lighthouse"&&Math.hypot(i-n.x,t-n.z)<n.r+e-(n.n=="North Quarry"?16:0)),Cn=new C(.42,.74,-.5253).normalize(),Wu=new qt(.6,.545,.49),js={value:0};Yt.fog_pars_vertex=`#ifdef USE_FOG
varying vec3 vFogP;
#endif`;Yt.fog_vertex=`#ifdef USE_FOG
vFogP=mvPosition.xyz;
#endif`;Yt.fog_pars_fragment=`#ifdef USE_FOG
uniform vec3 fogColor;varying vec3 vFogP;uniform float fogDensity;
#endif`;Yt.fog_fragment=`#ifdef USE_FOG
float fgd=length(vFogP);vec3 fdv=vFogP/fgd;vec3 fdw=(vec4(fdv,0.)*viewMatrix).xyz;
float fgs=max(dot(fdw,vec3(${Cn.x.toFixed(4)},${Cn.y.toFixed(4)},${Cn.z.toFixed(4)})),0.);
float fgh=exp(-max(cameraPosition.y+fdw.y*fgd*.5,0.)*.011);
float fgf=1.-exp(-pow(fgd*fogDensity*(.26+.62*fgh),1.35));fgf=max(fgf,smoothstep(700.,2100.,fgd)*.96);
vec3 fgc=mix(vec3(.50,.655,.90),vec3(.95,.93,.92),pow(fgs,3.)*.65);
#ifndef FOG_LINEAR
#ifdef TONE_MAPPING
fgc=toneMapping(fgc);
#endif
fgc=linearToOutputTexel(vec4(fgc,1.)).rgb;
#endif
gl_FragColor.rgb=mix(gl_FragColor.rgb,fgc,clamp(fgf,0.,1.));
#endif`;const Be={};async function G1(){const i=async(n,s=!0,r=4)=>{Be[n]=await ze("fl/"+n+".webp",s,r)},t=fetch("./fl/plants.bin").then(n=>n.arrayBuffer()).then(n=>{const s=new DataView(n).getUint32(0,!0),r=JSON.parse(new TextDecoder().decode(new Uint8Array(n,4,s)));Be.P={h:r,b:n,o:4+s},Xc()});await Promise.all([t,i("oak"),i("pine"),i("bush"),i("oakb"),i("pineb"),i("mead"),i("rock"),i("sky",!1,1)]),Be.oakb.wrapS=Be.oakb.wrapT=Be.pineb.wrapS=Be.pineb.wrapT=1e3,Be.mead.wrapS=1e3;const e=Be.sky;e.generateMipmaps=!1,e.minFilter=1006,e.wrapS=1e3}function Ni(i){const{h:t,b:e,o:n}=Be.P,s=t[i],r=new Te,o=(u,f)=>new f(e.slice(n+s[u][0],n+s[u][0]+s[u][1]*f.BYTES_PER_ELEMENT)),a=o("p",Int16Array),l=new Float32Array(a.length);for(let u=0;u<a.length;u++)l[u]=a[u]/s.q;const c=o("u",Int16Array),h=new Float32Array(c.length);for(let u=0;u<c.length;u++)h[u]=c[u]/8191;return r.setAttribute("position",new oe(l,3)),r.setAttribute("normal",new oe(o("nn",Int8Array),3,!0)),r.setAttribute("uv",new oe(h,2)),r.setAttribute("bk",new oe(o("c",Uint8Array),2,!0)),r.setIndex(new oe(o("i",Uint16Array),1)),r}function Ch(i=!1){const t=new Mn({side:1,depthWrite:!1,fog:!1,uniforms:{map:{value:Be.sky},sun:{value:Cn}},vertexShader:"varying vec3 d;void main(){d=normalize(position);vec4 p=projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position,1.);gl_Position=p.xyww;}",fragmentShader:`varying vec3 d;uniform vec3 sun;uniform sampler2D map;
    void main(){vec3 v=normalize(d);float s=max(dot(v,sun),0.);
      vec2 u=vec2(fract(atan(v.z,v.x)*.1591549+.5+.2373),min((.5-asin(clamp(v.y,-1.,1.))*.3183099)*1024./528.,.985));vec3 q=textureLod(map,u,0.).rgb;vec3 c=q*q*4.;
      float l=dot(c,vec3(.3,.5,.2));c=mix(vec3(l),c,1.32)*vec3(1.72,1.92,2.12);
      vec3 hz=mix(vec3(.50,.655,.90),vec3(.95,.93,.92),pow(s,3.)*.65);c=mix(hz,c,smoothstep(-.005,.13,v.y)*.94+.06*step(0.,v.y));
      c+=vec3(1.,.90,.72)*(pow(s,40.)*.22+pow(s,1600.)*18.);
      ${i?"{float g=dot(c,vec3(.3,.5,.2));c=mix(vec3(g),c,.30)*vec3(1.02,1.,.97);c=mix(vec3(.30,.28,.25),c,smoothstep(-.10,.04,v.y));}":""}
      gl_FragColor=vec4(max(c,0.),1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`}),e=new ce(new Wc(900,40,20),t);return e.frustumCulled=!1,e.renderOrder=-10,e}function H1(){const e=[],n=[],s=(l,c)=>{const h=Math.cos(l)*5.2,u=Math.sin(l)*5.2,f=(v,p)=>1-Math.abs(hi(h*v+c*.55*p+20,u*v-c*.4*p+9,5,31+p)*2-1),m=Hn(.3,.62,hi(Math.cos(l)*1.4+4,Math.sin(l)*1.4+8,3,77)),g=Math.sin(Math.min(1,c)*Math.PI*.93);return(Math.pow(f(.62,1),2.2)*215+Math.pow(f(1.5,2),2)*62-26)*Math.pow(g,.8)*(.3+.95*m)-6};for(let l=0;l<=9;l++)for(let c=0;c<=260;c++){const h=c/260*6.28319,u=l/9,f=1240+u*560+90*Math.sin(h*3+1);e.push(Math.cos(h)*f,s(c==260?0:h,u),Math.sin(h)*f)}for(let l=0;l<9;l++)for(let c=0;c<260;c++){const h=l*261+c,u=h+1,f=h+260+1,m=f+1;n.push(h,u,f,u,m,f)}const r=new Te;r.setAttribute("position",new Zt(e,3)),r.setIndex(n),r.computeVertexNormals();const o=new Mn({side:2,uniforms:{nz:{value:Ur()},sun:{value:Cn}},vertexShader:"varying vec3 w,n;void main(){w=position;n=normal;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 w,n;uniform vec3 sun;uniform sampler2D nz;void main(){vec3 N=normalize(n);if(N.y<0.)N=-N;vec4 a=texture2D(nz,w.xz*.0021),b=texture2D(nz,w.xz*.0083+w.y*.0021);N=normalize(N+vec3(b.r-.5,0.,b.g-.5)*.9+vec3(a.g-.5,0.,a.b-.5)*.7);
    float sl=N.y,h=w.y+(a.r-.5)*70.;vec3 c=mix(vec3(.20,.185,.165),vec3(.085,.125,.050),smoothstep(.55,.80,sl)*smoothstep(150.,70.,h));c=mix(c,vec3(.80,.84,.90),smoothstep(158.,215.,h+(b.b-.5)*70.)*smoothstep(.42,.74,sl));c*=.75+.5*b.a;
    vec3 L=vec3(3.3,3.0,2.5)*max(dot(N,sun),0.)+vec3(.45,.58,.80);c*=L*.62;vec3 v=w-cameraPosition;float d=length(v);v/=d;float s=max(dot(v,sun),0.);vec3 hz=mix(vec3(.50,.655,.90),vec3(.95,.93,.92),pow(s,3.)*.65);hz*=vec3(.80,.90,1.);float f=1.-exp(-d*.00058*(1.-.30*smoothstep(0.,220.,w.y)));c=mix(c,hz,clamp(f+.20*smoothstep(30.,-4.,w.y),0.,1.));gl_FragColor=vec4(c,1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    }`}),a=new ce(r,o);return a.matrixAutoUpdate=!1,a.frustumCulled=!1,a.renderOrder=-9,a}function V1(i){const t=()=>{const c=document.createElement("canvas");c.width=c.height=i;const h=c.getContext("2d",{willReadFrequently:!0});return h.fillStyle="#000",h.fillRect(0,0,i,i),h.scale(i/(wt*2),i/(wt*2)),h.translate(wt,wt),h},e=t(),n=t(),s=(c,h,u,f=0)=>{c.fillStyle=u,c.fillRect(h[0]-f,h[1]-f,h[2]-h[0]+2*f,h[3]-h[1]+2*f)};n.filter="blur(3px)";for(const c of gn)c[4]==2&&s(n,c,"#f00");n.filter="none",e.filter="blur(2px)",e.lineCap="round",e.lineJoin="round";for(const c of gn)c[4]==4&&s(e,c,"#0f0");const r=(c,h,u)=>{c.strokeStyle=u,c.lineWidth=h;for(const f of Ei)c.beginPath(),Lr(f).forEach((m,g)=>g?c.lineTo(m[0],m[1]):c.moveTo(m[0],m[1])),c.stroke()};r(e,11.5,"#0f0"),e.filter="blur(.6px)";for(const c of gn)c[4]==3&&s(e,c,"#00f");r(e,7,"#f00");for(const c of gn)c[4]==1&&s(e,c,"#f00");const o=e.getImageData(0,0,i,i).data,a=n.getImageData(0,0,i,i).data;for(let c=0;c<o.length;c+=4)o[c+3]=a[c];const l=new Qs(new Uint8Array(o.buffer),i,i,1023);return l.minFilter=1008,l.magFilter=1006,l.generateMipmaps=!0,l.anisotropy=4,l.needsUpdate=!0,l}let ds;function W1(i=2048){ds=V1(i);const t=new _n({roughness:1,metalness:0});t.onBeforeCompile=r=>{Object.assign(r.uniforms,{sc:{value:ea},sn:{value:na},ct:{value:ds},nz:{value:Ur()}}),r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW;varying vec3 vNw;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW=position;vNw=normal;`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
      precision highp sampler2DArray;uniform sampler2DArray sc,sn;uniform sampler2D ct,nz;varying vec3 vW;varying vec3 vNw;vec4 wN;vec2 gU;${Nu}${as}`).replace("#include <map_fragment>",`vec4 k=texture2D(ct,vW.xz/1200.+.5);vec4 za=texture2D(nz,vW.xz*.0065+.3),zb=texture2D(nz,vW.xz*.043);vec4 zc=texture2D(nz,vW.xz*.171+.61);float n1=.72+.36*zb.g,n2=.08+.27*zb.r,n3=.06+.13*za.b;float fn=(zc.r-.5)*.9;
        float sl=1.-normalize(vNw).y+fn*.045;float nz=(n2-.25)*1.1+fn*.16;
        float w[7];w[0]=.42;w[1]=clamp(k.g*1.25+smoothstep(.125,.080,n3)*.50,0.,1.)+nz*.30;w[2]=smoothstep(.10,.30,sl+nz*.12)*1.7;w[3]=smoothstep(3.4,1.6,vW.y+nz*1.6)*1.5*(1.-k.b);w[4]=k.r*2.2+nz*.25*k.r;w[5]=k.b*1.5+nz*.3*k.b;w[6]=k.a*.95+nz*1.1*k.a-k.r-k.b*.6;
        float L[7];L[0]=9.;L[1]=10.;L[2]=11.;L[3]=12.;L[4]=3.;L[5]=0.;L[6]=8.;
        int a=0,b=1;if(w[1]>w[0]){a=1;b=0;}for(int i=2;i<7;i++){if(w[i]>w[a]){b=a;a=i;}else if(w[i]>w[b])b=i;}
        float Sa=L[a]==11.?.17:L[a]==3.?.41:.31,Sb=L[b]==11.?.17:L[b]==3.?.41:.31;gU=vW.xz;
        vec3 ca=texture(sc,vec3(vW.xz*Sa,L[a])).rgb,cb=texture(sc,vec3(vW.xz*Sb,L[b])).rgb;
        // the taller grains of either surface show through first, as in nature
        float ha=dot(ca,vec3(.5,.6,.3)),hb=dot(cb,vec3(.5,.6,.3));float bl=smoothstep(-.10,.10,(w[a]-w[b])*.9+(ha-hb)*.55+fn*.10);bl=max(bl,smoothstep(.05,.30,w[a]-w[b]));
        wN=${Cr?"mix(texture(sn,vec3(vW.xz*Sb,L[b])),texture(sn,vec3(vW.xz*Sa,L[a])),bl)":"texture(sn,vec3(vW.xz*(bl>.5?Sa:Sb),bl>.5?L[a]:L[b]))"};
        float vd=length(vViewPosition),fr=smoothstep(14.,70.,vd);${Cr?"":"//"}if(a==0||b==0){vec3 cf=texture(sc,vec3(vW.zx*.057,9.)).rgb;if(a==0)ca=mix(ca,cf,fr*.6);else cb=mix(cb,cf,fr*.6);}
        vec3 cc=mix(cb,ca,bl)*(.84+.32*zb.b)*(.86+.28*za.r);
        cc*=.74+.62*n1;float dry=smoothstep(.115,.17,n3);if(a==0||b==0){float gq=(a==0?bl:1.-bl);cc=mix(cc,cc*vec3(1.24,1.08,.78),dry*.7*gq);cc=mix(cc,cc*vec3(.80,.98,.72),smoothstep(.55,.80,za.g)*.6*gq);}
        float nd=1.-smoothstep(3.,16.,vd);if(nd>.01){vec4 dt=texture(sn,vec3(vW.xz*1.73+.2,a==4?3.:a==5?0.:10.));wN.xy+=(dt.xy-.5)*.55*nd;cc*=1.+(dt.x+dt.y-1.)*.35*nd;}
        {float q=(a==4?bl:b==4?1.-bl:0.);wN.xy=mix(wN.xy,vec2(.5),q*(.35+.45*smoothstep(3.,22.,vd)));}
        if(a==0)cc*=mix(vec3(1.),vec3(.76,.86,.62),bl);else if(b==0)cc*=mix(vec3(.76,.86,.62),vec3(1.),bl);diffuseColor.rgb=cc;`).replace("#include <roughnessmap_fragment>","float roughnessFactor=wN.b;").replace("#include <normal_fragment_maps>","normal=tnApply(normal,-vViewPosition,gU,normalize(vec3(wN.xy*2.-1.,.80)),1.);").replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
reflectedLight.indirectDiffuse+=skyL(inverseTransformDirection(normal,viewMatrix))*diffuseColor.rgb;`)};const e=new an,n=30,s=(r,o)=>{const a=xn[o*(Le+1)+Math.max(0,r-1)],l=xn[o*(Le+1)+Math.min(Le,r+1)],c=xn[Math.max(0,o-1)*(Le+1)+r],h=xn[Math.min(Le,o+1)*(Le+1)+r],u=a-l,f=2*on,m=c-h,g=Math.hypot(u,f,m);return[u/g,f/g,m/g]};for(let r=0;r<Le/n;r++)for(let o=0;o<Le/n;o++){const a=[],l=[],c=[];let h=-99;for(let m=0;m<=n;m++)for(let g=0;g<=n;g++){const v=o*n+g,p=r*n+m,d=xn[p*(Le+1)+v];h=Math.max(h,d),a.push(v*on-wt,d,p*on-wt),l.push(...s(v,p))}if(h<-3)continue;for(let m=0;m<n;m++)for(let g=0;g<n;g++){const v=m*(n+1)+g,p=v+1,d=v+n+1,_=d+1;c.push(v,d,p,p,d,_)}const u=new Te;u.setAttribute("position",new Zt(a,3)),u.setAttribute("normal",new Zt(l,3)),u.setIndex(c),u.computeBoundingSphere();const f=new ce(u,t);f.receiveShadow=!0,f.matrixAutoUpdate=!1,e.add(f)}return e}function q1(){const i=Le+1,t=new Uint8Array(i*i);for(let n=0;n<i*i;n++)t[n]=Dt((xn[n]+8)/10,0,1)*255;const e=new Qs(t,i,i,1028);return e.minFilter=e.magFilter=1006,e.unpackAlignment=1,e.needsUpdate=!0,e}function X1(){const t=Ur().image.data,e=new Uint8Array(256*256*4),n=(r,o)=>{const a=((o&255)*256+(r&255))*4;return t[a]*.6+t[a+1]*.4};for(let r=0;r<256;r++)for(let o=0;o<256;o++){const a=(r*256+o)*4;e[a]=Dt(128+(n(o+1,r)-n(o-1,r))*5,0,255),e[a+1]=Dt(128+(n(o,r+1)-n(o,r-1))*5,0,255),e[a+2]=n(o,r),e[a+3]=255}const s=new Qs(e,256,256,1023);return s.wrapS=s.wrapT=1e3,s.generateMipmaps=!0,s.minFilter=1008,s.magFilter=1006,s.anisotropy=4,s.needsUpdate=!0,s}function Y1(){const i=new _n({name:"sea",color:16777215,roughness:.1,metalness:0,transparent:!0});i.onBeforeCompile=e=>{e.uniforms.t=js,e.uniforms.wv={value:X1()},e.uniforms.dp={value:q1()},e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW=(modelMatrix*vec4(position,1.)).xyz;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D wv,dp;uniform float t;varying vec3 vW;`).replace("#include <map_fragment>",`vec2 a1=texture2D(wv,vW.xz*.031+t*vec2(.014,.008)).xy,a2=texture2D(wv,vW.zx*.083-t*vec2(.019,.013)).xy,a3=texture2D(wv,vW.xz*.0062+t*vec2(-.003,.002)).xy;vec2 wa=a1+a2*.8+a3*.9-1.35;
      vec2 du=(vW.xz+600.)/1200.;float in_=step(max(abs(du.x-.5),abs(du.y-.5)),.5);float dep=mix(9.,-(texture2D(dp,du*(240./241.)+.5/241.).r*10.-8.),in_);dep+=wa.x*.35;
      vec3 wc=mix(vec3(.075,.235,.235),vec3(.010,.060,.105),smoothstep(.2,5.5,dep));diffuseColor.rgb=wc;diffuseColor.a=mix(.30,.97,smoothstep(0.,2.6,dep));
      float sw=sin(dep*5.2+t*1.25+a1.y*5.)*.5+.5;float fo=smoothstep(.95,.05,dep)*smoothstep(.42,.78,a2.x*.6+sw*.55)+smoothstep(.20,.0,dep)*.6;fo=clamp(fo,0.,1.);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.86,.90,.90),fo*.85);diffuseColor.a=max(diffuseColor.a,fo*.85);`).replace("#include <roughnessmap_fragment>","float roughnessFactor=mix(.09+.16*smoothstep(60.,700.,length(vViewPosition)),.8,fo);").replace("#include <normal_fragment_maps>","{float wk=.55*(1.-.72*smoothstep(40.,600.,length(vViewPosition)));vec3 wn=normalize(vec3(wa.x*wk,1.,wa.y*wk));normal=normalize((viewMatrix*vec4(wn,0.)).xyz);}")};const t=new ce(new Dr(2500,64).rotateX(-Math.PI/2),i);return t.position.y=Vn,t}class $1{constructor(){this.p=[],this.n=[],this.u=[],this.c=[],this.i=[],this.w=[],this.v=0}add(t,e,n,s,r){return this.p.push(...t),this.n.push(...e),this.u.push(...n),this.c.push(...s),this.w.push(r),this.v++}tube(t,e,n,s,r,o){const a=e.clone().sub(t).normalize(),l=new C(Math.abs(a.y)>.9?1:0,Math.abs(a.y)>.9?0:1,0).cross(a).normalize(),c=a.clone().cross(l),h=this.v;for(let u=0;u<2;u++)for(let f=0;f<=r;f++){const m=f/r*6.283,g=l.clone().multiplyScalar(Math.cos(m)).addScaledVector(c,Math.sin(m)),v=(u?e:t).clone().addScaledVector(g,u?s:n);this.add([v.x,v.y,v.z],[g.x,g.y,g.z],[f/r*1.2,v.y*.5+u*.3],o,0)}for(let u=0;u<r;u++){const f=h+u,m=f+r+1;this.i.push(f,f+1,m,f+1,m+1,m)}}card(t,e,n,s,r,o=[0,0,1,1]){const a=this.v;for(const[l,c]of[[0,-.5],[1,-.5],[1,.5],[0,.5]]){const h=t.clone().addScaledVector(e,l).addScaledVector(n,c),u=s(h);this.add([h.x,h.y,h.z],[u.x,u.y,u.z],[dt(o[0],o[2],l),dt(o[1],o[3],c+.5)],r,l*.6+.2)}this.i.push(a,a+1,a+2,a,a+2,a+3)}geo(){const t=new Te;return t.setAttribute("position",new Zt(this.p,3)),t.setAttribute("normal",new Zt(this.n,3)),t.setAttribute("uv",new Zt(this.u,2)),t.setAttribute("color",new Zt(this.c,3)),t.setAttribute("sway",new Zt(this.w,1)),t.setIndex(this.i),t}}function j1(){const i=new $1,t=Qo(14),e=(r,o,a)=>new C(r,o,a),n=[.17,.145,.125],s=(r,o,a,l,c)=>{const h=r.clone().addScaledVector(o,a);if(i.tube(r,h,l,l*.6,c>2?3:5,n),c<4)for(let u=0;u<(c?2:4);u++){const f=o.clone().add(e((t()-.5)*1.5,(t()-.15)*.6,(t()-.5)*1.5)).normalize();s(h.clone().lerp(r,c?t()*.35:t()*.55),f,a*(.56+t()*.2),l*.55,c+1)}};return s(e(0,-.4,0),e(.04,1,.03).normalize(),3.4,.19,0),i.geo()}function Z1(i){const t=new an,e=i.trees,n=e-15,s=e-3,r="normalize((viewMatrix*vec4("+[Cn.x,Cn.y,Cn.z].map(N=>N.toFixed(3)).join()+",0.)).xyz)",o=(N,$,k)=>{const j=new _n({map:N,roughness:.92,side:2,alphaTest:.45});return j.onBeforeCompile=q=>{q.uniforms.t=js,$&&(q.uniforms.bm={value:$}),q.vertexShader=q.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 bk;uniform float t;varying vec2 vB;varying float vD;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vB=bk;{vec3 ip=instanceMatrix[3].xyz;vD=distance(ip.xz,cameraPosition.xz);${k.shrink?`transformed*=1.-smoothstep(${(k.shrink*.8).toFixed(1)},${k.shrink.toFixed(1)},vD);transformed*=smoothstep(1.1,2.8,distance(ip,cameraPosition));`:""}float a=t*1.3+ip.x*.3+ip.z*.2,lf=(1.-bk.x)*bk.y,h=position.y;transformed.x+=(sin(a)*.012*h+sin(a*2.9+position.z*2.3+h)*.045*lf)*${k.sway.toFixed(2)};transformed.z+=(cos(a*.8)*.009*h+cos(a*3.3+position.x*2.1)*.04*lf)*${k.sway.toFixed(2)};}`),q.fragmentShader=q.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vB;varying float vD;uniform sampler2D bm;`+as).replace("#include <map_fragment>",(k.far?`if(smoothstep(${n.toFixed(1)},${s.toFixed(1)},vD)>ign(gl_FragCoord.xy))discard;`:"")+`float ao;if(vB.x<.5){vec4 q=texture2D(map,vMapUv,-.4);vec2 fw=fwidth(vMapUv)*${k.size.toFixed(1)};float lo=max(0.,log2(max(fw.x,fw.y)));diffuseColor.rgb=q.rgb${k.tint||""};diffuseColor.a=q.a*(1.+lo*.26);ao=mix(.38,1.08,smoothstep(.12,.95,vB.y));}else{diffuseColor.rgb=${$?"texture2D(bm,vMapUv).rgb":"vec3(.10,.08,.06)"};ao=.72;}`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
reflectedLight.indirectDiffuse+=skyL(inverseTransformDirection(normal,viewMatrix))*diffuseColor.rgb;reflectedLight.directDiffuse*=mix(.55,1.,ao);reflectedLight.indirectDiffuse*=ao;if(vB.x<.5){vec3 V=normalize(-vViewPosition);float bk=pow(max(dot(V,${r}),0.),2.);float wrap=max(0.,.5-.5*dot(normal,${r}));reflectedLight.directDiffuse+=diffuseColor.rgb*vec3(1.05,1.10,.42)*(bk*.55+wrap*.16)*ao;}`).replace("#include <normal_fragment_begin>","vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;float faceDirection=1.;")},j.customProgramCacheKey=()=>"pl"+JSON.stringify(k)+($?1:0),j},a=j1();{const N=a.attributes.position.count,$=new Uint8Array(N*2).fill(255);a.setAttribute("bk",new oe($,2,!0)),a.deleteAttribute("color"),a.deleteAttribute("sway")}const l=o(Be.oak,Be.oakb,{sway:1,size:1024,far:1}),c=o(Be.pine,Be.pineb,{sway:.8,size:1024,far:1}),h=o(Be.oak,Be.oakb,{sway:.3,size:1024.01,far:1}),u=[1.02,.86,1],f=[{a:Ni(i.hi>1?"pine0":"pine1"),b:Ni("pine2"),p:Ni("pine0"),m:c},{a:Ni(i.hi>1?"oak0":"oak1"),b:Ni("oak2"),p:Ni("oak0"),m:l},{a,b:a,p:a,m:h}],m=i.hi>1?26:i.hi?22:15,g=ki,v=(N,$,k)=>{const j=new cs(N,$,k);return j.castShadow=!0,j.receiveShadow=!1,j.frustumCulled=!1,j.count=0,t.add(j),j},p=520,d=70,_=f.map(N=>v(N.b,N.m,p)),x=f.map(N=>v(N.a,N.m,d)),M=new cs(new fi(1,1).translate(0,.5,0),null,g.length);M.frustumCulled=!1,t.add(M);const y=new Ot,S=new Me,w=new C,T=new C,b=new C(0,1,0),E=g.map(N=>xt(N.x,N.z)),P=new Float32Array(g.length*2),B=new us(P,2);M.geometry.setAttribute("kind",B);const Y=9.8,U=11.2,D=N=>{const j=new Qn(1152,440,{generateMipmaps:!0,minFilter:1008,anisotropy:2});j.texture.colorSpace=Nn;const q=new wr,W=new Ks(-Y/2,Y/2,U-.35,-.35,.1,50);W.position.set(0,0,20),W.updateMatrixWorld();const nt=f.map((Mt,Pt)=>new Mn({side:2,uniforms:{map:{value:Mt.m.map},bm:{value:Pt==0?Be.pineb:Be.oakb}},vertexShader:"attribute vec2 bk;varying vec2 u,b;varying vec3 n;void main(){u=uv;b=bk;n=normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform sampler2D map,bm;varying vec2 u,b;varying vec3 n;void main(){vec3 c;if(b.x<.5){vec4 q=texture2D(map,u);if(q.a<.4)discard;c=q.rgb*mix(.34,1.08,smoothstep(.12,.95,b.y));}else c=texture2D(bm,u).rgb*.72;c*=.72+.36*normalize(n).y;gl_FragColor=vec4(sqrt(max(c,0.)),1.);}"})),pt=N.getRenderTarget(),st=N.getClearColor(new qt).clone(),St=N.getClearAlpha(),Lt=N.autoClear;return N.setRenderTarget(j),N.setClearColor(2764824,0),N.clear(),N.autoClear=!1,f.forEach((Mt,Pt)=>{const z=new ce(Mt.p,nt[Pt]);Pt==1&&z.position.set(.15,0,0),q.add(z),j.viewport.set(Pt*384,0,384,440),j.scissor.set(Pt*384,0,384,440),j.scissorTest=!0,N.setRenderTarget(j),N.render(q,W),q.remove(z)}),j.viewport.set(0,0,384*3,440),j.scissorTest=!1,N.setRenderTarget(pt),N.setClearColor(st,St),N.autoClear=Lt,j.texture};let F=1e9,I=1e9;const H={g:t,init(N){const $=D(N),k=new $g({map:$,alphaTest:.36,side:2});k.onBeforeCompile=j=>{j.vertexShader=j.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 kind;varying vec2 vK;varying float vD;`).replace("#include <begin_vertex>","float fx=uv.x;if(kind.y>.5)fx=1.-fx;vK=vec2((fx+floor(kind.x+.5))/3.,uv.y);vec3 ip=instanceMatrix[3].xyz;vD=distance(ip.xz,cameraPosition.xz);vec3 to=normalize(vec3(cameraPosition.x-ip.x,0.,cameraPosition.z-ip.z));vec3 rt=vec3(to.z,0.,-to.x);vec3 transformed=rt*position.x+vec3(0.,position.y,0.);").replace("#include <beginnormal_vertex>","vec3 objectNormal=vec3(0.,1.,0.);").replace("#include <defaultnormal_vertex>","vec3 ip2=instanceMatrix[3].xyz;vec3 tn=normalize(vec3(cameraPosition.x-ip2.x,0.,cameraPosition.z-ip2.z));vec3 transformedNormal=normalize((viewMatrix*vec4(normalize(tn*.55+vec3(tn.z,0.,-tn.x)*position.x*1.8+vec3(0.,(uv.y-.3)*1.3,0.)),0.)).xyz);"),j.fragmentShader=j.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vK;varying float vD;`+as).replace("#include <map_fragment>",`if(smoothstep(${n.toFixed(1)},${s.toFixed(1)},vD)<=ign(gl_FragCoord.xy))discard;vec4 q=texture2D(map,vK,-.5);if(q.a<.34)discard;vec3 qc=q.rgb/q.a;diffuseColor.rgb=qc*qc*1.12;diffuseColor.a=1.;`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
reflectedLight.indirectDiffuse+=skyL(inverseTransformDirection(normal,viewMatrix))*diffuseColor.rgb;`)},M.material=k},update(N,$,k=!1){if(!k&&Math.hypot(N-F,$-I)<4)return;F=N,I=$;const j=[0,0,0],q=[0,0,0];let W=0;const nt=(e+5)**2,pt=Math.max(0,e-22)**2,st=m*m;for(let St=0;St<g.length;St++){const Lt=g[St],Mt=(Lt.x-N)**2+(Lt.z-$)**2,Pt=Lt.k,z=Lt.s*u[Pt];Mt<nt&&(S.setFromAxisAngle(b,Lt.a),y.compose(w.set(Lt.x,E[St],Lt.z),S,T.set(z,z,z)),Mt<st&&q[Pt]<d?x[Pt].setMatrixAt(q[Pt]++,y):j[Pt]<p&&_[Pt].setMatrixAt(j[Pt]++,y)),Mt>pt&&Mt<1100*1100&&(y.makeScale(Y*z,U*z,Y*z),y.setPosition(Lt.x,E[St]-.35*z,Lt.z),P[W*2]=Pt,P[W*2+1]=St&1,M.setMatrixAt(W++,y))}_.forEach((St,Lt)=>{St.count=j[Lt],St.instanceMatrix.needsUpdate=!0}),x.forEach((St,Lt)=>{St.count=q[Lt],St.instanceMatrix.needsUpdate=!0}),M.count=W,M.instanceMatrix.needsUpdate=!0,B.needsUpdate=!0}};{const N=i.grass,$=N>12e3?58:N>6e3?48:36,k=N>12e3?.74:N>6e3?.82:.95,j=$+14,q=new Te;{const Tt=[],Ft=[],zt=[],bt=[];for(let Ct=0;Ct<3;Ct++){const Kt=Ct/3*3.1416+.2,xe=Math.cos(Kt),kt=Math.sin(Kt),ot=.5,O=Ct*4,ut=.12;for(const[ct,Ht]of[[-1,0],[1,0],[1,1],[-1,1]])Tt.push(xe*ct*ot-kt*Ht*ut*(Ct-1),Ht*.72-.02,kt*ct*ot+xe*Ht*ut*(Ct-1)),Ft.push(0,1,0),zt.push(.012+(Ct&1?1-(ct*.5+.5):ct*.5+.5)*.976,1-Ht);bt.push(O,O+1,O+2,O,O+2,O+3)}q.setAttribute("position",new Zt(Tt,3)),q.setAttribute("normal",new Zt(Ft,3)),q.setAttribute("uv",new Zt(zt,2)),q.setIndex(bt)}const W=new Float32Array(N*2),nt=new us(W,2);q.setAttribute("gv",nt);const pt=new _n({map:Be.mead,roughness:.95,side:2,alphaTest:.36});pt.shadowSide=0,pt.onBeforeCompile=Tt=>{Tt.uniforms.t=js,Tt.uniforms.nz={value:Ur()},Tt.vertexShader=Tt.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 gv;uniform float t;varying vec3 vG;varying vec2 vP;`).replace("#include <uv_vertex>",`#include <uv_vertex>
vMapUv=vec2((uv.x+floor(gv.y+.5))*.25,(floor(gv.x+.5)+clamp(uv.y,.012,.99))*.25);`).replace("#include <begin_vertex>",`#include <begin_vertex>
{vec3 ip=instanceMatrix[3].xyz;float d=distance(ip.xz,cameraPosition.xz);float top=1.-uv.y;transformed*=1.-smoothstep(${($*.62).toFixed(1)},${($*.96).toFixed(1)},d);transformed*=smoothstep(.45,1.5,distance(ip,cameraPosition));float a=t*1.5+ip.x*.22+ip.z*.17;float gu=.5+.5*sin(t*.55+ip.x*.045+ip.z*.03);transformed.x+=(sin(a)*.05+sin(a*2.7+position.z*3.)*.025)*top*(.5+gu);transformed.z+=(cos(a*1.3)*.04+gu*.05)*top;vG=vec3(top,d,gv.x);vP=ip.xz;}`),Tt.fragmentShader=Tt.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vG;varying vec2 vP;uniform sampler2D nz;`+as).replace("#include <map_fragment>","vec4 q=texture2D(map,vMapUv,-.5);vec2 fw=fwidth(vMapUv)*1024.;float lo=max(0.,log2(max(fw.x,fw.y)));diffuseColor.rgb=q.rgb;diffuseColor.a=q.a*(1.+lo*.30);vec4 za=texture2D(nz,vP*.0065+.3);float dry=smoothstep(.115,.17,.06+.13*za.b);diffuseColor.rgb*=mix(vec3(1.),vec3(1.22,1.06,.78),dry*.6)*(.98+.28*za.r)*(vG.z>1.5&&vG.z<2.5?.80:1.);float ro=mix(.46,1.,smoothstep(0.,.5,vG.x));diffuseColor.rgb*=ro;").replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
reflectedLight.indirectDiffuse+=skyL(vec3(0.,1.,0.))*diffuseColor.rgb;{vec3 V=normalize(-vViewPosition);float bk=pow(max(dot(V,${r}),0.),2.);reflectedLight.directDiffuse+=reflectedLight.directDiffuse*vec3(.9,1.,.35)*bk*.55*vG.x;}`).replace("#include <normal_fragment_begin>","vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;float faceDirection=1.;")};const st=new cs(q,pt,N);st.frustumCulled=!1,st.receiveShadow=!0,st.count=0,t.add(st);const St=i.hi?230:120,Lt=v(Ni(i.hi?"bush1":"bush2"),o(Be.bush,null,{sway:1.4,size:512,shrink:j}),St),Mt=new _n({map:Be.rock,roughness:.95});Mt.onBeforeCompile=Tt=>{Tt.vertexShader=Tt.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
{float d=distance(instanceMatrix[3].xz,cameraPosition.xz);transformed*=1.-smoothstep(${(j*.82).toFixed(1)},${j.toFixed(1)},d);}`),Tt.fragmentShader=Tt.fragmentShader.replace("#include <common>",`#include <common>
`+as).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
reflectedLight.indirectDiffuse+=skyL(inverseTransformDirection(normal,viewMatrix))*diffuseColor.rgb;`)};const Pt=["rock1","rock2","rock3"].map((Tt,Ft)=>{const zt=Ni(Tt),bt=zt.attributes.uv;for(let Kt=0;Kt<bt.count;Kt++)bt.setX(Kt,(bt.getX(Kt)+Ft)/3);const Ct=v(zt,Mt,60);return Ct.receiveShadow=!0,Ct}),z=ds.image.data,mt=ds.image.width,tt=(Tt,Ft)=>{const zt=Dt((Tt+wt)/(wt*2)*mt|0,0,mt-1),bt=Dt((Ft+wt)/(wt*2)*mt|0,0,mt-1),Ct=(bt*mt+zt)*4;return 1-Math.max(z[Ct]*1.6,z[Ct+1]*1,z[Ct+2]*1.6,z[Ct+3]*.72)/255};let vt=1e9,et=1e9;const Gt=H.update,At=new Map,R=9,A=(Tt,Ft)=>{const zt=Tt+","+Ft;let bt=At.get(zt);if(bt)return bt;bt=[];const Ct=Qo(Tt*7919+Ft*104729),Kt=8;for(let xe=0;xe<(Kt/k)**2;xe++){const kt=Tt*Kt+Ct()*Kt,ot=Ft*Kt+Ct()*Kt,O=xt(kt,ot);if(O<2.2)continue;const ut=tt(kt,ot),ct=ci(kt*.11,ot*.11,6),Ht=br(kt,ot);if(Ct()>ut*(.8+ct*1)||Ht>.85||K1(kt,ot,O))continue;const Bt=.6,le=(xt(kt+Bt,ot)-xt(kt-Bt,ot))/(2*Bt),he=(xt(kt,ot+Bt)-xt(kt,ot-Bt))/(2*Bt),Ae=Ct();let be=0,de=.55+Ct()*.45+ct*.38;if(Ae<.013&&ut>.8)be=4,de=.75+Ct()*.75;else if(Ae<.02&&ut>.6)be=5+(Ct()*2.6|0),de=.35+Ct()*Ct()*1;else{const pe=ci(kt*.045+9,ot*.045,11),Bn=ci(kt*.07,ot*.07+40,17);pe>.66&&Ct()<.42?be=2:Bn>.61&&Ct()<.34?be=3:ci(kt*.03,ot*.03,23)>.6&&Ct()<.55&&(be=1),be==2&&(de*=1.3)}bt.push(kt,O,ot,de,Ct()*6.28,be,le,he,be==3?(ci(kt*.05+70,ot*.05,29)*5.2|0)%4:Ct()*4|0)}return At.size>900&&At.clear(),At.set(zt,bt),bt};let V=new Float32Array(N*16),ht=new Float32Array(N*2);const at=8,rt=Math.ceil(j/at),It=[];for(let Tt=-rt;Tt<=rt;Tt++)for(let Ft=-rt;Ft<=rt;Ft++)Math.hypot(Ft,Tt)*at<=j+at&&It.push([Ft,Tt]);It.sort((Tt,Ft)=>Math.hypot(Tt[0],Tt[1])-Math.hypot(Ft[0],Ft[1]));let yt=-1,Rt=0,Wt=0,$t=[0,0,0],ft=0,fe=0;H.update=(Tt,Ft,zt=!1)=>{const bt=zt||Math.hypot(Tt-vt,Ft-et)>16;if(bt?Gt(Tt,Ft,zt):yt<0&&Gt(Tt,Ft),yt<0||bt){if(!bt&&Math.hypot(Tt-vt,Ft-et)<3)return;vt=Tt,et=Ft,yt=0,Rt=Wt=0,$t=[0,0,0],ft=Math.floor(Tt/at),fe=Math.floor(Ft/at)}const Ct=vt,Kt=et,xe=performance.now();for(;yt<It.length;yt++){if(!bt&&performance.now()-xe>1.1)return;const[ot,O]=It[yt],ut=A(ft+ot,fe+O);for(let ct=0;ct<ut.length;ct+=R){const Ht=Math.hypot(ut[ct]-Ct,ut[ct+2]-Kt),Bt=ut[ct+5],le=ut[ct+3];if(Bt>=4){if(Ht>j)continue;if(S.setFromAxisAngle(b,ut[ct+4]),Bt==4)Wt<St&&(y.compose(w.set(ut[ct],ut[ct+1]-.06,ut[ct+2]),S,T.set(le*2.3,le*1.55,le*2.3)),Lt.setMatrixAt(Wt++,y));else{const he=Bt-5;$t[he]<60&&(y.compose(w.set(ut[ct],ut[ct+1]-.05*le,ut[ct+2]),S,T.setScalar(le)),Pt[he].setMatrixAt($t[he]++,y))}continue}if(Ht<$&&Rt<N){const he=Math.cos(ut[ct+4])*le*1.12,Ae=Math.sin(ut[ct+4])*le*1.12,be=ut[ct+6],de=ut[ct+7],pe=Rt*16;V[pe]=he,V[pe+1]=he*be-Ae*de,V[pe+2]=-Ae,V[pe+3]=0,V[pe+4]=0,V[pe+5]=le,V[pe+6]=0,V[pe+7]=0,V[pe+8]=Ae,V[pe+9]=Ae*be+he*de,V[pe+10]=he,V[pe+11]=0,V[pe+12]=ut[ct],V[pe+13]=ut[ct+1]-.03,V[pe+14]=ut[ct+2],V[pe+15]=1,ht[Rt*2]=Bt,ht[Rt*2+1]=ut[ct+8],Rt++}}}yt=-1;{const ot=st.instanceMatrix.array,O=nt.array;st.instanceMatrix.array=V,nt.array=ht,V=ot,ht=O}const kt=st.instanceMatrix;kt.clearUpdateRanges?.(),kt.addUpdateRange?.(0,Rt*16),st.count=Rt,kt.needsUpdate=!0,nt.needsUpdate=!0,Lt.count=Wt,Lt.instanceMatrix.needsUpdate=!0,Pt.forEach((ot,O)=>{ot.count=$t[O],ot.instanceMatrix.needsUpdate=!0})}}return H}let dr=null;function K1(i,t,e){if(!dr){dr=new Map;for(let s=0;s<lt.length;s+=7){const r=Math.floor((lt[s]+wt)/8),o=Math.floor((lt[s+3]+wt)/8),a=Math.floor((lt[s+2]+wt)/8),l=Math.floor((lt[s+5]+wt)/8);for(let c=r;c<=o;c++)for(let h=a;h<=l;h++){const u=h*400+c;(dr.get(u)||dr.set(u,[]).get(u)).push(s)}}}const n=dr.get(Math.floor((t+wt)/8)*400+Math.floor((i+wt)/8));if(!n)return!1;for(const s of n)if(i>lt[s]-.25&&i<lt[s+3]+.25&&t>lt[s+2]-.25&&t<lt[s+5]+.25&&lt[s+1]<e+.4&&lt[s+4]>e+.05)return!0;return!1}function J1(){const t=document.createElement("canvas");t.width=t.height=128;const e=t.getContext("2d"),n=e.createImageData(128,128);for(let r=0;r<128;r++)for(let o=0;o<128;o++){const a=o/128*2-1,l=r/128*2-1,c=Math.hypot(a,l),h=hi(o*.045+3,r*.045+9,4,2),u=Dt((1-c*1.02)*1.5*(.25+h*1.35)-.14,0,1),f=(r*128+o)*4,m=150+h*90;n.data[f]=n.data[f+1]=n.data[f+2]=m,n.data[f+3]=u*255}e.putImageData(n,0,0);const s=new fc(t);return s.colorSpace=Ie,s}function Q1(i){const e=Gs.length*22,n=new Su,s=new fi(1,1);n.index=s.index,n.attributes.position=s.attributes.position,n.attributes.uv=s.attributes.uv;const r=new Float32Array(e*3),o=new Float32Array(e*3);let a=0;for(const h of Gs)for(let u=0;u<22;u++)r.set([h.x,h.y,h.z],a*3),o.set([u/22,h.s,Math.random()],a*3),a++;n.setAttribute("o",new us(r,3)),n.setAttribute("k",new us(o,3)),n.instanceCount=e;const l=new Mn({transparent:!0,depthWrite:!1,uniforms:{t:js,map:{value:i},fogColor:{value:Wu},fogDensity:{value:.0019}},defines:{USE_FOG:"",FOG_LINEAR:""},vertexShader:"attribute vec3 o,k;uniform float t;varying vec2 u;varying float a;varying float w;varying vec3 vFogP;void main(){float l=fract(k.x+t*.016);float h=l*62.*k.y;vec3 c=o+vec3(h*.42+sin(l*9.+k.z*6.)*2.5*l,h,h*.20+cos(l*7.+k.z*9.)*2.*l);float s=(3.2+l*27.)*k.y;float an=k.z*6.28+t*.03*(k.z-.5)*4.;vec2 q=mat2(cos(an),-sin(an),sin(an),cos(an))*position.xy*s;vec4 mv=viewMatrix*vec4(c,1.);mv.xy+=q;u=uv;a=smoothstep(0.,.08,l)*pow(1.-l,1.25);w=l;vFogP=mv.xyz;gl_Position=projectionMatrix*mv;}",fragmentShader:`uniform sampler2D map;varying vec2 u;varying float a,w;uniform vec3 fogColor;uniform float fogDensity;varying vec3 vFogP;void main(){vec4 q=texture2D(map,u);gl_FragColor=vec4(mix(vec3(.05,.05,.055),vec3(.30,.27,.26),w)*(.5+q.r),q.a*a*.62);
${Yt.fog_fragment}
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    }`}),c=new ce(n,l);return c.frustumCulled=!1,c.renderOrder=5,c}function tv(i=1024){const t=document.createElement("canvas");t.width=t.height=i;const e=t.getContext("2d"),n=e.createImageData(i,i),s=ds.image.data,r=ds.image.width;for(let o=0;o<i;o++)for(let a=0;a<i;a++){const l=a/i*1200-wt,c=o/i*1200-wt,h=xt(l,c),u=(o*i+a)*4,f=Dt(1+(xt(l-3,c-3)-xt(l+3,c+3))*-.06,.62,1.32),m=((o/i*r|0)*r+(a/i*r|0))*4;let g,v,p;if(h<Vn){const d=Dt(-h/9,0,1);g=dt(86,44,d),v=dt(106,66,d),p=dt(108,78,d)}else{const d=Dt(h/55,0,1);g=dt(112,150,d),v=dt(114,140,d),p=dt(82,112,d),h<2.6&&(g=168,v=152,p=116),g*=f,v*=f,p*=f;const _=(x,M,y,S)=>{g=dt(g,M,x),v=dt(v,y,x),p=dt(p,S,x)};_(s[m+3]/255*.55,128,120,110),_(s[m+1]/255*.7,142,122,94),_(s[m+2]/255*.7,142,138,130),_(s[m]/255*.9,205,196,178)}n.data[u]=g,n.data[u+1]=v,n.data[u+2]=p,n.data[u+3]=255}e.putImageData(n,0,0),e.scale(i/1200,i/1200),e.translate(wt,wt);for(const o of ki)e.fillStyle=o.k==2?"rgba(70,64,52,.5)":"rgba(48,62,40,.62)",e.beginPath(),e.arc(o.x,o.z,2.1*o.s,0,6.3),e.fill();for(let o=0;o<lt.length;o+=7){const a=lt[o+3]-lt[o],l=lt[o+5]-lt[o+2];lt[o+6]||a<.12||l<.12||lt[o+4]-xt((lt[o]+lt[o+3])/2,(lt[o+2]+lt[o+5])/2)<1.6||a*l>420||(e.fillStyle=a*l>9?"rgba(74,66,58,.9)":"rgba(58,50,44,.75)",e.fillRect(lt[o],lt[o+2],a,l))}return t}let jt,Pe,ls,Pr,Wo;const Is={x:0,y:0,z:0,yaw:0};let qu=.6,cn=!1;function ev(){if(jt){jt.state=="suspended"&&jt.resume();return}const i=window.AudioContext||window.webkitAudioContext;if(!i)return;jt=new i,Pe=jt.createGain(),Pe.gain.value=qu;const t=jt.createDynamicsCompressor();t.threshold.value=-14,t.ratio.value=5,Pe.connect(t).connect(jt.destination);const e=jt.sampleRate;Pr=jt.createBuffer(1,e*2,e),Wo=jt.createBuffer(1,e*3,e);const n=Pr.getChannelData(0),s=Wo.getChannelData(0);for(let l=0;l<n.length;l++)n[l]=Math.random()*2-1;let r=0;for(let l=0;l<s.length;l++)r=(r+.025*(Math.random()*2-1))/1.025,s[l]=r*6;const o=jt.createBuffer(2,e*1.9,e);for(let l=0;l<2;l++){const c=o.getChannelData(l);let h=0;for(let u=0;u<c.length;u++){const f=u/e,m=Math.exp(-f*3.1)*(f<.012?0:1);h+=(Math.random()*2-1-h)*(.42*Math.exp(-f*1.6)+.05),c[u]=h*m*(1+(Math.random()<.0012?3:0))}}const a=jt.createConvolver();a.buffer=o,ls=jt.createGain(),ls.gain.value=.55,ls.connect(a).connect(Pe),cn=!0}const nv=i=>{qu=i,Pe&&Pe.gain.setTargetAtTime(i,jt.currentTime,.05)},iv=i=>{jt&&(i?jt.suspend():jt.resume())},Vi=i=>{const t=jt.createGain();return t.gain.value=i,t};function er(i,t,e,n=6){if(i==null)return{in:Pe,d:0,w:ls,g:1};const s=i-Is.x,r=(t||0)-Is.y,o=(e||0)-Is.z,a=Math.hypot(s,r,o),l=Vi(Math.min(1,n/(n+a))),c=jt.createStereoPanner(),h=Math.cos(Is.yaw),u=Math.sin(Is.yaw);c.pan.value=a<.5?0:Math.max(-.85,Math.min(.85,(s*h-o*u)/a));const f=jt.createBiquadFilter();f.type="lowpass",f.frequency.value=Math.max(500,19e3/(1+a*.022)),f.connect(c).connect(l).connect(Pe);const m=Vi(Math.min(1.1,.25+a*.011)*Math.min(1,n*3/(n*3+a)));return f.connect(m).connect(ls),{in:f,d:a,w:f,g:1}}function We(i,t,e,n,s,r,o,a=.7,l=Pr){const c=jt.createBufferSource(),h=jt.createBiquadFilter(),u=Vi(0);c.buffer=l,h.type=n,h.Q.value=a,h.frequency.setValueAtTime(s,t),h.frequency.exponentialRampToValueAtTime(Math.max(30,r),t+e),u.gain.setValueAtTime(o,t),u.gain.exponentialRampToValueAtTime(6e-4,t+e),c.connect(h).connect(u).connect(i),c.start(t,Math.random()*1.2,e+.05)}function yn(i,t,e,n,s,r,o="sine"){const a=jt.createOscillator(),l=Vi(0);a.type=o,a.frequency.setValueAtTime(n,t),a.frequency.exponentialRampToValueAtTime(Math.max(20,s),t+e),l.gain.setValueAtTime(r,t),l.gain.exponentialRampToValueAtTime(6e-4,t+e),a.connect(l).connect(i),a.start(t),a.stop(t+e+.02)}const Lh={rifle:[1,170,5200,.13,.2],heavy:[1.12,130,4200,.16,.24],smg:[.74,220,6200,.085,.13],pist:[.72,240,5600,.09,.14],shot:[1.35,105,3e3,.24,.34],snip:[1.6,95,3600,.3,.5]};let ec=0;function sv(i,t,e,n,s=!1){if(!cn||ec>14)return;const r=Lh[i]||Lh.rifle,o=er(s?void 0:t,e,n,s?1:26),a=jt.currentTime+Math.min(1.1,o.d/340);ec++,setTimeout(()=>ec--,220);const l=r[0]*(s?.62:.95),c=.94+Math.random()*.12;if(We(o.in,a,.018,"highpass",2600*c,1800,l*.75),We(o.in,a,r[3],"bandpass",r[2]*c,480,l*1.15,.5),We(o.in,a,r[4],"lowpass",1500*c,90,l*1,.5,Pr),yn(o.in,a,r[4]*.8,r[1]*c*1.3,38,l*.95),s){const h=Vi(.55*l);h.connect(ls),We(h,a,.12,"lowpass",2600,200,.8),yn(Pe,a+.03,.03,2100*c,1500,.02,"square")}}function rv(i,t,e){if(!cn)return;const n=er(i,t,e,3);We(n.in,jt.currentTime,.05,"highpass",3400,2400,.8),We(n.in,jt.currentTime,.12,"bandpass",2200,900,.3,3)}function nc(i,t,e,n,s=1){if(!cn)return;const r=er(t,e,n,t==null?1:4.5),o=jt.currentTime,a=i==0||i==3||i==15||i==2,l=i==4||i==13,c=i==5,h=s*(t==null?.16:.75);We(r.in,o,.07,"lowpass",a?1500:900,160,h*1.2),a?We(r.in,o,.035,"bandpass",3e3,1700,h*.35,1.2):l?(yn(r.in,o,.12,320,260,h*.3,"triangle"),We(r.in,o,.06,"bandpass",2300,1500,h*.4,4)):c?yn(r.in,o,.07,170,95,h*.8,"triangle"):We(r.in,o+.015,.11,"highpass",2400,3600,h*.28)}function ov(i=!1){if(!cn)return;const t=jt.currentTime;yn(Pe,t,.05,i?1900:1150,i?1500:900,.16,"triangle"),i&&yn(Pe,t+.045,.09,2500,2200,.12,"triangle")}function av(){if(!cn)return;const i=jt.currentTime;yn(Pe,i,.1,620,600,.14,"triangle"),yn(Pe,i+.09,.22,930,900,.16,"triangle")}function cv(){if(!cn)return;const i=jt.currentTime;We(Pe,i,.1,"lowpass",900,140,.5),yn(Pe,i,.13,150,70,.4)}function Sc(i,t,e,n){if(!cn)return;const s=er(t,e,n,3.5),r=jt.currentTime;i==4||i==13?(yn(s.in,r,.16,1700+Math.random()*900,1200,.3,"triangle"),We(s.in,r,.04,"highpass",3e3,2e3,.5)):We(s.in,r,.07,"bandpass",1900,500,.7,.8)}function en(i=900,t=.14,e=0){if(!cn)return;const n=jt.currentTime+e;We(Pe,n,.03,"bandpass",i*2,i,t*1.6,2),yn(Pe,n,.03,i,i*.6,t*.5,"square")}function lv(i,t){if(cn)if(i=="shot")for(let e=0;e<6;e++)en(520+e*16,.12,t*(.1+e*.13));else en(700,.15,.12),en(420,.17,t*.52),en(1100,.16,t*.82),en(800,.15,t*.88)}function wc(){en(1300,.1),en(900,.1,.05)}function hv(){cn&&yn(Pe,jt.currentTime,.05,520,300,.06,"triangle")}function uv(i,t,e){if(!cn)return;const n=er(i,t,e,34),s=jt.currentTime+Math.min(1.2,n.d/340);We(n.in,s,1.5,"lowpass",1700,60,1.9,.4),We(n.in,s,.1,"highpass",1700,900,1.1),yn(n.in,s,.9,120,24,1.7),We(n.in,s+.05,2.2,"lowpass",500,50,1.1,.5,Wo)}function fv(i,t,e){if(!cn)return;const n=er(i,t,e,14);We(n.in,jt.currentTime,1.6,"bandpass",3800,1800,.5,.6)}function qo(i=1){cn&&(We(Pe,jt.currentTime,.16,"lowpass",700,70,.5*i),yn(Pe,jt.currentTime,.12,110,45,.4*i))}function dv(){if(!cn)return;const i=jt.currentTime;We(Pe,i,.5,"lowpass",2400,300,.8,.5),yn(Pe,i+.12,.2,90,45,.5)}const Ec={};function Si(i,t,e=1){if(!cn)return;let n=Ec[i];const s=jt.currentTime;if(!n){if(t<=0)return;const o=jt.createBufferSource(),a=jt.createBiquadFilter(),l=Vi(0);if(o.buffer=i=="wind"||i=="rush"?Pr:Wo,o.loop=!0,a.type=i=="wind"||i=="rush"?"bandpass":"lowpass",a.Q.value=i=="wind"?1.1:.7,o.connect(a).connect(l).connect(Pe),o.start(),n=Ec[i]={s:o,fl:a,g:l,o:null},i=="plane"||i=="jeep"||i=="zone"){const c=jt.createOscillator(),h=jt.createOscillator(),u=Vi(i=="zone"?.1:.5);c.type=i=="zone"?"sine":"sawtooth",h.type=c.type,c.connect(u),h.connect(u),u.connect(a),c.start(),h.start(),n.o=c,n.o2=h}}const r={wind:420,rush:900,plane:330,jeep:420,zone:380};if(n.fl.frequency.setTargetAtTime(r[i]*e,s,.12),n.g.gain.setTargetAtTime(t,s,.15),n.o){const o=i=="plane"?62:i=="jeep"?46:88;n.o.frequency.setTargetAtTime(o*e,s,.08),n.o2.frequency.setTargetAtTime(o*e*(i=="zone"?1.5:1.014),s,.08)}}const Tc=()=>{for(const i in Ec)Si(i,0)};function Xu(i){if(!cn)return;const t=jt.currentTime+.1;(i?[[196,0],[294,0],[392,.28],[494,.56],[587,.84],[784,1.12]]:[[196,0],[233,0],[175,.5],[131,1]]).forEach(([e,n])=>{for(const s of[1,1.004]){const r=jt.createOscillator(),o=Vi(0),a=jt.createBiquadFilter();a.type="lowpass",a.frequency.value=1500,r.type="sawtooth",r.frequency.value=e*s,o.gain.setValueAtTime(0,t+n),o.gain.linearRampToValueAtTime(.07,t+n+.05),o.gain.exponentialRampToValueAtTime(7e-4,t+n+(i?2.4:2)),r.connect(a).connect(o).connect(Pe),o.connect(ls),r.start(t+n),r.stop(t+n+2.6)}})}const pv=new C,Ph=new C;class Dh{constructor(t,e=0){this.G=t,this.b={x:0,y:0,z:0,vx:0,vy:0,vz:0,on:!1,h:1.8,r:.33},this.yaw=0,this.pitch=0,this.hp=100,this.boost=0,this.alive=!0,this.kills=0,this.dmg=0,this.name="",this.bot=!0,this.place=0,this.slots=[null,null,null],this.cur=-1,this.ammo={am1:0,am2:0,am3:0,am4:0},this.it={band:0,med:0,drink:0,frag:0,smoke:0},this.vest=null,this.helm=null,this.bag=!1,this.mx=0,this.mz=0,this.sprint=!1,this.crouch=!1,this.aim=!1,this.fire=!1,this.mode="plane",this.cool=0,this.rel=0,this.relT=0,this.rec=0,this.bloom=0,this.heal=null,this.swapT=0,this.stepT=0,this.deadT=0,this.vault=null,this.lastHit=0,this.by=null,this.sw=!1,this.vis=!0,this.dist=0,this.acc=0,this.noise=0,this.fired=!1,this.car=null,this.cook=0,this.smooth=0,this.dy=0,this.chT=0,this.bank=0,this.landT=0,this.dive=0,this.ly=0,this.hv=0,this.throwK="",this.throwT=0,this.ai=null,this.tag=null,this.px=0,this.pz=0,this.tv_=0,this.fireAt=-9,this.gy=0,this.gvy=0,this.s=new Ru(e<0?me.hero:me.looks[e%me.looks.length]),t.scene.add(this.s.g)}get gun(){return this.cur>=0?this.slots[this.cur]:null}show(){const t=this.gun;t?this.s.setGun(bh(t.g.id),t.g.hold):this.s.setGun(null,null)}equip(t){t==this.cur||t>=0&&!this.slots[t]||(this.cur=t,this.rel=0,this.swapT=.35,this.cook=0,this.show(),this.bot||(en(640,.1),en(980,.08,.12)))}startReload(){const t=this.gun;!t||this.rel>0||t.mag>=t.g.mag||!this.ammo[t.g.ammo]||this.heal||(this.rel=this.relT=t.g.reload,this.dist<20&&lv(t.g.id,t.g.reload))}useHeal(t){if(this.heal||this.mode!="ground"||(t||(t=this.hp<=60&&this.it.med?"med":this.it.band&&this.hp<75?"band":this.it.med&&this.hp<92?"med":this.it.drink?"drink":this.it.band&&this.hp<75?"band":void 0),!t||!this.it[t])||t=="band"&&this.hp>=75||t=="med"&&this.hp>=99)return!1;const e=t=="med"?5.5:t=="band"?3.2:2.8;return this.heal={k:t,t:0,T:e},this.rel=0,!0}room(t){const e=this.bag?1.6:1;return({am1:150,am2:100,am3:150,am4:32,band:10,med:3,drink:5,frag:4,smoke:4}[t]||0)*e-(t in this.ammo?this.ammo[t]:this.it[t]||0)}eye(t=pv){const e=this.s.c*-.42+1.58;return t.set(this.b.x,this.b.y+e,this.b.z)}jump(){const t=this.b;if(!(this.mode!="ground"||this.vault||!t.on)){{const e=Math.hypot(this.mx,this.mz);if((e<.1||(this.mx*-Math.sin(this.yaw)+this.mz*-Math.cos(this.yaw))/e>.35)&&this.tryVault())return}t.vy=6.2,t.on=!1,this.crouch=!1}}tryVault(){const t=this.b,e=-Math.sin(this.yaw),n=-Math.cos(this.yaw);let s=-1;for(const v of[.75,1.25,1.75]){const p=fn(t.x,t.y+v,t.z,e,0,n,1.15);p<1.1&&(s=Math.max(s,p))}if(s<0)return!1;const r=t.x+e*(s+.38),o=t.z+n*(s+.38),a=ui(r,o,t.y+2.35,.1),l=a-t.y;if(l<.52||l>2.3||fn(t.x,t.y+1,t.z,0,1,0,l+1.1)<l+.5||fn(r,a+.1,o,0,1,0,1.3)<1)return!1;const u=t.x+e*(s+1.05),f=t.z+n*(s+1.05),m=ui(u,f,a+.1,.1),g=a-m>.45;return this.vault={t:0,T:.34+l*.24,y0:t.y,y1:a+.02,x0:t.x,z0:t.z,x1:g?u:r,z1:g?f:o},this.rel=0,this.dist<25&&nc(5,t.x,t.y,t.z,.8),!0}tick(t){const e=this.b,n=this.G;if(this.fired=!1,this.cool=Math.max(0,this.cool-t),this.swapT=Math.max(0,this.swapT-t),this.noise=Math.max(0,this.noise-t*1.2),this.bloom*=Math.exp(-t*5.5),this.rec*=Math.exp(-t*13),this.throwT=Math.max(0,this.throwT-t),this.landT=Math.max(0,this.landT-t),this.mode=="dead"){this.deadT+=t;return}if(this.mode=="plane"||this.mode=="car")return;if(this.mode=="fall"||this.mode=="chute"){this.sky(t);return}if(this.vault){const x=this.vault;x.t+=t/x.T;const M=Math.min(1,x.t),y=Math.min(1,M*1.7);e.y=dt(x.y0,x.y1,1-(1-y)*(1-y));const S=Dt((M-.42)/.58,0,1);e.x=dt(x.x0,x.x1,S*S*(3-2*S)),e.z=dt(x.z0,x.z1,S*S*(3-2*S)),e.vx=e.vz=e.vy=0,e.on=!0,x.t>=1&&(this.vault=null);return}if(this.boost>0&&(this.boost=Math.max(0,this.boost-t*1.4),this.hp=Math.min(100,this.hp+t*1.1)),this.heal){const x=this.heal;x.t+=t,this.fire||this.sprint?this.heal=null:x.t>=x.T&&(this.it[x.k]--,x.k=="med"?this.hp=Math.max(this.hp,100):x.k=="band"?this.hp=Math.min(75,this.hp+15):this.boost=Math.min(100,this.boost+45),this.heal=null,this.bot||wc())}const s=this.gun;if(this.rel>0&&(this.rel-=t,this.rel<=0&&s)){const x=Math.min(s.g.mag-s.mag,this.ammo[s.g.ammo]);s.mag+=x,this.ammo[s.g.ammo]-=x,this.rel=0}const r=xt(e.x,e.z);this.sw=r<Vn-1.15&&e.y<Vn-.6;const o=Math.hypot(this.mx,this.mz),a=-Math.sin(this.yaw),l=-Math.cos(this.yaw),c=o>.1?(this.mx*a+this.mz*l)/o:0,h=this.sprint&&c>.55&&!this.aim&&!this.fire&&!this.heal&&this.rel<=0&&!this.sw;h&&this.crouch&&(this.crouch=!1);let u=this.sw?1.9:this.crouch?2.3:h?6.5:this.aim?2.7:4.5;c<-.3&&(u*=.78),this.heal&&(u*=.55),this.boost>50&&(u*=1.05),u*=Math.min(1,o);const f=1-Math.exp(-t*(e.on?11:2.2)),m=o>.05?this.mx/o*u:0,g=o>.05?this.mz/o*u:0;e.vx+=(m-e.vx)*f,e.vz+=(g-e.vz)*f,e.h=this.crouch?1.25:1.78;const v=!e.on,p=e.x,d=e.z;if(this.sw?(e.x+=e.vx*t,e.z+=e.vz*t,e.y=dt(e.y,Vn-1.32+Math.sin(n.t*1.7)*.05,1-Math.exp(-t*5)),e.vy=0,e.on=!0):d1(e,t),v&&e.on&&e.hit>4.5&&(this.landT=Math.min(.3,e.hit*.022),this.dist<30&&nc(n.surfAt(e.x,e.y,e.z),this.bot?e.x:void 0,e.y,e.z,1.2)),v&&e.on&&e.hit>13){const x=(e.hit-13)*7.5;n.damage(this,x,null,"fall",!1),this.bot||qo()}const _=Math.hypot(e.x-p,e.z-d)/Math.max(t,1e-4);if(this.smooth+=(Math.min(_,8)-this.smooth)*(1-Math.exp(-t*12)),e.on&&_>1.2&&(this.stepT+=_*t,this.stepT>(_>5?2:1.55))){this.stepT=0;const x=_>5?1:this.crouch?.22:_<3?.4:.7;this.noise=Math.max(this.noise,x*.45),this.dist<34&&nc(n.surfAt(e.x,e.y,e.z),this.bot?e.x:void 0,e.y,e.z,x)}s&&this.fire&&this.cool<=0&&this.rel<=0&&this.swapT<=0&&!h&&!this.sw&&this.throwT<=0&&(s.mag<=0?(this.bot||en(1500,.1),this.cool=.25,this.startReload()):(n.shoot(this),this.fired=!0,s.g.auto||(this.fire=!1)))}sky(t){const e=this.b,n=this.mode=="fall",s=-Math.sin(this.yaw),r=-Math.cos(this.yaw),o=Math.hypot(this.mx,this.mz);o>.1&&(this.mx*s+this.mz*r)/o,this.dive+=(Dt((-this.pitch-.15)*1.25,0,1)*(n?1:.8)-this.dive)*(1-Math.exp(-t*2.2));const a=this.dive,l=e.y-Math.max(Vn,ui(e.x,e.z,e.y+.6)),c=n?dt(16,30,Math.sin(a*Math.PI)*.8)*o:dt(4.5,12.5,o)*(1+a*.25)*(l<5?.45+l*.11:1),h=o>.1?this.mx/o:s,u=o>.1?this.mz/o:r,f=1-Math.exp(-t*(n?.9:1.5));e.vx+=(h*c-e.vx)*f,e.vz+=(u*c-e.vz)*f,this.chT+=t;const m=n?0:Math.min(1,this.chT/1.1),g=n?-dt(36,58,a):-(l<7?dt(2.6,6.5,Dt(l/7,0,1)):dt(5.6,9,a));e.vy+=(g-e.vy)*(1-Math.exp(-t*(n?.75:.5+m*3.2)));const v=-r,p=s,d=o>.1?this.mx*v+this.mz*p:0;this.bank+=(Dt(d*.9+this.tv_*.16,-1,1)-this.bank)*(1-Math.exp(-t*2.4)),e.on=!1,e.h=1.7,m1(e,e.vx*t,e.vz*t);const _=e.y+e.vy*t,x=Math.max(Vn-1.3,ui(e.x,e.z,e.y+.3));n&&_-Math.max(0,xt(e.x,e.z))<72&&this.open(),_<=x+.02?(e.y=x,e.on=!0,this.mode="ground",this.landT=.55,e.vy=0,e.vx*=.6,e.vz*=.6,this.G.shedChute(this),this.dist<30&&qo(.8),this.crouch=!1):e.y=_}open(){if(this.mode!="fall")return;this.mode="chute",this.chT=0;const t=this.G.newChute();this.G.chutes.set(this,t),t.position.set(0,0,0),t.rotation.set(0,0,0),t.visible=t.children[1].visible=!0,this.s.g.add(t),t.scale.set(.05,.3,.05),this.bot||dv()}draw(t,e,n){const s=this.s,r=this.b,o=this.G;if(this.dist=Math.hypot(r.x-e.x,r.y-e.y,r.z-e.z),this.mode=="plane"){s.g.visible=!1;return}{let x=this.yaw-this.dy;for(;x>Math.PI;)x-=6.28319;for(;x<-Math.PI;)x+=6.28319;const M=this.mode=="ground"?this.bot?14:this.aim||this.fire?60:26:4.5,y=x*(1-Math.exp(-t*M));this.dy+=y,this.tv_+=(Dt(y/Math.max(t,.004),-6,6)-this.tv_)*(1-Math.exp(-t*10))}Ph.set(r.x,r.y+1,r.z);const a=mv;a.center.copy(Ph),a.radius=this.mode=="chute"?8:3,this.vis=this.dist<(this.mode=="ground"||this.mode=="dead"?360:620)&&n.intersectsSphere(a),s.g.visible=this.vis&&!(o.scoped&&!this.bot);const l=o.chutes.get(this);if(l){const x=Dt(this.chT/1,0,1),M=1-Math.pow(1-x,3),y=1+Math.sin(x*Math.PI*2.2)*.1*(1-x);l.scale.set(Math.max(.06,M*y),dt(.55,1,Math.min(1,x*2.4))*(1+Math.sin(o.t*3.1+this.hv)*.006),Math.max(.1,M*(2-y))),l.rotation.set(-.04+Math.sin(o.t*1.3)*.02,0,-this.bank*.1)}if(!s.g.visible&&this.bot&&this.mode!="dead")return;if(this.mode=="dead"){s.rag&&(s.lod(this.dist>o.lodD,this.dist<o.shR),s.update(t));return}const c=this.mode=="chute"||this.mode=="fall";if(this.mode!="ground"||this.vault||!r.on||this.sw||Math.abs(r.y-this.gy)>.75||t<=0)this.gy=r.y,this.gvy=r.on?0:r.vy;else{const x=1-Math.exp(-t*11),M=this.gy+this.gvy*t,y=r.y-M;this.gy=M+y*x,this.gvy+=y*(2*(2-x)-4*Math.sqrt(1-x))/t,this.gvy=Dt(this.gvy,-6,6),this.gy=Dt(this.gy,r.y-.3,r.y+.3)}if(s.g.position.set(r.x,this.gy,r.z),s.g.rotation.set(0,this.dy,0,"YXZ"),c){const x=this.mode=="chute"?1:0,M=this.chT,y=x*Math.exp(-M*.9)*Math.sin(M*3.4)*.42;s.g.rotation.set(-x*.05-this.dive*.1*x+y,this.dy,-this.bank*.3*x+Math.sin(o.t*1.1+this.hv)*.025*x),ic.set(0,3.2*x,0),Fh.copy(ic).applyEuler(s.g.rotation),s.g.position.add(ic).sub(Fh)}if(this.car){const x=this.car;s.g.position.copy(x.seat()),s.g.quaternion.copy(x.m.quaternion)}this.acc+=t;const h=this.dist>o.lodD;if(s.lod(h&&this.bot,this.dist<o.shR),this.bot&&this.dist>22&&this.acc<(this.dist>170?.066:this.dist>60?.033:o.q=="high"?0:.024))return;const u=Math.min(.12,this.acc);this.acc=0,s.floor=this.dist<26&&this.mode=="ground"?o.footF:null;const f=Math.hypot(r.vx,r.vz),m=-Math.sin(this.dy),g=-Math.cos(this.dy),v=-g,p=m;if(s.speed=this.mode=="ground"&&!this.sw&&!this.vault?this.smooth:0,f>.25){let x=Math.atan2(r.vx*v+r.vz*p,r.vx*m+r.vz*g)-s.dir;for(;x>Math.PI;)x-=6.28319;for(;x<-Math.PI;)x+=6.28319;s.dir+=x*(1-Math.exp(-u*14)),s.dir>Math.PI&&(s.dir-=6.28319),s.dir<-Math.PI&&(s.dir+=6.28319)}s.crouch=this.crouch?1:0,s.land=this.landT>0?Dt(this.landT*3,0,.8):0,s.pitch+=((this.mode=="ground"?Dt(this.pitch,-1.1,1.1):0)-s.pitch)*(1-Math.exp(-u*(this.bot?12:40))),s.turnV=this.tv_,s.dive=this.dive,s.bank=this.bank;const d=(x,M,y=9)=>{s[x]+=(M-s[x])*(1-Math.exp(-u*y))},_=!r.on&&this.mode=="ground";if(d("air",this.vault?1:_?r.vy>1?.75:.5:0,this.vault||_?9:12),d("fall",this.mode=="fall"?1:0,this.mode=="fall"?5:this.mode=="chute"?2.6:7),d("chute",this.mode=="chute"?1:0,this.mode=="chute"?2.4:6),d("sit",this.car?1:0,30),d("swim",this.sw?1:0,6),s.aim=this.aim||this.fire||o.t-this.fireAt<.8?1:0,s.reload=this.rel>0?1-this.rel/this.relT:0,s.recoil=this.rec,s.heal=this.heal?1:0,s.gun.visible=this.mode=="ground"&&!this.sw&&!this.car&&this.throwT<=0,s.bag.visible=this.bag,s.throwT=this.throwT,this.dist<46){const x=this.slots.findIndex((S,w)=>S&&w<2&&w!=this.cur),M=x>=0?this.slots[x].g.id:"",y=M+(this.bag?1:0);y!=s.bk&&s.setBack(y,M?bh(M):null,this.bag)}s.update(u)}}const mv=new Ri,ic=new C,Fh=new C,gv=["Rook","Vesper","Hollis","Tamsin","Bracken","Odell","Quill","Marlow","Jarrah","Sable","Finch","Corvin","Teague","Isolde","Ransom","Wren","Kestrel","Dunmore","Ash","Larkin","Mercer","Nyx","Otis","Pike","Remy","Slate","Thorne","Usha","Voss","Wilder","Yarrow","Zane","Bramble","Cole","Dax","Ember","Flint","Greer","Huxley","Idris","Juno","Knox","Lyra","Moss"];let Ac=0;const vv=()=>{Ac=2},Co=i=>{for(;i>Math.PI;)i-=6.28319;for(;i<-Math.PI;)i+=6.28319;return i},ia=(i,t)=>{const e=Dt(Math.floor(i+wt),0,Qt-1),n=Dt(Math.floor(t+wt),0,Qt-1);return!wi[n*Qt+e]};function xv(i,t,e,n){i.ai={sk:t,next:Math.random()*.4,tg:null,seen:0,lost:9,lx:0,lz:0,ly:0,p:null,pi:0,gx:0,gz:0,st:"loot",ex:0,ey:0,ew:0,burst:0,pause:0,str:1,strT:0,loot:null,stuck:0,ox:0,oz:0,jump:e,place:n,look:0,lookT:0,bad:new Set,hide:0,cr:0,idle:0,react:0,tries:0}}function _v(i,t,e){const n=i.ai,s=i.b;if(i.mode=="fall"||i.mode=="chute"){const r=n.place.x-s.x,o=n.place.z-s.z,a=Math.hypot(r,o);i.yaw+=Co(Math.atan2(-r,-o)-i.yaw)*Math.min(1,e*2),i.mx=r/(a||1)*Math.min(1,a/14),i.mz=o/(a||1)*Math.min(1,a/14),i.pitch=-.2;return}i.mode=="ground"&&(n.next-=e,n.lost+=e,n.next<=0&&(n.next=(i.dist<120?.22:.5)+Math.random()*.14,Mv(i,t),yv(i,t)),wv(i,t,e),Ev(i,t,e))}function Mv(i,t){const e=i.ai,n=i.b,s=-Math.sin(i.yaw),r=-Math.cos(i.yaw);let o=null,a=1e9,l=0;const c=(i.gun?.g.id=="snip"?230:150)*(.75+e.sk*.4),h=t.F.filter(u=>u!==i&&u.alive&&u.mode!="plane"&&Math.abs(u.b.x-n.x)<c&&Math.abs(u.b.z-n.z)<c).map(u=>({o:u,d:Math.hypot(u.b.x-n.x,u.b.z-n.z)})).filter(u=>u.d<c).sort((u,f)=>u.d-f.d);for(const{o:u,d:f}of h){if(l>=4)break;const m=(u.b.x-n.x)/(f||1),g=(u.b.z-n.z)/(f||1),v=m*s+g*r,p=f<u.noise*62,d=f<9;if(v<.15&&!p&&!d&&e.tg!==u)continue;const _=u.crouch&&!u.fired?.62:1;if(f>c*_&&!p||u.mode=="fall")continue;l++;const x=n.y+(i.crouch?1.1:1.6);if(Bo(n.x,x,n.z,u.b.x,u.b.y+(u.crouch?.95:1.45),u.b.z)&&!t.smoked(n.x,x,n.z,u.b.x,u.b.y+1.2,u.b.z)){const M=f*(e.tg===u?.7:1);M<a&&(a=M,o=u)}}if(o?(e.tg!==o&&(e.react=dt(.85,.32,e.sk)*(o.bot?1:1.25)+Math.random()*.35,e.seen=0,e.ex=(Math.random()-.5)*.22,e.ey=(Math.random()-.5)*.1),e.tg=o,e.lost=0,e.lx=o.b.x,e.lz=o.b.z,e.ly=o.b.y):e.tg&&(e.lost>5||!e.tg.alive)&&(e.tg=null),i.lastHit>0&&i.by&&i.by.alive&&!e.tg&&(e.look=Math.atan2(-(i.by.b.x-n.x),-(i.by.b.z-n.z))+(Math.random()-.5)*.5,e.lookT=1.6,e.lx=i.by.b.x,e.lz=i.by.b.z,e.hide=1.2),!e.tg)for(const u of t.heard){if(u.f===i)continue;if(Math.hypot(u.x-n.x,u.z-n.z)<120&&Math.random()<.25){e.look=Math.atan2(-(u.x-n.x),-(u.z-n.z)),e.lookT=1.3;break}}}const Yu=i=>i.slots.some(t=>t&&(t.mag>0||i.ammo[t.g.ammo]>0));function Uh(i,t){let e=-1,n=-1;return i.slots.forEach((s,r)=>{if(!s||!s.mag&&!i.ammo[s.g.ammo])return;let o=s.g.tier*10;s.g.id=="shot"&&(o=t<16?50:t<30?15:3),s.g.id=="snip"&&(o=t>55?48:t<22?6:20),s.g.id=="smg"&&(o=t<34?36:14),s.mag||(o*=.7),o>n&&(n=o,e=r)}),e}function yv(i,t){const e=i.ai,n=i.b,s=t.zone,r=s.next&&Math.hypot(n.x-s.nx,n.z-s.nz)>s.nr*.86,o=Math.hypot(n.x-s.x,n.z-s.z)>s.r-6||r&&s.eta(n.x,n.z)<14;if(i.crouch=!1,e.tg){const c=Math.hypot(e.tg.b.x-n.x,e.tg.b.z-n.z),h=Uh(i,c);if(h<0){if(c<16&&e.tg.gun){e.st="flee",e.p||si(i,n.x+(n.x-e.lx)/(c||1)*45,n.z+(n.z-e.lz)/(c||1)*45);return}e.tg=null}else{if(i.equip(h),i.hp<38&&(i.it.med||i.it.band)&&e.lost>1.2){e.st="heal",i.useHeal();return}i.hp<42&&e.hide<=0&&e.lost<1&&Math.random()<.35*e.sk+.1&&(Sv(i),e.hide=3),e.st="fight",e.lost>.9&&e.lost<5&&!e.p&&!o&&i.hp>45&&si(i,e.lx,e.lz),c>70&&e.lost<.5&&i.gun?.g.id!="snip"&&Math.random()<.2&&si(i,dt(n.x,e.lx,.35),dt(n.z,e.lz,.35)),c>28&&e.lost<.4&&e.sk>.45&&(i.crouch=e.cr>0),o&&!e.p&&bo(i,t);return}}const a=Uh(i,40);a>=0&&i.equip(a);const l=i.gun;if(l&&l.mag<l.g.mag*.6&&i.startReload(),o){e.st="move",(!e.p||e.st2!="zone")&&(bo(i,t),e.st2="zone");return}if(e.st2="",i.hp<62&&(i.it.med||i.it.band&&i.hp<60)||i.hp<92&&i.it.med>1){e.st="heal",i.heal||(e.p=null,i.useHeal());return}if(e.st!="loot"||!e.loot||e.loot.gone){const c=bv(i,t);if(c){e.st="loot",e.loot=c,si(i,c.x,c.z);return}}if(e.st=="loot"&&e.loot&&!e.loot.gone){if(!e.p){const c=Math.hypot(e.loot.x-n.x,e.loot.z-n.z);c>1.1&&si(i,e.loot.x,e.loot.z),(c<1.5||++e.tries>6)&&(c<2.2&&t.take(i,e.loot,!0),e.bad.add(e.loot),e.loot=null,e.tries=0)}return}if(!e.p){if(e.st="move",t.left<5&&Yu(i)){const c=t.F.filter(u=>u.alive&&u!==i),h=c[Math.random()*c.length|0];if(h){const u=h.b.x+Math.random()*24-12,f=h.b.z+Math.random()*24-12;if(Math.hypot(u-s.x,f-s.z)<s.r){si(i,u,f);return}}}if(r||Math.random()<.3)bo(i,t);else{let c=null,h=1e9;for(let u=0;u<14;u++){const f=Ws[Math.random()*Ws.length|0];if(!f.g||Math.hypot(f.x-s.nx,f.z-s.nz)>s.nr*.9)continue;const m=Math.hypot(f.x-n.x,f.z-n.z);m>12&&m<h&&(h=m,c=f)}c&&h<170?si(i,c.x,c.z):Math.random()<.5?bo(i,t):e.idle=1.5+Math.random()*2.5}}}function bv(i,t){let e=null,n=0;const s=!i.slots[0]&&!i.slots[1],r=i.b;return t.nearEach(r.x,r.z,s?46:26,o=>{if(o.gone||!o.gr||i.ai.bad.has(o))return;const a=Math.hypot(o.x-r.x,o.z-r.z);let l=0;const c=o.k;if(Rn[c]){const u=Rn[c].tier;if(c=="pist")l=Yu(i)?0:26;else if(!i.slots[0]||!i.slots[1])l=s?90:34;else{const f=Math.min(i.slots[0].g.tier,i.slots[1].g.tier);l=u>f?22:0}}else c in i.ammo?l=i.slots.some(f=>f&&f.g.ammo==c)&&i.room(c)>10?i.ammo[c]<45?30:9:0:c=="med"||c=="band"?l=i.room(c)>0&&i.it[c]<3?16:0:c=="frag"?l=i.it.frag<2?8:0:c=="vest"?l=(i.vest?.l||0)<o.l?30:0:c=="helm"?l=(i.helm?.l||0)<o.l?28:0:c=="bag"&&(l=i.bag?0:12);const h=l/(5+a);h>n&&(n=h,e=o)}),e}function bo(i,t){const e=t.zone;for(let n=0;n<12;n++){const s=Math.random()*6.283,r=Math.sqrt(Math.random())*e.nr*.62,o=e.nx+Math.cos(s)*r,a=e.nz+Math.sin(s)*r;if(xt(o,a)>.6&&ia(o,a)){si(i,o,a);return}}si(i,e.nx,e.nz)}function Sv(i){const t=i.ai,e=i.b;let n=0,s=0,r=1e9;for(let o=0;o<10;o++){const a=o/10*6.283+Math.random()*.5,l=5+Math.random()*9,c=e.x+Math.cos(a)*l,h=e.z+Math.sin(a)*l;if(!ia(c,h))continue;const u=xt(c,h);if(Bo(c,u+1.1,h,t.lx,t.ly+1.5,t.lz))continue;const f=l+Math.random()*3;f<r&&(r=f,n=c,s=h)}r<1e9&&si(i,n,s)}function si(i,t,e){const n=i.ai;n.gx=t,n.gz=e,n.p=null,n.re=0,Rc(i)}function Rc(i){const t=i.ai,e=i.b;if(Ac<=0){t.re=.05;return}Ac--;let n=t.gx,s=t.gz;if(Math.hypot(n-e.x,s-e.z)>58){const o=Math.atan2(s-e.z,n-e.x);for(const a of[0,.35,-.35,.75,-.75,1.2,-1.2]){const c=e.x+Math.cos(o+a)*52,h=e.z+Math.sin(o+a)*52;if(ia(c,h)&&xt(c,h)>-.4){n=c,s=h;break}}}if(t.p=xc(e.x,e.z,n,s)?[n,s]:v1(e.x,e.z,n,s,i.dist<150?3200:1800),t.pi=0,t.p)t.fail=0;else{t.fail=(t.fail||0)+1;const o=Math.random()*6.283,a=e.x+Math.cos(o)*7,l=e.z+Math.sin(o)*7;xc(e.x,e.z,a,l)&&(t.p=[a,l]),t.loot&&(t.bad.add(t.loot),t.loot=null),t.fail>4&&(t.fail=0,t.gx=e.x,t.gz=e.z)}}function wv(i,t,e){const n=i.ai,s=i.b;if(i.mx=i.mz=0,i.sprint=!1,n.idle-=e,n.hide-=e,i.lastHit-=e,n.cr-=e,n.cr<-2.5&&(n.cr=1.2+Math.random()*2),i.heal)return;n.re>0&&!n.p&&(n.re-=e,n.re<=0&&Rc(i));const r=n.st=="fight"&&n.tg&&n.lost<.8;if(n.p&&!(r&&n.hide<=0&&Math.random()<0)){const o=n.p[n.pi],a=n.p[n.pi+1],l=o-s.x,c=a-s.z,h=Math.hypot(l,c);if(h<.75?(n.pi+=2,n.pi>=n.p.length&&(n.p=null,Math.hypot(n.gx-s.x,n.gz-s.z)>3&&Rc(i))):(i.mx=l/h,i.mz=c/h,i.sprint=!r&&(n.st=="move"||n.st=="flee"||Math.hypot(n.gx-s.x,n.gz-s.z)>16||n.hide>0)),n.stuck+=e,n.stuck>1.1){if(Math.hypot(s.x-n.ox,s.z-n.oz)<.55){i.jump(),n.p=null,n.re=.05;const u=Math.random()<.5?1:-1;s.vx+=-i.mz*3*u,s.vz+=i.mx*3*u}n.ox=s.x,n.oz=s.z,n.stuck=0}}else if(r){n.strT-=e,n.strT<=0&&(n.strT=.5+Math.random()*1.1,n.str=Math.random()<.18?0:Math.random()<.5?1:-1,Math.random()<.05*n.sk&&i.dist<60&&i.jump());const o=n.lx-s.x,a=n.lz-s.z,l=Math.hypot(o,a)||1,c=-a/l*n.str,h=o/l*n.str,u=l>32?.25:l<8?-.4:0;let f=c+o/l*u,m=h+a/l*u;ia(s.x+f*1.1,s.z+m*1.1)||(n.str*=-1,f=m=0),(!i.crouch||n.sk<.5)&&(i.mx=f*.8,i.mz=m*.8)}!i.sw&&xt(s.x+i.mx*3,s.z+i.mz*3)<-.7&&t.zone.r>90&&(n.p=null)}function Ev(i,t,e){const n=i.ai,s=i.b;i.fire=!1,i.aim=!1,n.lookT-=e;let r,o=0,a=5.5;if(n.tg&&n.lost<2.2&&i.gun){const l=n.tg,c=i.gun,h=n.lost<.6,u=h?l.b.x:n.lx,f=h?l.b.z:n.lz,m=(h?l.b.y:n.ly)+(l.crouch?.8:1.18),g=u-s.x,v=f-s.z,p=Math.hypot(g,v)||1,d=p/c.g.vel;n.seen+=e;const _=dt(.05,.016,n.sk)*(1/(1+n.seen*.75)+.3)*(l.bot?1.3:t.ease)*(1+Math.hypot(l.b.vx,l.b.vz)*.1)*(p<12?1.7:1)+(i.lastHit>0?.012:0);n.ew-=e,n.ew<=0&&(n.ew=.22+Math.random()*.3,n.nx=(Math.random()+Math.random()-1)*_,n.ny=(Math.random()+Math.random()-1)*_*.7),n.ex+=(n.nx-n.ex)*Math.min(1,e*7),n.ey+=(n.ny-n.ey)*Math.min(1,e*7);const x=u+(h?l.b.vx*d*.9:0),M=f+(h?l.b.vz*d*.9:0);r=Math.atan2(-(x-s.x),-(M-s.z))+n.ex,o=Math.atan2(m+4.9*d*d-(s.y+(i.crouch?1.05:1.5)),p)+n.ey,a=dt(6,11,n.sk),i.aim=!0,n.react-=e;const y=Math.abs(Co(r-i.yaw));if(h&&n.react<=0&&y<.09+1.2/p&&i.rel<=0&&i.swapT<=0)if(n.pause>0)n.pause-=e;else{i.fire=!0,n.burst+=e;const S=c.g.auto?p<18?1.3:p<50?.5:.24:.02;n.burst>S&&(n.burst=0,n.pause=(c.g.auto?dt(.55,.24,n.sk):dt(.5,.1,n.sk))*(p>50?1.6:1)*(.7+Math.random()*.7))}c.mag<=0&&i.startReload(),!h&&i.it.frag&&n.lost>1&&n.lost<1.3&&p>9&&p<32&&i.dist<200&&Math.random()<e*.8*n.sk&&t.throwIt(i,"frag",u,f)}else n.lookT>0?r=n.look:Math.hypot(i.mx,i.mz)>.1?r=Math.atan2(-i.mx,-i.mz):r=i.yaw+Math.sin(t.t*.5+n.sk*40)*.02;i.yaw=Co(i.yaw+Dt(Co(r-i.yaw),-a*e,a*e)*Math.min(1,1)),i.pitch+=Dt(o-i.pitch,-4*e,4*e)}const So=520;class Tv{constructor(t){this.g=new an,this.P=[],this.n=0,this.pos=new Float32Array(So*3),this.col=new Float32Array(So*4),this.dat=new Float32Array(So*3),this.T=[],this.di=0,this.lt=0,this.flash=[],this.fi=0;const e=new fi(1,1),n=this.ig=new Su;n.index=e.index,n.attributes.position=e.attributes.position,n.attributes.uv=e.attributes.uv;const s=(v,p)=>{const d=new us(v,p);return d.setUsage(35048),d};n.setAttribute("ip",s(this.pos,3)),n.setAttribute("ic",s(this.col,4)),n.setAttribute("id",s(this.dat,3));const r=new Mn({transparent:!0,depthWrite:!1,blending:5,blendSrc:201,blendDst:205,uniforms:{map:{value:t},fogColor:{value:Wu},fogDensity:{value:.0019}},defines:{USE_FOG:"",FOG_LINEAR:""},vertexShader:"attribute vec3 ip,id;attribute vec4 ic;varying vec2 u;varying vec4 c;varying float ad;varying vec3 vFogP;void main(){float a=id.y;vec4 mv=viewMatrix*vec4(ip,1.);mv.xy+=mat2(cos(a),-sin(a),sin(a),cos(a))*position.xy*id.x;u=uv;c=ic;ad=id.z;vFogP=mv.xyz;gl_Position=projectionMatrix*mv;}",fragmentShader:`uniform sampler2D map;varying vec2 u;varying vec4 c;varying float ad;uniform vec3 fogColor;uniform float fogDensity;varying vec3 vFogP;void main(){vec4 q=texture2D(map,u);float a=q.a*c.a;if(a<.004)discard;gl_FragColor=vec4(c.rgb*(.55+q.r*.8),1.);
      ${Yt.fog_fragment}
      gl_FragColor.rgb*=a;gl_FragColor.a=a*(1.-ad);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      }`}),o=new ce(n,r);o.frustumCulled=!1,o.renderOrder=20,this.g.add(o),n.instanceCount=0;const a=new Wn(.028,.028,1);a.translate(0,0,-.5),this.tr=new cs(a,new Xs({color:new qt(3.2,2,.9),transparent:!0,opacity:.8,blending:2,depthWrite:!1}),70),this.tr.frustumCulled=!1,this.tr.count=0,this.g.add(this.tr);const l=document.createElement("canvas");l.width=l.height=64;const c=l.getContext("2d"),h=c.createRadialGradient(32,32,2,32,32,30);h.addColorStop(0,"rgba(8,7,6,1)"),h.addColorStop(.22,"rgba(14,12,11,.95)"),h.addColorStop(.3,"rgba(70,64,58,.55)"),h.addColorStop(1,"rgba(60,54,48,0)"),c.fillStyle=h,c.fillRect(0,0,64,64),this.dc=new cs(new fi(1,1),new _n({map:new fc(l),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4,roughness:1}),160),this.dc.frustumCulled=!1,this.dc.count=0,this.g.add(this.dc),this.light=new Zg(16756832,0,16,1.8),this.g.add(this.light);const u=document.createElement("canvas");u.width=u.height=128;const f=u.getContext("2d");f.translate(64,64),f.globalCompositeOperation="lighter";for(let v=0;v<11;v++){f.rotate(.571);const p=30+v*37%31,d=f.createLinearGradient(0,0,p,0);d.addColorStop(0,"rgba(255,220,150,.9)"),d.addColorStop(1,"rgba(255,110,20,0)"),f.fillStyle=d,f.beginPath(),f.moveTo(0,-7),f.lineTo(p,0),f.lineTo(0,7),f.fill()}const m=f.createRadialGradient(0,0,1,0,0,26);m.addColorStop(0,"rgba(255,250,230,1)"),m.addColorStop(1,"rgba(255,140,40,0)"),f.fillStyle=m,f.fillRect(-64,-64,128,128);const g=new fc(u);for(let v=0;v<6;v++){const p=new ce(new fi(1,1),new Xs({map:g,transparent:!0,blending:2,depthWrite:!1,color:new qt(2.4,2,1.5)}));p.visible=!1,p.renderOrder=21,this.flash.push(p),this.g.add(p)}}puff(t,e,n,s={}){this.P.length>=So&&this.P.shift(),this.P.push({x:t,y:e,z:n,vx:s.vx||0,vy:s.vy||0,vz:s.vz||0,s:s.s||.2,gs:s.gs||1,l:0,L:s.L||.8,c:s.c||[.4,.37,.33],a:s.a??.6,r:Math.random()*6,vr:(Math.random()-.5)*(s.vr??1.4),g:s.g||0,dr:s.dr??1.6,ad:s.ad||0,c2:s.c2})}dust(t,e,n,s,r,o,a,l=5,c=1){for(let h=0;h<l;h++){const u=(.6+Math.random()*2.2)*c;this.puff(t+s*.05,e+r*.05,n+o*.05,{vx:s*u+(Math.random()-.5)*1.4*c,vy:r*u+(Math.random()-.2)*1.4*c,vz:o*u+(Math.random()-.5)*1.4*c,s:.1*c,gs:1.5*c,L:.45+Math.random()*.5,c:a,a:.55,dr:3.2,g:-.6})}for(let h=0;h<l*.6;h++)this.puff(t,e,n,{vx:s*3+(Math.random()-.5)*5,vy:r*3+Math.random()*3.5,vz:o*3+(Math.random()-.5)*5,s:.05*c,gs:0,L:.5,c:a.map(u=>u*.55),a:1,g:-11,dr:.4})}spark(t,e,n,s,r,o,a=5){for(let l=0;l<a;l++)this.puff(t,e,n,{vx:s*4+(Math.random()-.5)*7,vy:r*4+Math.random()*4,vz:o*4+(Math.random()-.5)*7,s:.055,gs:-.05,L:.28,c:[5,2.9,1],a:1,g:-12,dr:.5,ad:1})}mark(t,e,n,s,r,o,a=.13){const l=new Ot,c=new Me().setFromUnitVectors(new C(0,0,1),new C(s,r,o));l.compose(new C(t+s*.012,e+r*.012,n+o*.012),c,new C(a,a,a)),this.dc.setMatrixAt(this.di,l),this.di=(this.di+1)%160,this.dc.count=Math.min(160,Math.max(this.dc.count,this.di||160)),this.dc.instanceMatrix.needsUpdate=!0}tracer(t,e,n,s,r,o){this.T.length<70&&this.T.push({ax:t,ay:e,az:n,bx:s,by:r,bz:o,l:0,d:Math.hypot(s-t,r-e,o-n)})}muzzle(t,e,n=1){const s=this.flash[this.fi=(this.fi+1)%6];s.position.copy(t),s.rotation.z=Math.random()*6,s.scale.setScalar((.34+Math.random()*.22)*n),s.visible=!0,s.l=.045,e&&(this.light.position.copy(t),this.light.intensity=26*n,this.lt=.05),this.puff(t.x,t.y,t.z,{s:.08,gs:1.1,L:.5,c:[.42,.4,.38],a:.2,vy:.5})}boom(t,e,n){for(let s=0;s<16;s++){const r=Math.random()*6.28,o=Math.random()*1.4,a=3+Math.random()*7;this.puff(t,e+.3,n,{vx:Math.cos(r)*Math.cos(o)*a,vy:Math.sin(o)*a,vz:Math.sin(r)*Math.cos(o)*a,s:.8,gs:4.5,L:.32+Math.random()*.25,c:[5.5,2.5,.7],a:.95,ad:.85,dr:4.5})}for(let s=0;s<26;s++){const r=Math.random()*6.28,o=2+Math.random()*7;this.puff(t,e+.3,n,{vx:Math.cos(r)*o,vy:1+Math.random()*6,vz:Math.sin(r)*o,s:1,gs:3.2,L:1.2+Math.random()*2.2,c:[.16,.145,.13],a:.7,dr:2.3,g:.4})}for(let s=0;s<26;s++){const r=Math.random()*6.28,o=5+Math.random()*12;this.puff(t,e+.3,n,{vx:Math.cos(r)*o,vy:4+Math.random()*10,vz:Math.sin(r)*o,s:.09,gs:0,L:.9,c:[.12,.1,.08],a:1,g:-16,dr:.3})}this.light.position.set(t,e+1.4,n),this.light.intensity=420,this.lt=.16}update(t,e){const n=this.P;let s=0;for(let c=n.length-1;c>=0;c--){const h=n[c];if(h.l+=t,h.l>=h.L){n[c]=n[n.length-1],n.pop();continue}const u=Math.exp(-h.dr*t);h.vx*=u,h.vy=h.vy*u+h.g*t,h.vz*=u,h.x+=h.vx*t,h.y+=h.vy*t,h.z+=h.vz*t,h.r+=h.vr*t,h.s+=h.gs*t*(1-h.l/h.L*.6)}const r=e.position;n.length<220&&n.sort((c,h)=>(h.x-r.x)**2+(h.y-r.y)**2+(h.z-r.z)**2-(c.x-r.x)**2-(c.y-r.y)**2-(c.z-r.z)**2);for(const c of n){const h=c.l/c.L,u=c.a*Math.min(1,h*14)*Math.pow(1-h,.9),f=s*3;this.pos[f]=c.x,this.pos[f+1]=c.y,this.pos[f+2]=c.z;const m=c.ad?1-h*.75:1;this.col[s*4]=c.c[0]*m,this.col[s*4+1]=c.c[1]*m*m,this.col[s*4+2]=c.c[2]*m*m,this.col[s*4+3]=u,this.dat[f]=Math.max(.01,c.s),this.dat[f+1]=c.r,this.dat[f+2]=c.ad,s++}this.ig.instanceCount=s;for(const c of["ip","ic","id"])this.ig.attributes[c].needsUpdate=!0;const o=new Ot,a=new C(0,0,-1);let l=0;for(let c=this.T.length-1;c>=0;c--){const h=this.T[c];if(h.l+=t*520,h.l>h.d+18){this.T.splice(c,1);continue}const u=Math.max(0,h.l-18)/h.d,f=Math.min(1,h.l/h.d);if(f<=u)continue;const m=new C(h.bx-h.ax,h.by-h.ay,h.bz-h.az),g=new C(h.ax,h.ay,h.az).addScaledVector(m,u),v=h.d*(f-u),p=g.distanceTo(r);o.compose(g,new Me().setFromUnitVectors(a,m.normalize()),new C(1+p*.018,1+p*.018,v)),this.tr.setMatrixAt(l++,o)}this.tr.count=l,this.tr.instanceMatrix.needsUpdate=!0,this.lt>0&&(this.lt-=t,this.lt<=0&&(this.light.intensity=0));for(const c of this.flash)c.visible&&(c.quaternion.copy(e.quaternion),c.rotateZ(c.id),c.l-=t,c.l<=0&&(c.visible=!1))}}const gt={mx:0,my:0,lx:0,ly:0,fire:!1,aim:!1,sprint:!1,jump:!1,touch:!1,locked:!1,q:[]},hs=new Set;let Gi=!1,Lo;const Av={KeyF:"use",KeyE:"use",KeyR:"reload",Digit1:"g0",Digit2:"g1",Digit3:"g2",KeyG:"frag",Digit4:"frag",Digit5:"smoke",KeyT:"smoke",KeyH:"heal",Digit6:"heal",Digit7:"drink",KeyM:"map",Tab:"bag",KeyC:"crouch",ControlLeft:"crouch",KeyX:"holster",Escape:"esc",KeyP:"esc",KeyV:"view",KeyQ:"swap"};function zh(i){gt.q.push(i)}let Ih=0;function Rv(i){Lo=i,addEventListener("keydown",t=>{if(!Gi||((["Tab","Space","ArrowUp","ArrowDown"].includes(t.code)||t.ctrlKey)&&t.preventDefault(),t.repeat))return;hs.add(t.code);const e=Av[t.code];e&&gt.q.push(e),t.code=="Space"&&gt.q.push("jump")}),addEventListener("keyup",t=>{hs.delete(t.code),(t.code=="KeyG"||t.code=="Digit4")&&gt.q.push("frag-"),(t.code=="KeyT"||t.code=="Digit5")&&gt.q.push("smoke-")}),addEventListener("blur",()=>{hs.clear(),gt.fire=gt.aim=!1}),Lo.addEventListener("mousedown",t=>{if(!(!Gi||gt.touch)){if(!gt.locked){tl();return}t.button==0&&(gt.fire=!0),t.button==2&&(gt.aim=!0),t.preventDefault()}}),addEventListener("mouseup",t=>{t.button==0&&(gt.fire=!1),t.button==2&&(gt.aim=!1)}),addEventListener("contextmenu",t=>Gi&&t.preventDefault()),addEventListener("mousemove",t=>{if(!Gi||!gt.locked||performance.now()-Ih<140)return;const e=t.movementX,n=t.movementY;Math.abs(e)>400||Math.abs(n)>400||(gt.lx+=e,gt.ly+=n)}),addEventListener("wheel",t=>{Gi&&gt.locked&&gt.q.push(t.deltaY>0?"next":"prev")},{passive:!0}),document.addEventListener("pointerlockchange",()=>{gt.locked=document.pointerLockElement==Lo,Ih=performance.now(),gt.locked||(gt.fire=gt.aim=!1,Gi&&!gt.touch&&gt.q.push("unlock"))})}function tl(){if(!gt.touch)try{Lo.requestPointerLock()?.catch?.(()=>{})}catch{}}const Nh=(i,t)=>{try{i.setPointerCapture(t)}catch{}};function qs(){document.pointerLockElement&&document.exitPointerLock()}function $u(i){Gi=i,i||(hs.clear(),gt.fire=gt.aim=!1,gt.mx=gt.my=0)}function Cv(){if(!gt.touch){const i=(t,e)=>hs.has(t)||hs.has(e)?1:0;gt.mx=i("KeyD","ArrowRight")-i("KeyA","ArrowLeft"),gt.my=i("KeyW","ArrowUp")-i("KeyS","ArrowDown"),gt.sprint=!!i("ShiftLeft","ShiftRight"),gt.jump=hs.has("Space")}}let Oh=0,sc=0;function Bh(i,t,e){const n=Math.max(4,Math.min(40,e-Oh));Oh=e,sc+=(Math.hypot(i,t)/n-sc)*.35;const s=1.55+1.75*Math.min(1,Math.max(0,(sc-.12)/1.25));gt.lx+=i*s,gt.ly+=t*s}function Lv(i){const t=i.querySelector("#stick"),e=t.firstElementChild;let n=-1,s=-1,r=0,o=0,a=0,l=0;const c=i.querySelector("#look"),h=()=>{gt.touch||(gt.touch=!0,qs(),document.body.classList.add("touch"))};addEventListener("touchstart",()=>h(),{passive:!0,once:!0});const u=()=>t.clientWidth*.5,f=v=>{if(v.pointerType=="mouse"||(h(),!Gi))return;if(v.preventDefault(),v.clientX<innerWidth*.42&&v.clientY>innerHeight*.3&&n<0){n=v.pointerId;const d=t.getBoundingClientRect();r=d.left+d.width/2,o=d.top+d.height/2,Math.hypot(v.clientX-r,v.clientY-o)>d.width&&(r=v.clientX,o=v.clientY),m(v)}else s<0&&(s=v.pointerId,a=v.clientX,l=v.clientY);Nh(c,v.pointerId)},m=v=>{if(v.pointerId==n){let p=(v.clientX-r)/u(),d=(v.clientY-o)/u();const _=Math.hypot(p,d);gt.sprint=_>1.25&&d<-.75,_>1&&(p/=_,d/=_),gt.mx=Math.abs(p)<.12?0:p,gt.my=Math.abs(d)<.12?0:-d,e.style.transform=`translate(${p*u()*.62}px,${d*u()*.62}px)`,t.classList.toggle("run",gt.sprint)}else v.pointerId==s&&(Bh(v.clientX-a,v.clientY-l,v.timeStamp),a=v.clientX,l=v.clientY)},g=v=>{v.pointerId==n&&(n=-1,gt.mx=gt.my=0,gt.sprint=!1,e.style.transform="",t.classList.remove("run")),v.pointerId==s&&(s=-1)};c.addEventListener("pointerdown",f),c.addEventListener("pointermove",m),c.addEventListener("pointerup",g),c.addEventListener("pointercancel",g),i.querySelectorAll("[data-a]").forEach(v=>{const p=v.dataset.a;let d=-1,_=0,x=0;v.addEventListener("pointerdown",y=>{y.pointerType=="mouse"&&!gt.touch||(y.preventDefault(),y.stopPropagation(),h(),d=y.pointerId,Nh(v,d),v.classList.add("dn"),_=y.clientX,x=y.clientY,p=="fire"?gt.fire=!0:p=="aim"?(gt.aim=!gt.aim,v.classList.toggle("on",gt.aim)):p=="jump"?(gt.jump=!0,gt.q.push("jump")):gt.q.push(p))}),v.addEventListener("pointermove",y=>{y.pointerId==d&&(p=="fire"||p=="aim")&&(Bh(y.clientX-_,y.clientY-x,y.timeStamp),_=y.clientX,x=y.clientY)});const M=y=>{y.pointerId==d&&(d=-1,v.classList.remove("dn"),p=="fire"&&(gt.fire=!1),p=="jump"&&(gt.jump=!1),(p=="frag"||p=="smoke")&&gt.q.push(p+"-"))};v.addEventListener("pointerup",M),v.addEventListener("pointercancel",M)})}const Po=()=>{gt.aim=!1,document.querySelector("[data-a=aim]")?.classList.remove("on")},ju=Ot,nn=(i,t,e,n=0,s=0,r=0,o=[1,1,1])=>new ju().compose(new C(i,t,e),new Me().setFromEuler(new bn(n,s,r)),new C(...o)),kh=(i,t,e=.05)=>{const n=new Gc(i.map(r=>new _t(r[0],r[1]))),s=new Jo(n,{depth:t-e*2,bevelEnabled:!0,bevelSize:e,bevelThickness:e,bevelSegments:2,steps:1});return s.translate(0,0,-(t-e*2)/2),s},ni=(i,t,e,n=G.inner,s=[.16,.17,.17])=>{const r=new C(i[0],i[1],i[2]),o=new C(t[0],t[1],t[2]),a=o.clone().sub(r),l=new Ne(e,e,a.length(),8);ae(l,new ju().compose(r.add(o).multiplyScalar(.5),new Me().setFromUnitVectors(new C(0,1,0),a.normalize()),new C(1,1,1)),n,s)},Pv=()=>Yc(()=>{const i=[.235,.25,.165],t=[.15,.155,.16],e=nn(0,0,0,0,Math.PI/2,0);ae(kh([[-1.95,.55],[-1.62,.52],[-1.55,.86],[-1.28,1.02],[-.98,1.02],[-.72,.86],[-.64,.45],[.74,.45],[.82,.86],[1.08,1.02],[1.38,1.02],[1.64,.86],[1.72,.55],[2.02,.56],[2.05,1.02],[1.98,1.14],[.72,1.22],[.6,.92],[-.55,.92],[-.62,1.16],[-1.98,1.16]],1.56),e,G.inner,i),ae(kh([[.7,.5],[2,.52],[2.03,1.05],[.72,1.18]],1.18,.04),e,G.inner,[.215,.23,.15]),we(-.74,.42,-.62,.74,.52,1.9,{m:G.inner,c:t},!1),we(-.8,.52,-2.16,.8,.74,-2.02,{m:G.inner,c:t},!1),we(-.72,.5,1.98,.72,.68,2.1,{m:G.inner,c:t},!1);for(const n of[-1,1])ae(new Ne(.105,.105,.06,16).rotateX(Math.PI/2),nn(n*.56,.88,-2.07),G.inner,[1.25,1.2,1.05]),ae(new $s(.115,.02,6,16),nn(n*.56,.88,-2.09),G.inner,t),we(n*.55-.07,.8,1.98,n*.55+.07,.92,2.03,{m:G.inner,c:[.72,.12,.08]},!1);for(let n=0;n<7;n++)we(-.28+n*.085,.68,-2.085,-.245+n*.085,1,-2.05,{m:G.inner,c:t},!1);ni([-.74,1.18,-.72],[-.7,1.78,-.52],.028),ni([.74,1.18,-.72],[.7,1.78,-.52],.028),ni([-.7,1.78,-.52],[.7,1.78,-.52],.028),ni([-.74,1.2,-.72],[.74,1.2,-.72],.028);for(const n of[-1,1])ni([n*.7,1.78,-.52],[n*.7,1.8,1],.03),ni([n*.7,1.8,1],[n*.74,1.1,1.5],.03),ni([n*.7,1.8,1],[n*.72,.6,.75],.03);ni([-.7,1.8,1],[.7,1.8,1],.03),ni([-.7,1.79,.25],[.7,1.79,.25],.025);for(const n of[-.36,.36])for(const s of[.28,1.28])ae(new Wn(.5,.13,.5),nn(n,.78,s),G.plas,[.42,.4,.32]),ae(new Wn(.5,.58,.12),nn(n,1.08,s+.27,-.16),G.plas,[.42,.4,.32]);ae(new $s(.19,.018,8,24),nn(-.36,1.16,-.3,-.42),G.inner,t),ni([-.36,1.13,-.33],[-.36,.95,-.6],.022),we(-.7,.95,-.74,.7,1.18,-.56,{m:G.inner,c:t},!1),we(-.62,1.16,1.42,.62,1.5,1.92,{m:G.plas,c:[.6,.62,.48]},!1),ae(new Ne(.4,.4,.22,18).rotateX(Math.PI/2),nn(0,1.02,2.18),G.asph,[.42,.42,.42])}),Dv=()=>Yc(()=>{ae(new Ne(.41,.41,.27,20).rotateZ(Math.PI/2),nn(0,0,0),G.asph,[.4,.4,.4]),ae(new Ne(.22,.22,.285,12).rotateZ(Math.PI/2),nn(0,0,0),G.inner,[.42,.44,.33]),ae(new Ne(.07,.07,.31,8).rotateZ(Math.PI/2),nn(0,0,0),G.inner,[.15,.15,.15]);for(let i=0;i<14;i++){const t=i/14*6.283;ae(new Wn(.28,.05,.075),nn(0,Math.sin(t)*.41,Math.cos(t)*.41,-t),G.asph,[.34,.34,.34])}}),Fv=()=>Yc(()=>{const i=[.52,.55,.55],t=[.3,.32,.33],e=new Zo([[0,-13],[.9,-12.6],[1.75,-11.2],[2.2,-9],[2.3,-5],[2.3,5],[2,8],[1.2,12],[.35,15],[0,15.2]].map(r=>new _t(r[0],r[1])),22);e.rotateX(Math.PI/2),ae(e,nn(0,0,0),G.paint,i);const n=(r,o,a,l,c)=>{const h=new Wn(r,l,1,6,1,3),u=h.attributes.position;for(let f=0;f<u.count;f++){const m=Math.abs(u.getX(f))/(r/2),g=u.getZ(f),v=o+(a-o)*m;u.setZ(f,g*v+m*c),u.setY(f,u.getY(f)*(1-Math.abs(g)*1.3)*(1-m*.5)+m*.5)}return h.computeVertexNormals(),h};ae(n(38,5,2.4,.75,1.2),nn(0,1.9,-1.2),G.paint,i),ae(n(14,3.2,1.8,.35,1),nn(0,1.5,12.6),G.paint,i),n(6.4*2,4,2,.35,2.4).rotateZ(Math.PI/2),ae(new Wn(.35,6.4,3.4),nn(0,4.6,12.6,.22),G.paint,i);for(const r of[-11.6,-6,6,11.6])ae(new Bc(.72,3.2,4,12).rotateX(Math.PI/2),nn(r,1.55,-3.3),G.paint,t),ae(new Fr(.35,.8,12).rotateX(-Math.PI/2),nn(r,1.55,-6),G.paint,[.2,.2,.2]);we(-1.5,.5,-12.4,1.5,1.05,-11,{m:G.paint,c:[.08,.11,.14]},!1);for(let r=0;r<9;r++)for(const o of[-1,1])we(o*2.29-.03,.35,-7+r*1.5,o*2.29+.03,.8,-6.6+r*1.5,{m:G.paint,c:[.08,.11,.14]},!1)}),Uv=()=>{const i=new Dr(2.1,28),t=new Mn({transparent:!0,side:2,depthWrite:!1,uniforms:{t:{value:0}},vertexShader:"varying vec2 p;void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 p;uniform float t;void main(){float a=atan(p.y,p.x)*4.+t;float k=.10+.22*pow(.5+.5*sin(a),6.);gl_FragColor=vec4(vec3(.12),k*smoothstep(2.1,2.0,length(p)));}"});return new ce(i,t)};let rc;const zv=()=>{if(rc)return rc;const i=new _n({vertexColors:!0,roughness:.8,side:2});return i.onBeforeCompile=t=>{t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
`+as).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
  // thin cloth: sunlight glows through from the other side
  {vec3 L=normalize((viewMatrix*vec4(.42,.74,-.5253,0.)).xyz);reflectedLight.indirectDiffuse+=diffuseColor.rgb*(skyL(inverseTransformDirection(normal,viewMatrix))*1.1+vec3(1.,.72,.46)*max(-dot(normal,L),0.)*1.5+.12);}`)},rc=i};function Iv(){const i=new an,t=14,e=6,n=[],s=[],r=[],o=(m,g)=>{const v=(m-.5)*1.75,p=4.1,d=Math.abs(Math.sin(m*t/2*Math.PI*1));return[Math.sin(v)*p*1.05,Math.cos(v)*p*.62+d*.14*(1-g*.3)-Math.pow(g-.25,2)*.5,(g-.5)*2.5]};for(let m=0;m<2;m++)for(let g=0;g<=e;g++)for(let v=0;v<=t*3;v++){const p=v/(t*3),d=g/e,_=o(p,d);n.push(_[0],_[1]-(m?.3*Math.sin(Math.min(1,d*1.6+.05)*Math.PI)*.8+.05:0),_[2]);const M=Math.floor(p*t)%4==0?[.62,.33,.14]:[.23,.245,.17],y=m?.6:1;s.push(M[0]*y,M[1]*y,M[2]*y)}const a=t*3+1,l=a*(e+1);for(let m=0;m<e;m++)for(let g=0;g<t*3;g++){const v=m*a+g,p=v+1,d=v+a,_=d+1;r.push(v,d,p,p,d,_,l+v,l+p,l+d,l+p,l+_,l+d)}const c=new Te;c.setAttribute("position",new Zt(n,3)),c.setAttribute("color",new Zt(s,3)),c.setIndex(r),c.computeVertexNormals();const h=new ce(c,zv());h.layers.enable(1),i.add(h);const u=[];for(let m=0;m<=t;m+=1)for(const g of[.08,.5,.9]){const v=o(m/t,g),p=v[0]<0?-1:1;u.push(v[0],v[1]-.12,v[2],p*.16,-3.35,-.05)}const f=new Te;return f.setAttribute("position",new Zt(u,3)),i.add(new gg(f,new uu({color:2828322,transparent:!0,opacity:.75}))),i.children.forEach(m=>m.position.y=5.15),i}const ue=(i=0,t=0,e=0)=>new C(i,t,e),Un=i=>(i=Dt(i,0,1),i*i*(3-2*i)),rs={vk:{value:1},sun:{value:1}};function wo(i,t=!0){const e=i.onBeforeCompile;return i.onBeforeCompile=(n,s)=>{e?.call(i,n,s),n.uniforms.vk=rs.vk,n.uniforms.sunK=rs.sun,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
uniform float vk;`).replace("#include <project_vertex>",`#include <project_vertex>
    {float w=gl_Position.w;gl_Position.xy*=vk;float A=(9.+.015)/(9.-.015),B=2.*9.*.015/(9.-.015);gl_Position.z=-w+((A*w-B)+w)*.02;}`),t&&(n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
uniform float sunK;`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
reflectedLight.directDiffuse*=sunK;reflectedLight.directSpecular*=sunK;reflectedLight.indirectDiffuse*=1.25;`))},i.customProgramCacheKey=()=>"near"+(t?1:0),i}const Nv={rifle:[-.335,-.165],heavy:[-.335,-.165],smg:[-.32,-.19],shot:[-.33,-.27],snip:[-.36,-.17],pist:[-.4,-.36]};class Ov{constructor(t,e){this.G=t,this.big=e,this.g=new an,this.gun=new an,this.cur="",this.hd=new Map,this.wait=new Set,this.ready=!1,this.a=0,this.run=0,this.low=0,this.bx=0,this.by=0,this.ph=0,this.lagX=0,this.lagY=0,this.vX=0,this.vY=0,this.fallY=0,this.fv=0,this.rec=0,this.rv=0,this.roll=0,this.rr=0,this.eq=1,this.t=0,this.sunT=0,this.show=!1,this.ly=0,this.lp=0,this.pump=9,this.vt=0,this.wt=0,this.g.visible=!1,this.itm=wo(li.clone()),this.itm.envMap=li.envMap,this.gun.matrixAutoUpdate=!0,this.g.add(this.gun),this.item=new ce(Kn.med,this.itm),this.item.visible=!1,this.g.add(this.item);const n=wo(new Xs({color:new qt(1,.055,.02),transparent:!0,opacity:.92,depthWrite:!1,toneMapped:!1,fog:!1}),!1),s=this.ret=new an,r=new ce(new Dr(8e-4,14),n),o=new ce(new Vc(.0068,.00735,48),n);s.add(r,o);for(let a=0;a<4;a++){const l=new ce(new fi(6e-4,.0022),n),c=a*Math.PI/2;l.position.set(Math.sin(c)*.008,Math.cos(c)*.008,0),l.rotation.z=-c,s.add(l)}s.traverse(a=>{a.renderOrder=30,a.frustumCulled=!1}),this.gun.add(s)}async load(){const t=me,e=li.envMap,[n,s,r,o]=await Promise.all([Vs("hd/arm.bin"),ze("hd/arm_c.webp",!0,8),ze("hd/arm_n.webp",!1,8),ze("hd/arm_r.webp")]),a=ss(n.a,n.h.q,"",!0),l=a.attributes.position.count,c=a.index.array,h=(v,p)=>{const d=a.attributes[v],_=new d.array.constructor(d.array.length*2);_.set(d.array),_.set(d.array,d.array.length);const x=new oe(_,d.itemSize,d.normalized);for(let M=0;M<l;M++)p(x,M);a.setAttribute(v,x)};h("position",(v,p)=>v.array[(l+p)*3]*=-1),h("normal",(v,p)=>v.array[(l+p)*3]*=-1),h("uv",()=>{}),h("skinWeight",()=>{});const u=t.B.map(v=>{const p=v.n.startsWith("Right")?"Left"+v.n.slice(5):v.n.startsWith("Left")?"Right"+v.n.slice(4):v.n;return t.idx[p]});h("skinIndex",(v,p)=>{for(let d=0;d<4;d++){const _=(l+p)*4+d;v.array[_]=u[v.array[_]]}});const f=new Uint32Array(c.length*2);f.set(c);for(let v=0;v<c.length;v+=3)f[c.length+v]=c[v]+l,f[c.length+v+1]=c[v+2]+l,f[c.length+v+2]=c[v+1]+l;a.setIndex(new oe(f,1));const m=wo(new _n({map:s,normalMap:r,roughnessMap:o,metalnessMap:o,roughness:1,metalness:1,envMap:e,envMapIntensity:1})),g=this.rig=new Ru;g.mesh.geometry=a,g.mesh.material=m,g.mesh.castShadow=g.mesh.receiveShadow=!1,g.far.removeFromParent(),g.bag.removeFromParent(),g.gun.removeFromParent(),g.holder.position.y-=1.655,g.holder.position.z+=.02,this.g.add(g.g),this.ready=!0}model(t){const e=this.hd.get(t);return e?(e.use=this.t,e.mesh):(this.big&&(this.wait.has(t)||(this.wait.add(t),Promise.all([Vs("hd/"+t+".bin"),ze("hd/"+t+"_c.webp",!0,8),ze("hd/"+t+"_n.webp",!1,8),ze("hd/"+t+"_r.webp")]).then(([n,s,r,o])=>{const a=new ce(ss(n.a,n.h.q),wo(new _n({map:s,normalMap:r,roughnessMap:o,metalnessMap:o,roughness:1,metalness:1,envMap:li.envMap,envMapIntensity:1.35})));a.frustumCulled=!1;for(const l of[s,r,o])this.G.r.initTexture(l);if(this.hd.set(t,{mesh:a,use:this.t}),this.wait.delete(t),this.hd.size>3){let l="",c=1e9;if(this.hd.forEach((h,u)=>{u!=t&&u!=this.cur&&h.use<c&&(c=h.use,l=u)}),l){const h=this.hd.get(l),u=h.mesh.material;u.map.dispose(),u.normalMap.dispose(),u.roughnessMap.dispose(),u.dispose(),h.mesh.geometry.dispose(),this.hd.delete(l)}}this.cur==t&&(this.cur="")}).catch(()=>{}))),null)}want(){const t=this.G.me;for(const e of t.slots)e&&this.model(e.g.id)}set(t){if(t==this.cur)return;const e=t?this.model(t):null;for(const n of[...this.gun.children])n!==this.ret&&this.gun.remove(n);t&&this.gun.add(e||(()=>{const n=new ce(Kn[t],this.itm);return n.frustumCulled=!1,n})()),this.cur=t}muzzle(t){this.gun.updateWorldMatrix(!0,!1),this.gun.localToWorld(t);const e=this.G.cam;return e.worldToLocal(t),t.x*=rs.vk.value,t.y*=rs.vk.value,e.localToWorld(t)}shot(){this.rv+=1,this.rr=Math.random()-.5,this.pump=0}update(t,e){const n=this.G,s=n.me;if(this.t+=t,(this.wt-=t)<0&&s.mode=="ground"&&(this.wt=.5,this.want()),this.show=e&&this.ready,this.g.visible=this.show,!this.show){this.lp=n.pitch,this.ly=n.yaw,this.eq=0;return}const r=n.cam;this.rig;const o=s.gun,a=o?.g,l=s.b,c=W=>1-Math.exp(-t*W);if(this.g.position.copy(r.position),this.g.quaternion.copy(r.quaternion),(this.sunT-=t)<0){this.sunT=.09;let W=0;for(const[nt,pt]of[[0,0],[.25,-.2],[-.25,-.2]])fn(r.position.x+nt*Math.cos(n.yaw),r.position.y+pt,r.position.z-nt*Math.sin(n.yaw),.42,.74,-.5253,160,!0)>=159&&W++;this.sg=W/3}rs.sun.value+=((this.sg??1)-rs.sun.value)*c(9);const h=s.aim&&!!a,u=l.on||s.vault?s.smooth:0;this.a+=((h?1:0)-this.a)*c(h?17:14);const f=s.sprint&&u>5.2&&!s.fire&&s.rel<=0&&!h;this.run+=((f?1:0)-this.run)*c(f?8:13);const m=Un(this.a),g=this.run*(1-m),v=s.heal||s.throwT>0||n.ck||s.vault||s.sw?1:0;this.low+=(v-this.low)*c(11),this.eq+=((s.swapT>.17?0:1)-this.eq)*c(15),this.ph=s.s.ph*12.566;const p=Dt(u/4.5,0,1.15)*(1-m*.86),d=this.ph*.5,_=Dt(-(n.yaw-this.ly)/Math.max(t,.004),-7,7),x=Dt((n.pitch-this.lp)/Math.max(t,.004),-6,6);this.ly=n.yaw,this.lp=n.pitch,this.lagX+=(_-this.lagX)*c(10),this.lagY+=(x-this.lagY)*c(10);const M=l.on?0:Dt(-l.vy*.012,-.06,.08)+(s.landT>0,0),y=s.landT>0?-s.landT*.22:0,S=Math.max(1,Math.ceil(t/.008)),w=t/S;for(let W=0;W<S;W++)this.fv+=((M+y-this.fallY)*160-this.fv*17)*w,this.fallY+=this.fv*w,this.rv+=(-this.rec*420-this.rv*30)*w*1,this.rec+=this.rv*w*9;this.roll+=(this.rr-this.roll)*c(20),this.rr*=Math.exp(-t*9),this.pump+=t;const T=a?.id||"";this.set(T);const b=Math.sin(this.t*1.7),E=Math.sin(this.t*.93+1),P=this.gun;P.visible=!!a;const B=s.rel>0?1-s.rel/s.relT:-1,Y=B>=0?Un(B/.14)*(1-Un((B-.84)/.16)):0,U=ue(),D=ue(),F=ue(),I=new bn(0,0,0,"YXZ");if(a){const W=!!a.hold.one,nt=Nv[T];F.set(dt(W?.085:.105,0,m),dt(W?-.13:-.165,-(T=="shot"?.101:a.sight),m),dt(nt[0],nt[1],m)),I.set(dt(.012,T=="shot"?.023:0,m),dt(.035,0,m),dt(-.045,0,m)),g>.001&&(F.lerp(ue(W?.1:.045,W?-.17:-.178,W?-.3:-.27),g),I.x=dt(I.x,W?.75:.16,g),I.y=dt(I.y,W?.15:.88,g),I.z=dt(I.z,W?.1:.34,g),F.x+=Math.sin(d)*.034*g,F.y+=(-Math.abs(Math.cos(d))*.026+.012)*g,F.z+=Math.sin(d)*.012*g,I.z+=Math.sin(d)*.1*g,I.y+=Math.sin(d)*.07*g,I.x+=Math.cos(d*2)*.035*g);const pt=p*(1-g);F.x+=Math.sin(d)*.0085*pt+E*.0012*(1-m*.7),F.y+=(-Math.abs(Math.cos(d))+.6)*.0095*pt+b*.0019*(1-m*.72)+this.fallY*(1-m*.6),I.z+=Math.sin(d)*.012*pt,I.y+=Math.sin(d)*.008*pt;const st=1-m*.8;F.x-=this.lagX*.0036*st,F.y-=this.lagY*.0034*st,I.y-=this.lagX*.011*st,I.x+=-this.lagY*.01*st,I.z-=this.lagX*.01*st;const St=this.rec*(W?1.5:T=="shot"||T=="snip"?2.1:T=="heavy"?1.25:1);if(F.z+=St*dt(.05,.032,m),I.x+=St*dt(.075,W?.12:.02,m),F.y+=St*dt(.004,0,m),I.z+=this.roll*St*.12*(1-m*.6),s.crouch&&m<.5&&(I.z-=.05*(1-m)),Y&&(F.y+=.04*Y,F.x-=.03*Y,F.z-=.02*Y,I.x+=.3*Y,I.z-=.58*Y,I.y+=.14*Y,B>.62&&B<.8)){const Mt=Math.sin((B-.62)/.18*Math.PI);F.y+=.012*Mt,I.x+=.05*Mt}if(T=="snip"&&this.pump<1.1&&this.pump>.18){const Mt=Math.sin(Dt((this.pump-.18)/.8,0,1)*Math.PI);I.z-=.22*Mt*(1-m*.6),I.x+=.05*Mt,F.y-=.012*Mt}const Lt=Math.max(Un(this.low),1-Un(this.eq));if(F.y-=.3*Lt,I.x-=.75*Lt,F.z+=.05*Lt,P.position.copy(F),P.quaternion.setFromEuler(I),this.ret.visible=(T=="rifle"||T=="heavy"||T=="smg")&&m>.2,this.ret.children.forEach((Mt,Pt)=>{Pt&&(Mt.visible=T!="heavy")}),this.ret.visible&&this.ret.position.set(0,a.sight,T=="rifle"?-.055:T=="heavy"?-.045:-.06),P.updateMatrix(),D.copy(a.hold.grip).applyMatrix4(P.matrix),U.copy(a.hold.fore),W||U.add(ue(-.05,-.01,.052)),T=="shot"&&this.pump<.75&&this.pump>.14&&(U.z+=.085*Math.sin(Dt((this.pump-.14)/.5,0,1)*Math.PI)),Y){const Mt=W?ue(-.004,-.15,.03):ue(-.006,-.155,-.12),Pt=ue(-.05,-.46,.06),z=ue(-.03,.075,0),mt=[[0,U.clone()],[.17,Mt],[.26,Mt.clone().add(ue(0,-.03,0))],[.4,Pt],[.5,Pt],[.64,Mt.clone().add(ue(0,-.02,0))],[.7,Mt],[.8,z],[.86,z.clone().add(ue(-.01,0,.055))],[1,U.clone()]];for(let tt=1;tt<mt.length;tt++)if(B<=mt[tt][0]){U.lerpVectors(mt[tt-1][1],mt[tt][1],Un((B-mt[tt-1][0])/(mt[tt][0]-mt[tt-1][0])));break}}U.applyMatrix4(P.matrix)}const H=Math.sin(d),N=a?this.low:1,$=W=>ue(W*(.13+.03*W*H),-.3+(.17+.07*Math.max(0,-W*H))*this.run+p*.02,-.3-.13*this.run*(-W*H));let k=!1;if(s.vault){const W=s.vault.t,nt=Math.sin(Dt(W*1.35,0,1)*Math.PI),pt=st=>ue(st*.17,dt(-.42,-.13,nt),dt(-.25,-.44,nt));U.lerp(pt(-1),this.low),D.lerp(pt(1),this.low),k=!0}else if(s.sw){const W=this.t*3.1,nt=pt=>ue(pt*(.12+.16*(.5+.5*Math.sin(W))),-.16-.06*Math.sin(W),-.42-.14*Math.cos(W));U.lerp(nt(-1),this.low),D.lerp(nt(1),this.low),k=!0}else if(!a||this.low>.02){const W=$;U.lerp(W(-1),N),D.lerp(W(1),N)}const j=s.heal?s.heal.k:n.ck||(s.throwT>.3?s.throwK:"");if(this.item.visible=!!j&&!!Kn[j],this.item.visible&&(this.item.geometry=Kn[j],this.item.scale.setScalar(j=="med"?.36:1)),s.heal){const W=s.heal.t,nt=Math.sin(W*5),pt=ue(.012,-.165+.004*nt,-.36);if(s.heal.k=="drink"){const st=Un(W/.7)*(1-Un((W-2.2)/.5));pt.lerp(ue(.02,-.085,-.17),st),this.item.rotation.set(.9*st,.4,0)}else this.item.rotation.set(.55,.5+(s.heal.k=="band"?W*2:0),0);D.lerp(pt.clone().add(ue(.055,-.035,.03)),this.low),U.lerp(pt.clone().add(ue(-.055+.012*nt,-.02+.01*Math.cos(W*5),.02)),this.low),this.item.position.copy(pt),s.heal.k=="drink"&&(this.item.position.y-=.08)}else if(n.ck||s.throwT>0){const W=s.throwT>0?1-s.throwT/.55:0,nt=ue(.2,-.02,-.2),pt=ue(.13,-.14,-.36),st=ue(.03,-.05,-.62),St=ue(.02,-.34,-.45);let Lt=n.ck?pt.lerp(nt,Un(s.cook*3)):W<.45?nt.lerp(st,Un(W/.45)):st.lerp(St,Un((W-.45)/.55));D.copy(Lt),this.item.position.copy(Lt).add(ue(-.028,-.015,-.085)),this.item.rotation.set(0,0,.3),this.vt=W,n.ck&&U.lerp(ue(-.02,-.17,-.38),1-Un(s.cook*4)),W>.4&&(this.item.visible=!1)}this.arms(D,U,a,k,P,Un(this.low),g);const q=dt(52,39,m)*Math.PI/180;rs.vk.value=Math.tan(r.fov*Math.PI/360)/Math.tan(q/2)}arms(t,e,n,s,r,o,a){const l=this.rig,c=me.B,h=l.bones;l.g.position.set(0,0,0);for(let v=0;v<c.length;v++){const p=c[v];h[v].position.set(p.t[0],p.t[1],p.t[2]),h[v].quaternion.set(p.q[0],p.q[1],p.q[2],p.q[3])}this.g.updateMatrixWorld(!0);const u=this.g.getWorldQuaternion(new Me),f=v=>this.g.localToWorld(v.clone()),m=v=>v.applyQuaternion(u),g=u.clone().multiply(r.quaternion);for(const[v,p,d]of[[1,t,"Right"],[-1,e,"Left"]]){const x=(v>0?ue(.235,-.33,.06):ue(-.2,-.34,-.02)).clone().sub(p),M=x.length();x.multiplyScalar(Math.min(M,.445)/M);const y=p.clone().add(x),S=l.b(d+"Arm");S.position.copy(S.parent.worldToLocal(f(y))),S.updateMatrixWorld(!0);const w=n&&!s?1-o:0,T=u.clone().multiply(s?v>0?Gv:Hv:v>0?Bv:kv).multiply(me.restQ[me.idx[d+"Hand"]]),b=g.clone().multiply(v>0?Cu:n?.hold.one?Pu:Lu).multiply(me.restQ[me.idx[d+"Hand"]]),E=T.slerp(b,w);l.ik(d+"Arm",d+"ForeArm",d+"Hand",f(p),m(v>0?ue(.8,-.62,.1):ue(-.62,-.8,.05)).normalize(),E,1),l.curl(d,s?.25:dt(1.05,v>0?1.15:n?.hold.one?1.1:1,w),v>0&&w>.5?1:0)}l.g.updateMatrixWorld(!0)}}const Bv=gs(ue(-.12,.18,-1).normalize(),ue(.9,.45,0)),kv=gs(ue(-.12,-.18,1).normalize(),ue(-.9,.45,0)),Gv=gs(ue(-.1,.8,-.6).normalize(),ue(0,.6,.8)),Hv=gs(ue(-.1,-.8,.6).normalize(),ue(0,.6,.8)),Gh=i=>{for(;i>Math.PI;)i-=6.28319;for(;i<-Math.PI;)i+=6.28319;return i},In=C,pr=new In,oc=new In;new In;const Eo=[[80,62,330,.7],[62,46,185,1.2],[50,38,98,2.4],[40,32,48,4.5],[30,28,20,7],[22,26,0,10]];class Hh{constructor(){this.x=0,this.z=0,this.r=760,this.nx=0,this.nz=0,this.nr=330,this.i=0,this.t=80,this.next=!0,this.mv=!1,this.sx=0,this.sz=0,this.sr=0,this.dps=.4,this.x=0,this.z=0,this.pick()}pick(){const t=Eo[this.i];if(t){this.nr=t[2];for(let e=0;e<60;e++){const n=Math.max(0,Math.min(this.i?this.r-t[2]:210,this.r-t[2])),s=Math.random()*6.283,r=Math.sqrt(Math.random())*n;if(this.nx=this.x+Math.cos(s)*r,this.nz=this.z+Math.sin(s)*r,xt(this.nx,this.nz)>1.5)break}}}update(t){this.t-=t;const e=Eo[this.i];if(!e)return"";if(this.mv){const n=1-Math.max(0,this.t)/e[1];if(this.x=dt(this.sx,this.nx,n),this.z=dt(this.sz,this.nz,n),this.r=dt(this.sr,this.nr,n),this.t<=0){if(this.mv=!1,this.dps=e[3],this.i++,Eo[this.i])return this.t=Eo[this.i][0],this.pick(),"stop";this.next=!1,this.t=0}}else if(this.t<=0)return this.mv=!0,this.t=e[1],this.sx=this.x,this.sz=this.z,this.sr=this.r,"move";return""}eta(t,e){return this.mv?(this.r-Math.hypot(t-this.x,e-this.z))/3:this.t}}class Vv{constructor(t,e,n,s){this.G=t,this.m=new an,this.wh=[],this.v=0,this.st=0,this.y=0,this.yaw=0,this.x=0,this.z=0,this.hp=100,this.drv=null,this.sid=-1,this.vy=0,this.dead=0,this.p=0,this.r=0;const r=new ce(t.gJeep,t.wm);r.receiveShadow=!0,r.layers.enable(1),this.m.add(r);for(const[o,a]of[[-.76,-1.28],[.76,-1.28],[-.76,1.27],[.76,1.27]]){const l=new ce(t.gWheel,t.wm);l.position.set(o,.42,a),l.castShadow=!0,l.rotation.order="YXZ",this.wh.push(l),this.m.add(l)}this.x=e,this.z=n,this.yaw=s,this.y=xt(e,n),t.scene.add(this.m),this.m.rotation.order="YXZ",this.settle(1),this.block(!0)}block(t){if(this.sid>=0&&(f1(this.sid),this.sid=-1),t){const e=Math.abs(Math.cos(this.yaw)),n=Math.abs(Math.sin(this.yaw)),s=.8*e+1.9*n,r=.8*n+1.9*e;this.sid=He(this.x-s,this.y,this.z-r,this.x+s,this.y+1.15,this.z+r,0,G.paint)}}seat(){return this.m.localToWorld(new In(-.36,-.18,.42))}settle(t){const e=Math.cos(this.yaw),n=Math.sin(this.yaw),s=(h,u)=>Math.max(Vn-.5,ui(this.x+h*e+u*n,this.z-h*n+u*e,this.y+.9,.1)),r=(s(-.7,-1.3)+s(.7,-1.3))/2,o=(s(-.7,1.3)+s(.7,1.3))/2,a=(s(-.7,-1.3)+s(-.7,1.3))/2,l=(s(.7,-1.3)+s(.7,1.3))/2,c=(r+o)/2;return t>=1&&(this.y=c),this.p+=(Math.atan2(r-o,2.6)-this.p)*t,this.r+=(Math.atan2(l-a,1.4)-this.r)*t,c}update(t){const e=this.G,n=this.drv;if(this.dead>0){this.dead-=t,Math.random()<t*9&&e.fx.puff(this.x+(Math.random()-.5),this.y+1,this.z+(Math.random()-.5),{vy:2.2,s:.5,gs:1.3,L:2.6,c:[.07,.065,.06],a:.6,dr:.4});return}const s=n?gt.my:0,r=n?-gt.mx:0,a=xt(this.x,this.z)<-.4?3:gt.sprint&&n?25:19;if(s>0?this.v+=(this.v<0?22:9*(1-this.v/a))*t:s<0?this.v+=(this.v>0?-22:-7*(1+this.v/7))*t:this.v*=Math.exp(-t*(n?.55:2.2)),n&&gt.jump&&(this.v*=Math.exp(-t*3)),!n&&Math.abs(this.v)<.3&&(this.v=0),this.st+=(r*dt(.56,.16,Math.min(1,Math.abs(this.v)/20))-this.st)*(1-Math.exp(-t*7)),this.v||n){this.yaw+=this.v/2.55*Math.tan(this.st)*t*(gt.jump&&n?1.5:1);const c=-Math.sin(this.yaw),h=-Math.cos(this.yaw),u=this.v*t,f=Math.sign(this.v)||1;let m=!1;for(const g of[-.62,0,.62]){const v=this.x-h*g,p=this.z+c*g;for(const d of[.62,1])fn(v,this.y+d+Math.sin(this.p)*0,p,c*f,Math.sin(this.p)*f,h*f,2.15+Math.abs(u))<2.12+Math.abs(u)&&_e.ny<.6&&(m=!0)}if(m){if(Math.abs(this.v)>6){const g=(Math.abs(this.v)-5)*2.2;this.hurt(g*1.4),n&&e.damage(n,g*.8,null,"crash",!1),Sc(13,this.x,this.y,this.z),qo()}this.v*=-.22}else this.x=Dt(this.x+c*u,-590,590),this.z=Dt(this.z+h*u,-590,590);if(Math.abs(this.v)>5){for(const g of e.F)if(g.alive&&g!==n&&g.mode=="ground"){const v=g.b.x-this.x,p=g.b.z-this.z,d=v*c+p*h,_=v*-h+p*c;Math.abs(d)<2.3&&Math.abs(_)<1.15&&Math.abs(g.b.y-this.y)<1.6&&(e.damage(g,Math.abs(this.v)*7,n,"jeep",!1),g.b.vx=c*this.v*1.2,g.b.vz=h*this.v*1.2,g.b.vy=3,g.b.on=!1,this.v*=.86)}}Math.abs(this.v)>7&&Math.random()<t*16&&this.y-xt(this.x,this.z)<.5&&e.fx.puff(this.x-c*1.6+(Math.random()-.5)*1.4,this.y+.25,this.z-h*1.6+(Math.random()-.5)*1.4,{vy:.7,vx:-c*1.4,s:.5,gs:1.9,L:1.3,c:[.42,.36,.29],a:.26})}const l=this.settle(1-Math.exp(-t*9));l<this.y-.02?(this.vy-=17*t,this.y=Math.max(l,this.y+this.vy*t)):(this.vy<-9&&(this.hurt(-this.vy*2),qo()),this.vy=0,this.y+=(l-this.y)*(1-Math.exp(-t*18))),this.m.position.set(this.x,this.y,this.z),this.m.rotation.set(this.p,this.yaw,this.r),this.wh.forEach((c,h)=>{c.rotation.x-=this.v*t/.41,c.rotation.y=h<2?this.st:0}),this.hp<45&&Math.random()<t*5&&e.fx.puff(this.x-Math.sin(this.yaw)*1.4,this.y+1.1,this.z-Math.cos(this.yaw)*1.4,{vy:1.5,s:.3,gs:.9,L:1.5,c:[.2,.2,.2],a:.4}),n&&Si("jeep",.2+Math.abs(this.v)*.008,.8+Math.abs(this.v)/14+(s?.25:0))}hurt(t){if(!(this.dead>0||this.hp<=0)&&(this.hp-=t,this.hp<=0)){this.hp=0;const e=this.drv;e&&this.G.leave(e),this.dead=26,this.v=0,this.G.explode(this.x,this.y+.7,this.z,null,110,6),this.m.children[0].material=this.G.wmBurn,this.wh.forEach(n=>n.material=this.G.wmBurn),this.block(!0)}}}const Cc=new In(0,1,0).cross(Cn).normalize(),Vh=new In().crossVectors(Cn,Cc).normalize();class Wv{constructor(t,e,n){this.SR=80,this.scene=new wr,this.small=[],this.props=[],this.F=[],this.zone=new Hh,this.t=0,this.state="idle",this.bul=[],this.items=[],this.bk=new Map,this.inst={},this.heard=[],this.gren=[],this.clouds=[],this.cars=[],this.chutes=new Map,this.cp=[],this.yaw=0,this.pitch=0,this.sh=0,this.fov=66,this.scoped=!1,this.zoomT=0,this.dist=2.7,this.side=1,this.shY=0,this.shP=0,this.ease=1.5,this.route={ax:0,az:0,bx:0,bz:0,t:0,T:0},this.q="mid",this.auto=!0,this.scale=1,this.slow=0,this.cnt=0,this.frus=new $o,this.sens=1,this.spect=null,this.near=null,this.nearCar=null,this.ax=0,this.ay=0,this.az=0,this.kb=0,this.itT=0,this.total=40,this.W=0,this.Hh=0,this.camP=new In,this.lastPlace=0,this.outT=0,this.test=!1,this.t0=0,this.hr=0,this.fpp=!1,this.ads=!1,this.fpv=0,this.ghost=new Xs({colorWrite:!1,depthWrite:!1}),this.own=[],this.adT=0,this.wasAim=!1,this.ms=0,this.warmed=!1,this.footF=(r,o,a)=>ui(r,o,a,.04),this.lodD=48,this.shR=48,this.shed=[],this.lkx=0,this.lky=0,this.held=!1,this.onView=null,this.ck="",this.pm="",this.po=new In,this.lp=new In,this.cs=0,this.cd=3,this.cv=0,this.cw=0,this.sds=.6,this.onE=null,this.gy=xt,this.dbgB=lt,this.lite=!1,this.scx=1e9,this.scz=1e9,this.stale=!0,this.redo=!0,this.keep=null,this.dm=new cu({depthPacking:3201}),this.dc=new Ks,this.tiny=new Qn(4,4),this.tc=(()=>{const r=new Tn(1,1,.01,.02);return r.position.set(0,3e3,0),r.rotation.x=1.5,r.updateMatrixWorld(),r})(),this.bad=0,this.quick=0,this.calm=0,this.top=1,this.up=!1,this.q=e,this.auto=n;const s=this.r=new lu({canvas:t,antialias:!1,depth:!1,stencil:!1,powerPreference:"high-performance"});s.toneMapping=4,s.toneMappingExposure=.98,this.post=new Qg(s),s.shadowMap.enabled=!0,s.shadowMap.type=e=="high"?2:1,M1(e!="low"),y1(e=="high"?16:e=="mid"?8:4),this.lodD=e=="high"?48:e=="mid"?30:20,this.shR=e=="high"?56:36,s.shadowMap.autoUpdate=!1,this.cam=new Tn(66,1,.12,2600),t.addEventListener("webglcontextlost",r=>{r.preventDefault(),this.hud?.lost()})}async load(t){const e=this.q;let n=0;os.total=37,os.done=0,os.cb=x=>{n=x*.62,t(n,"Getting the gear ready")};const s=()=>new Promise(x=>setTimeout(x,16));await Promise.all([r1(),u1(),G1(),b1(e=="low"&&matchMedia("(pointer:coarse)").matches?512:1024,e=="high"?1024:512)]),t(.66,"Raising the island"),await s();for(const x of[ea,na])this.r.initTexture(x),await s();const r=this.scene;r.fog=new zc(10066329,.0019),B1(),t(.76,"Building the ruined city"),await s(),this.gJeep=Pv(),this.gWheel=Dv();const o=Fv();this.wm=$a(),this.wmBurn=$a(0,!0);const a=e=="low"?55:e=="mid"?80:115;this.SR=a;const l=S1(this.wm,$a(a));l.big.forEach(x=>r.add(x)),l.small.forEach(x=>r.add(x)),this.small=l.small,t(.84,"Growing the forest"),await s(),r.add(W1(e=="low"?1024:2048)),r.add(Ch()),r.add(H1()),r.add(Y1()),this.flora=Z1({trees:e=="low"?46:e=="mid"?64:92,grass:e=="low"?4600:e=="mid"?9500:16e3,hi:e=="low"?0:e=="mid"?1:2}),this.flora.init(this.r),r.add(this.flora.g);const c=J1();r.add(Q1(c)),this.fx=new Tv(c),r.add(this.fx.g),t(.9,"Waking the enemy"),await s(),g1(),t(.95,"Dawn is breaking"),await s();const h=new hc(this.r),u=new wr;u.add(Ch(!0));const f=h.fromScene(u,0,.1,1e3).texture;r.environment=null;{const x=me,M=new Set;for(const y of[...x.looks,x.hero])for(const S of[y.hi,y.lo,y.bag])M.add(S);M.add(li),M.add(x.mp),r.traverse(y=>{y.material&&y.material.name=="sea"&&M.add(y.material)}),M.forEach(y=>{y.envMap=f,y.envMapIntensity=1})}this.env=f,r.add(new Mu(13621994,8221795,1));const m=this.sun=new bu(16772296,3.7);m.castShadow=!0;const g=e=="low"?1536:2048;m.shadow.mapSize.set(g,g),m.shadow.bias=-4e-4,m.shadow.normalBias=.06;const v=m.shadow.camera,p=e=="low"?40:e=="mid"?50:62;v.left=v.bottom=-p,v.right=v.top=p,v.near=1,v.far=420,r.add(m,m.target),this.plane=new an;const d=new ce(o,this.wm);this.plane.add(d);for(const x of[-11.6,-6,6,11.6]){const M=Uv();M.position.set(x,1.55,-5.75),this.props.push(M),this.plane.add(M)}r.add(this.plane),this.plane.visible=!1;const _=new Ne(1,1,1,96,1,!0);this.wall=new ce(_,new Mn({transparent:!0,side:2,depthWrite:!1,uniforms:{t:js,r:{value:1}},vertexShader:"varying vec3 w;varying float h;void main(){h=position.y+.5;vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:"varying vec3 w;varying float h;uniform float t;float n(vec2 p){return fract(sin(dot(floor(p),vec2(12.9,78.2)))*43758.5);}void main(){float d=distance(w,cameraPosition);float a=atan(w.z,w.x);float g=.5+.5*sin(w.y*.32-t*1.1+sin(w.x*.05+w.z*.06)*3.);float k=.13+.13*g*g;k+=.30*exp(-max(w.y-1.,0.)*.055)*.55;k*=smoothstep(1.,.35,h)*smoothstep(1.5,9.,d);k+=.10*exp(-d*.045);gl_FragColor=vec4(mix(vec3(.20,.42,.62),vec3(.45,.72,.88),g),k);}"})),this.wall.frustumCulled=!1,this.wall.renderOrder=15,r.add(this.wall);for(const x in Kn){const M=new cs(Kn[x],li,x in Rn?40:70);M.count=0,M.frustumCulled=!1,M.castShadow=!1,M.receiveShadow=!0,(x=="vest"||x=="helm")&&M.setColorAt(0,new qt(1,1,1)),this.inst[x]=M,r.add(M)}{const x=me,M=new cs(x.pack,x.mp,30);M.count=0,M.frustumCulled=!1,M.castShadow=!1,this.inst.bag=M,r.add(M)}this.view=new Ov(this,e!="low"),r.add(this.view.g),await this.view.load(),this.resize(),r.traverse(x=>{x.isMesh&&x.isInstancedMesh}),this.cam.position.set(60,30,60),this.r.compile(r,this.cam),t(1,"Ready"),await s()}resize(){const t=this.W=innerWidth,e=this.Hh=innerHeight,n=this.q,s=n=="low"?1e6:n=="mid"?175e4:4e6,r=n=="low"?19e5:n=="mid"?26e5:42e5,o=Math.min(devicePixelRatio||1,2),a=Math.min(o,Math.sqrt(r/(t*e)));this.r.getPixelRatio()!=a&&this.r.setPixelRatio(a),this.r.setSize(t,e,!1);const l=Math.min(1,Math.sqrt(s/(t*e))/a)*(this.auto?this.scale:1);this.post.size(t*a*l,e*a*l,l),this.cam.aspect=t/e,this.cam.updateProjectionMatrix()}start(t,e="You",n=40){this.clear(),this.ease=t,this.total=n,this.zone=new Hh,this.t=0,this.state="plane",this.kb=0;const s=Math.random()*6.283,r=(Math.random()-.5)*300,o=Math.cos(s),a=Math.sin(s);this.route={ax:-o*760-a*r,az:-a*760+o*r,bx:o*760-a*r,bz:a*760+o*r,t:0,T:36};const l=this.me=new Dh(this,-1);l.bot=!1,l.name=e,this.F.push(l);const c=[...gv].sort(()=>Math.random()-.5),h=Ye.filter(u=>u.n!="Mast Hill"&&u.n!="Lighthouse");for(let u=1;u<n;u++){const f=new Dh(this,1+(Math.random()*7|0));f.name=c[(u-1)%c.length];const m=Math.random(),g=m<.42?Ye[0]:m<.9?h[1+(Math.random()*(h.length-1)|0)]:null;let v=0,p=0,d=null;for(let S=0;S<30&&(d=Ws[Math.random()*Ws.length|0],!(!!d.g&&!(g&&Math.hypot(d.x-g.x,d.z-g.z)>g.r)));S++);v=d.x+(Math.random()-.5)*14,p=d.z+(Math.random()-.5)*14;const _=this.route,x=_.bx-_.ax,M=_.bz-_.az,y=Dt(((v-_.ax)*x+(p-_.az)*M)/(x*x+M*M),.12,.88);xv(f,Dt(Math.random()*.75+Math.random()*.25,.05,1),_.T*(y-.05+Math.random()*.03),{x:v,z:p}),this.F.push(f)}this.loot();for(const u of Bu)this.cars.push(new Vv(this,u.x,u.z,u.a));this.plane.visible=!0,this.yaw=Math.atan2(-o,-a),this.pitch=-.22,this.hud?.begin()}clear(){for(const t of this.F)this.scene.remove(t.s.g);for(const t of this.cars)t.block(!1),this.scene.remove(t.m);this.F=[],this.cars=[],this.bul=[],this.items=[],this.bk.clear(),this.gren.forEach(t=>this.scene.remove(t.m)),this.gren=[],this.clouds=[],this.heard=[],this.chutes.clear(),this.shed.forEach(t=>this.scene.remove(t.c)),this.shed=[],this.spect=null,this.near=null,this.nearCar=null,this.fx.P.length=0,this.fx.dc.count=0,this.fx.di=0;for(const t in this.inst)this.inst[t].count=0;Tc()}loot(){for(const t of Ws){const e=Math.random(),n=(r,o=zn[r]?.n||1,a=1,l=0,c=0)=>this.drop(r,t.x+l,t.y,t.z+c,o,a),s=t.q;if(!(e<.1))if(e<.44+s*.04){const r=Math.random(),o=s>=2?r<.26?"rifle":r<.48?"heavy":r<.63?"snip":r<.82?"smg":"shot":r<.17?"rifle":r<.32?"heavy":r<.36?"snip":r<.62?"smg":r<.82?"shot":"pist";n(o);const a=Rn[o].ammo;n(a,zn[a].n,1,.42,.2),Math.random()<.65&&n(a,zn[a].n,1,.1,-.45)}else if(e<.56)n("am"+(1+(Math.random()*4|0)));else if(e<.72)n(Math.random()<.62?"band":Math.random()<.55?"drink":"med");else if(e<.86){const r=Math.random(),o=r<.55-s*.12?1:r<.92-s*.06?2:3;n(Math.random()<.5?"vest":"helm",1,o)}else e<.93?n(Math.random()<.6?"frag":"smoke"):e<.97?n("bag"):n("scope")}}drop(t,e,n,s,r=1,o=1,a,l){const c=ui(e,s,n+.7,.05),h={k:t,x:e,y:c,z:s,a:Math.random()*6.28,n:r,l:o,gone:!1,gr:c-xt(e,s)<1.2,mag:a,scope:l};this.items.push(h);const u=this.cell(e,s);return(this.bk.get(u)||this.bk.set(u,[]).get(u)).push(h),this.itT=0,h}cell(t,e){return Math.floor((e+700)/20)*100+Math.floor((t+700)/20)}nearEach(t,e,n,s){const r=Math.floor((t-n+700)/20),o=Math.floor((t+n+700)/20),a=Math.floor((e-n+700)/20),l=Math.floor((e+n+700)/20);for(let c=a;c<=l;c++)for(let h=r;h<=o;h++){const u=this.bk.get(c*100+h);if(u)for(const f of u)!f.gone&&(f.x-t)**2+(f.z-e)**2<n*n&&s(f)}}take(t,e,n=!1){if(e.gone)return!1;const s=e.k,r=!t.bot,o=()=>{e.gone=!0;const a=this.bk.get(this.cell(e.x,e.z));if(a){const l=a.indexOf(e);l>=0&&a.splice(l,1)}this.itT=0,r&&(wc(),this.hud?.got(e))};if(Rn[s]){const a=Rn[s];let l=s=="pist"?2:t.slots[0]?t.slots[1]?-1:1:0;if(s=="pist"&&t.slots[2]&&n)return!1;if(l<0||l==2&&t.slots[2]){if(n&&!t.bot)return!1;if(t.bot){if(l=t.slots[0].g.tier<=t.slots[1].g.tier?0:1,a.tier<=t.slots[l].g.tier)return!1}else l<0&&(l=t.cur==0||t.cur==1?t.cur:0);const h=t.slots[l];this.drop(h.g.id,t.b.x+(Math.random()-.5),t.b.y+.3,t.b.z+(Math.random()-.5),1,1,h.mag,h.scope)}return t.slots[l]={g:a,mag:e.mag??a.mag,scope:e.scope},o(),(t.cur<0||t.cur==2||t.cur==l)&&(t.cur=-1,t.equip(l)),!0}if(s in t.ammo||s in t.it){const a=Math.min(e.n,Math.floor(t.room(s)));return a<=0||n&&r&&s in t.ammo&&t.slots.some(l=>l)&&!t.slots.some(l=>l&&l.g.ammo==s)&&t.ammo[s]>=60?!1:(s in t.ammo?t.ammo[s]+=a:t.it[s]+=a,a<e.n?(e.n-=a,r&&wc(),!0):(o(),!0))}if(s=="vest"||s=="helm"){const a=t[s];return a&&(a.l>e.l||a.l==e.l&&a.h>=(e.mag??100)*.99)?!1:(a&&a.h>8&&this.drop(s,t.b.x+.6,t.b.y+.3,t.b.z,1,a.l,a.h),t[s]={l:e.l,h:e.mag??[0,90,130,180][e.l]},o(),!0)}if(s=="bag")return t.bag?!1:(t.bag=!0,o(),!0);if(s=="scope"){const a=[t.gun,t.slots[0],t.slots[1]].find(l=>l&&l.g.id!="snip"&&l.g.id!="shot"&&l.g.id!="pist"&&!l.scope);return a?(a.scope=!0,o(),!0):!1}return!1}hideOwn(t){const e=this.me.s;if(t)for(const n of[e.mesh,e.bag,e.back,e.gun.children[0]])n&&n.material!==this.ghost&&(this.own.push([n,n.material]),n.material=this.ghost);else if(this.own.length){for(const[n,s]of this.own)n.material=s;this.own.length=0}}bench(){if(!this.auto||window.RWstop)return;const t=this.r,e=t.getContext(),n=new Uint8Array(4),s=this.cam,r=s.position.clone(),o=s.rotation.clone(),a=xt(44,60);s.position.set(44.6,a+1.9,63),s.rotation.set(-.08,0,0,"YXZ"),s.updateMatrixWorld(),this.stale=!1,this.scx=1e9;const l=()=>{const u=performance.now();return this.draw(),t.setRenderTarget(null),e.readPixels(0,0,1,1,e.RGBA,e.UNSIGNED_BYTE,n),performance.now()-u};l(),l();const c=[l(),l(),l(),l(),l()].sort((u,f)=>u-f)[1],h=13;if(c>h){const u=(h-.35*c)/(.65*c);u<.62&&this.light(),this.scale=Dt(Math.sqrt(Math.max(.01,u*(u<.62?1.25:1))),.7,1),this.resize()}this.ms=c,this.scx=1e9,this.redo=!0,s.position.copy(r),s.rotation.copy(o)}warm(){if(this.warmed)return;this.warmed=!0;const t=this.scene,e=this.cam,n=this.newChute(),s=new ce(this.gJeep,this.wmBurn),r=xt(60,60);n.position.set(60,r+6,40),s.position.set(63,r+1,42),t.add(n,s);const o=e.position.clone(),a=e.rotation.clone(),l=[],c=u=>{l.push([u,u.visible,u.frustumCulled]),u.visible=!0,u.frustumCulled=!1};this.F.slice(0,3).forEach((u,f)=>{u.s.g.position.set(58+f*1.5,r,46),u.s.g.traverse(c)}),n.traverse(c),s.traverse(c),this.plane.traverse(c),c(this.wall);for(const u in this.inst)c(this.inst[u]);const h=Object.values(this.inst).map(u=>[u,u.count]);h.forEach(([u])=>u.count=1),e.position.set(60,r+4,58),e.rotation.set(0,0,0),e.updateMatrixWorld(),this.sun.target.position.set(60,r,44),this.sun.position.copy(this.sun.target.position).addScaledVector(Cn,190),this.fx.dust(60,r+2,46,0,1,0,[.4,.4,.4],2),this.r.shadowMap.needsUpdate=!0,this.r.setRenderTarget(this.post.rt),this.r.render(t,e),this.r.setRenderTarget(null),h.forEach(([u,f])=>u.count=f),l.forEach(([u,f,m])=>{u.visible=f,u.frustumCulled=m}),t.remove(n,s),this.cp.push(n),this.bench(),e.position.copy(o),e.rotation.copy(a)}newChute(){return this.cp.pop()||Iv()}shedChute(t){const e=this.chutes.get(t);e&&(this.chutes.delete(t),this.scene.attach(e),this.shed.push({c:e,t:0,vx:-Math.sin(t.dy)*9+t.b.vx*.3,vz:-Math.cos(t.dy)*9+t.b.vz*.3,y:t.b.y}))}canopies(t){for(let e=this.shed.length-1;e>=0;e--){const n=this.shed[e],s=n.c;n.t+=t;const r=n.t;n.vx*=Math.exp(-t*.7),n.vz*=Math.exp(-t*.7),s.position.x+=n.vx*t,s.position.z+=n.vz*t;const o=xt(s.position.x,s.position.z),a=Math.max(.06,1-r*.4);s.scale.y=a,s.scale.x=.78+a*.22+Math.sin(r*9)*.03*a,s.scale.z=1+(1-a)*.35,s.children[1].visible=r<.7;const l=o-5.15*a-1.05*a;s.position.y+=(l+.25-s.position.y)*(1-Math.exp(-t*(.5+r*1.5))),s.rotation.x+=((r<1?-.5:-.12)-s.rotation.x)*(1-Math.exp(-t*2)),r>9&&(s.position.y-=t*.4*(r-9)),r>12&&(this.scene.remove(s),s.children[1].visible=!0,this.cp.push(s),this.shed.splice(e,1))}}surfAt(t,e,n){const s=xt(t,n);if(e>s+.12)return fn(t,e+.4,n,0,-1,0,1),_e.id>=0?vc[_e.id]:0;if(s<.1)return G.sand;const r=ds.image,o=r.width,a=(((n+wt)/1200*o|0)*o+((t+wt)/1200*o|0))*4,l=r.data;return l[a]>110?G.asph:l[a+2]>110?G.conc:l[a+3]>150?G.rubble:l[a+1]>120?G.soil:G.grass}smoked(t,e,n,s,r,o){for(const a of this.clouds){if(a.t<1)continue;const l=s-t,c=r-e,h=o-n,u=l*l+c*c+h*h,f=Dt(((a.x-t)*l+(a.y-e)*c+(a.z-n)*h)/u,0,1);if((t+l*f-a.x)**2+(e+c*f-a.y)**2+(n+h*f-a.z)**2<(a.r*.8)**2)return!0}return!1}shoot(t){const e=t.gun,n=e.g,s=t.b;e.mag--,t.cool=n.rof,t.noise=1,t.fireAt=this.t,this.heard.push({x:s.x,z:s.z,t:this.t,f:t}),this.heard.length>14&&this.heard.shift();const r=t.eye(new In);let o,a,l;const c=Math.hypot(s.vx,s.vz);let h=(t.aim?n.spread:n.hip)*(1+c*.16+(s.on?0:1.8))*(t.crouch?.75:1)+t.bloom*(t.aim?.5:1);const u=Math.cos(t.yaw),f=-Math.sin(t.yaw);if(t.bot){const p=Math.cos(t.pitch);o=-Math.sin(t.yaw)*p,a=Math.sin(t.pitch),l=-Math.cos(t.yaw)*p,h*=.55}else{this.scoped||(r.x+=u*.16,r.z+=f*.16,r.y-=.08);const p=this.ax-r.x,d=this.ay-r.y,_=this.az-r.z,x=Math.hypot(p,d,_)||1;o=p/x,a=d/x,l=_/x;const M=n.vel;a+=Math.min(.03,4.9*x/(M*M))*0}const m=n.pellets||1;for(let p=0;p<m;p++){const d=Math.random()*6.283,_=Math.sqrt(Math.random())*h,x=Math.cos(d)*_,M=Math.sin(d)*_,y=o+u*x-o*a*M,S=a+M,w=l+f*x-l*a*M,T=Math.hypot(y,S,w);this.bul.push({x:r.x,y:r.y,z:r.z,vx:y/T*n.vel,vy:S/T*n.vel,vz:w/T*n.vel,d:n.dmg,f:t,g:n,l:0,dist:0,cr:!1})}const g=pr.copy(n.muz),v=t.vis&&t.dist<260;if(v&&t.s.gun.visible?(t.s.gun.updateWorldMatrix(!0,!1),t.s.gun.localToWorld(g)):g.copy(r),!t.bot&&this.view?.show&&this.view.muzzle(g.copy(n.muz)),v){(!this.scoped||t.bot)&&this.fx.muzzle(g,t.dist<45,(n.id=="shot"||n.id=="snip"?1.5:1)*(!t.bot&&this.view?.show?t.aim?.3:.5:1));const p=this.bul[this.bul.length-1];if(m==1&&(t.bot||e.mag%2==0||n.id=="snip")){const d=Math.hypot(p.vx,p.vy,p.vz),_=fn(r.x,r.y,r.z,p.vx/d,p.vy/d,p.vz/d,220);this.fx.tracer(g.x,g.y,g.z,r.x+p.vx/d*_,r.y+p.vy/d*_,r.z+p.vz/d*_)}}if(sv(n.snd,s.x,s.y+1.4,s.z,!t.bot),t.rec=1,t.bot||this.view?.shot(),t.bloom=Math.min(.05,t.bloom+(n.auto?.0032:.006)),!t.bot){const p=(t.crouch?.78:1)*(t.aim?1:1.15)*(e.scope||n.id=="snip"?.8:1);this.shP+=n.ry*p,this.shY+=(Math.random()-.5)*2*n.rx*p,n.bolt&&(setTimeout(()=>en(560,.13),280),setTimeout(()=>en(820,.12),520))}e.mag<=0&&t.ammo[n.ammo]>0&&setTimeout(()=>{t.alive&&t.gun===e&&t.startReload()},n.rof*1e3+90)}bullets(t){for(let e=this.bul.length-1;e>=0;e--){const n=this.bul[e],s=Math.hypot(n.vx,n.vy,n.vz),r=s*t,o=n.vx/s,a=n.vy/s,l=n.vz/s;let c=fn(n.x,n.y,n.z,o,a,l,r);const h=_e.id,u=_e.nx,f=_e.ny,m=_e.nz;let g=null,v=!1,p=null;for(const M of this.F){if(!M.alive||M===n.f||M.mode=="plane")continue;const y=M.b,S=y.x-n.x,w=y.y-n.y,T=y.z-n.z,b=S*o+(w+1)*a+T*l;if(b<-1.5||b>c+1.5||S*S+(w+1)**2+T*T-b*b>2.4)continue;const E=M.s.c,P=y.y+1.66-E*.45,B=M.car?-.35:0,Y=y.x-Math.sin(M.yaw)*.05,U=y.z-Math.cos(M.yaw)*.05,D=(Y-n.x)*o+(P+B-n.y)*a+(U-n.z)*l,F=(n.x+o*D-Y)**2+(n.y+a*D-P-B)**2+(n.z+l*D-U)**2;if(D>0&&D<c&&F<.0225){c=D,g=M,v=!0;continue}const I=1-a*a;let H=I>1e-4?(S*o+T*l)/I:0;H=Dt(H,0,c);const N=n.y+a*H,$=Dt(N,y.y+.12,y.y+1.45-E*.42+B),k=Dt(S*o+($-n.y)*a+T*l,0,c);(n.x+o*k-y.x)**2+(n.y+a*k-$)**2+(n.z+l*k-y.z)**2<.0784&&k<c&&(c=k,g=M,v=!1)}for(const M of this.cars){if(M.dead>0||M.sid==h&&h>=0||!M.drv||M.drv===n.f)continue;const y=M.x-n.x,S=M.y+.8-n.y,w=M.z-n.z,T=y*o+S*a+w*l;T>0&&T<c&&y*y+S*S+w*w-T*T<.9&&(c=T,g=null,p=M)}n.dist+=c;const d=n.x+o*c,_=n.y+a*c,x=n.z+l*c;if(n.f.bot&&!n.cr&&this.me.alive&&n.f!==this.me){const M=this.me.b,y=M.x-n.x,S=M.y+1.5-n.y,w=M.z-n.z,T=Dt(y*o+S*a+w*l,0,c);Math.hypot(n.x+o*T-M.x,n.y+a*T-M.y-1.5,n.z+l*T-M.z)<2.6&&n.dist>8&&(n.cr=!0,rv(n.x+o*T,n.y+a*T,n.z+l*T))}if(g){const M=Dt(1.12-n.dist/n.g.range*.55,.42,1);let y=n.d*M*(n.f.bot&&!g.bot?.52+.2/this.ease:1);n.f.bot&&g.bot&&(y*=.75),this.fx.dust(d,_,x,-o,-a,-l,[.13,.085,.07],3,.38),this.damage(g,y,n.f,n.g.name,v),this.bul.splice(e,1);continue}if(c<r-1e-4){if(h>=0||h==-2){const M=h>=0?vc[h]:this.surfAt(d,_,x),y=p||this.cars.find(w=>w.sid==h&&h>=0&&w.dead<=0);y&&y.hurt(n.d*.42);const S=Math.hypot(d-this.camP.x,_-this.camP.y,x-this.camP.z);if(S<170){const w={0:[.46,.43,.39],1:[.58,.55,.5],2:[.42,.27,.2],3:[.2,.2,.2],5:[.33,.24,.16],9:[.24,.2,.13],10:[.34,.27,.2],12:[.55,.47,.35],7:[.55,.52,.46]};(M==4||M==13)&&this.fx.spark(d,_,x,u,f,m,4),this.fx.dust(d,_,x,u,f,m,w[M]||[.4,.37,.33],n.g.pellets?2:5,1),S<60&&!y&&this.fx.mark(d,_,x,u,f,m,.09+Math.random()*.06),S<40&&(!n.g.pellets||Math.random()<.3)&&Sc(M,d,_,x)}}else p&&p.hurt(n.d*.42);this.bul.splice(e,1);continue}if(_<Vn&&n.y>=Vn&&xt(d,x)<0){this.fx.dust(d,Vn,x,0,1,0,[.6,.66,.7],6,1.4),this.bul.splice(e,1);continue}n.x=d,n.y=_,n.z=x,n.vy-=9.8*t,n.l+=t,n.l>1.9&&this.bul.splice(e,1)}}damage(t,e,n,s,r){if(!(!t.alive||t.mode=="plane"||this.state=="over")){if(r){if(e*=2.1,t.helm){const o=[0,.3,.42,.55][t.helm.l];t.helm.h-=e*.6,e*=1-o,t.helm.h<=0&&(t.helm=null)}}else if(n&&t.vest&&s!="jeep"){const o=[0,.28,.38,.5][t.vest.l];t.vest.h-=e*.55,e*=1-o,t.vest.h<=0&&(t.vest=null)}!t.bot&&t.heal&&n&&(t.heal=null),t.hp-=e,t.s.hurt=Math.min(1,t.s.hurt+.35+e*.012),t.s.hurtX=Math.random()<.5?-1:1,n&&n!==t&&(t.by=n,t.lastHit=2.2,n.dmg+=Math.min(e,Math.max(0,t.hp+e))),n&&!n.bot&&t!==n&&(ov(r),this.hud?.mark(r,t.hp<=0)),t.bot||(s!="zone"&&cv(),this.hud?.hurt(e,n?Math.atan2(n.b.x-t.b.x,-(n.b.z-t.b.z)):null,s),this.sh=Math.min(.6,this.sh+e*.012)),t.hp<=0&&this.die(t,n,s,r)}}die(t,e,n,s){t.hp=0,t.alive=!1;const r=this.F.filter(c=>c.alive).length;t.place=r+1,t.car&&this.leave(t),t.mode="dead",t.deadT=0,this.shedChute(t);{const c=e?t.b.x-e.b.x:0,h=e?t.b.z-e.b.z:0,u=Math.hypot(c,h)||1,f=n=="Grenade"||n=="Explosion"||n=="jeep"?6.5:s?2.2:2.8;t.s.floor=null,t.s.drop(t.b.vx,Math.min(2,t.b.vy),t.b.vz,e?c/u*f:0,e?f*.28:0,e?h/u*f:0,s,this.footF)}t.heal=null,t.rel=0,e&&e!==t&&(e.kills++,e.bot||av()),this.hud?.feed(e&&e!==t?e:null,t,n,s);const o=t.b;let a=0;const l=(c,h=1,u=1,f,m)=>{const g=a++*1.25,v=.5+a*.07;this.drop(c,o.x+Math.cos(g)*v,o.y+.4,o.z+Math.sin(g)*v,h,u,f,m)};t.slots.forEach(c=>c&&l(c.g.id,1,1,c.mag,c.scope));for(const c in t.ammo){const h=t.bot?Math.min(t.ammo[c],60):t.ammo[c];h>4&&l(c,h)}for(const c in t.it)t.it[c]&&l(c,t.it[c]);t.vest&&t.vest.h>15&&l("vest",1,t.vest.l,t.vest.h),t.helm&&t.helm.h>15&&l("helm",1,t.helm.l,t.helm.h),t.bag&&Math.random()<.5&&l("bag"),t.slots=[null,null,null],t.cur=-1,t.show(),t===this.me?(this.state="dead",this.spect=e&&e.alive&&e!==t?e:this.F.filter(c=>c.alive).sort((c,h)=>Math.hypot(c.b.x-o.x,c.b.z-o.z)-Math.hypot(h.b.x-o.x,h.b.z-o.z))[0]||null,this.outT=0,Po(),this.hud?.dead(t.place,e,n)):r==1&&this.me.alive&&(this.state="over",this.me.place=1,this.outT=0,Po(),Tc(),Xu(!0),this.hud?.win())}throwIt(t,e,n,s){!t.it[e]||t.throwT>0||t.mode!="ground"||(t.it[e]--,t.throwT=.55,t.rel=0,setTimeout(()=>{if(!t.alive)return;const r=t.eye(new In);let o,a,l;if(n!=null){const u=n-r.x,f=s-r.z,m=Math.hypot(u,f),g=.55+m*.035;o=u/g,l=f/g,a=9*g-1.3/g}else{const u=Dt(t.pitch+.24,-1.2,1.35),f=Math.cos(u),m=19;o=-Math.sin(t.yaw)*f*m+t.b.vx*.6,a=Math.sin(u)*m,l=-Math.cos(t.yaw)*f*m+t.b.vz*.6}const c=new ce(Kn[e],li);c.castShadow=!0,this.scene.add(c);const h=Math.max(.4,fn(r.x,r.y,r.z,o/20,0,l/20,.5));this.gren.push({k:e,m:c,x:r.x+Math.cos(t.yaw)*.25*Math.min(1,h*2),y:r.y+.1,z:r.z-Math.sin(t.yaw)*.25*Math.min(1,h*2),vx:o,vy:a,vz:l,t:e=="frag"?3.1-t.cook:2.1,f:t,s:0}),t.cook=0,t.dist<20&&en(500,.1)},250))}grenades(t){for(let e=this.gren.length-1;e>=0;e--){const n=this.gren[e];n.t-=t,n.vy-=18*t;let s=Math.hypot(n.vx,n.vy,n.vz);if(s>.05){const r=s*t,o=fn(n.x,n.y,n.z,n.vx/s,n.vy/s,n.vz/s,r+.06);if(o<r+.05){const a=[_e.nx,_e.ny,_e.nz],l=Math.max(0,o-.06);n.x+=n.vx/s*l,n.y+=n.vy/s*l,n.z+=n.vz/s*l;const c=n.vx*a[0]+n.vy*a[1]+n.vz*a[2];n.vx=(n.vx-1.45*c*a[0])*.62,n.vy=(n.vy-1.45*c*a[1])*.62,n.vz=(n.vz-1.45*c*a[2])*.62,s>3&&Sc(13,n.x,n.y,n.z),Math.hypot(n.vx,n.vy,n.vz)<1.1&&a[1]>.6&&(n.vx=n.vy=n.vz=0,n.vy=0)}else n.x+=n.vx*t,n.y+=n.vy*t,n.z+=n.vz*t}n.s+=s*t*2,n.m.position.set(n.x,n.y-.03,n.z),n.m.rotation.set(n.s,n.s*.7,0),n.t<=0&&(this.scene.remove(n.m),this.gren.splice(e,1),n.k=="frag"?this.explode(n.x,n.y,n.z,n.f,118,8.5):(this.clouds.push({x:n.x,y:n.y+1.4,z:n.z,t:0,r:5.6}),fv(n.x,n.y,n.z)))}for(let e=this.clouds.length-1;e>=0;e--){const n=this.clouds[e];if(n.t+=t,n.t>17){this.clouds.splice(e,1);continue}if(n.t<14&&Math.random()<t*(n.t<1.5?46:15)){const s=Math.random()*6.283,r=Math.sqrt(Math.random())*n.r*.72*Math.min(1,n.t/1.5+.2);this.fx.puff(n.x+Math.cos(s)*r,n.y-1+Math.random()*2.4,n.z+Math.sin(s)*r,{s:2.2,gs:.9,L:4.2,c:[.6,.6,.6],a:.8,vy:.15,vx:.25,dr:.3,vr:.3})}}}explode(t,e,n,s,r,o){this.fx.boom(t,e,n),uv(t,e,n),this.fx.mark(t,ui(t,n,e+.4)+0,n,0,1,0,3.2);const a=Math.hypot(t-this.camP.x,n-this.camP.z);this.sh=Math.min(1,this.sh+Math.max(0,1-a/45)),this.heard.push({x:t,z:n,t:this.t,f:s});for(const l of this.F){if(!l.alive||l.mode=="plane")continue;const c=l.b,h=Math.hypot(c.x-t,c.y+.9-e,c.z-n);h<o&&(h<1.6||Bo(t,e+.35,n,c.x,c.y+1.1,c.z)||Bo(t,e+.35,n,c.x,c.y+.4,c.z))&&this.damage(l,r*Math.pow(1-h/o,.8)*(l.bot||!s?.bot?1:.6),s,s?"Grenade":"Explosion",!1)}for(const l of this.cars)if(l.dead<=0&&l.hp>0){const c=Math.hypot(l.x-t,l.y+.6-e,l.z-n);c>.1&&c<o&&l.hurt(r*(1-c/o)*.9)}}enter(t,e){e.drv||e.dead>0||t.vault||(e.drv=t,t.car=e,t.mode="car",t.heal=null,t.rel=0,e.block(!1),en(300,.2),Po())}leave(t){const e=t.car;if(!e)return;e.drv=null,t.car=null,t.alive&&(t.mode="ground");const n=Math.cos(e.yaw),s=Math.sin(e.yaw);e.block(!0);let r=e.x-n*1.9,o=e.z+s*1.9;fn(e.x,e.y+1,e.z,-n,0,s,2.2)<2.1&&(r=e.x+n*1.9,o=e.z-s*1.9),t.b.x=r,t.b.z=o,t.b.y=ui(r,o,e.y+1.5),t.b.vx=t.b.vz=t.b.vy=0,t.b.on=!0,Si("jeep",0),en(260,.2)}control(t){const e=this.me,n=66/this.fov,s=.0021*this.sens/Math.max(1,n*.92);this.lkx+=gt.lx,this.lky+=gt.ly,gt.lx=gt.ly=0;{const v=1-Math.exp(-t*(gt.touch?38:62)),p=this.lkx*v,d=this.lky*v;this.lkx-=p,this.lky-=d;const _=gt.touch&&this.onE&&!this.scoped?.62:1;this.hud?.blocked?this.lkx=this.lky=0:(this.yaw=Gh(this.yaw-p*s*_),this.pitch=Dt(this.pitch-d*s*_*(gt.touch?.85:1),-1.35,1.3))}const r=1-Math.exp(-t*26),o=this.shP*r,a=this.shY*r;if(this.shP-=o,this.shY-=a,this.pitch=Dt(this.pitch+o,-1.35,1.3),this.yaw+=a,this.kb+=o,!e.fire&&this.kb>0){const v=Math.min(this.kb,this.kb*t*6+t*.01);this.pitch-=v*.75,this.kb-=v}const l=-Math.sin(this.yaw),c=-Math.cos(this.yaw),h=-c,u=l,f=this.hud?.blocked,m=f?0:gt.mx,g=f?0:gt.my;e.mx=l*g+h*m,e.mz=c*g+u*m,e.yaw=this.yaw,e.pitch=this.pitch,e.sprint=gt.sprint&&g>.3&&!gt.aim,e.fire=gt.fire&&!f&&(e.gun?.g.auto||!this.held),gt.fire?e.fire&&!e.gun?.g.auto&&e.cool<=0&&e.gun&&e.gun.mag>0&&(this.held=!0):this.held=!1,gt.aim&&!this.wasAim&&(this.adT=this.t,this.ads?(this.ads=!1,this.adT=-9):gt.touch&&(this.ads=!0)),!gt.aim&&this.wasAim&&(gt.touch?this.ads=!1:this.t-this.adT<.24&&(this.ads=!0)),this.wasAim=gt.aim,(!e.gun||e.mode!="ground"||e.sw||e.sprint&&gt.sprint&&gt.my>.3&&!gt.fire&&!gt.touch&&this.t-this.adT>.3)&&(this.ads=!1),e.aim=(gt.aim&&this.adT>0||this.ads)&&!!e.gun&&e.mode=="ground"&&e.rel<=0&&e.throwT<=0&&!e.sw,gt.fire&&e.gun&&e.sprint&&(e.sprint=!1)}get left(){return this.F.filter(t=>t.alive).length}action(t){const e=this.me;if(e){if(t=="map"||t=="bag"||t=="esc"||t=="unlock"){this.hud?.action(t);return}if(!this.hud?.blocked){if(this.state=="plane"){(t=="use"||t=="jump")&&this.jumpOut();return}if(this.state=="play"){if(e.mode=="fall"&&(t=="use"||t=="jump")){e.open();return}if(e.mode=="car"){t=="use"&&this.leave(e);return}if(e.mode=="ground")if(t=="jump")e.jump();else if(t=="view")this.setView(!this.fpp);else if(t=="crouch")e.crouch=!e.crouch;else if(t=="reload")e.startReload();else if(t[0]=="g"&&t.length==2)e.equip(+t[1]);else if(t=="next"||t=="prev"||t=="swap"){const n=[0,1,2].filter(s=>e.slots[s]);if(n.length){const s=n.indexOf(e.cur);e.equip(n[(s+(t=="prev"?n.length-1:1))%n.length])}}else t=="heal"?e.heal?e.heal=null:e.useHeal()||this.hud?.say(e.hp>=100?"Health is full":e.it.band||e.it.med?"Health is high enough":"Nothing to heal with"):t=="drink"?e.useHeal("drink"):t=="frag"||t=="smoke"?e.it[t]&&(e.cook=0,this.ck=t,en(1400,.12)):t=="frag-"||t=="smoke-"?this.ck==t.slice(0,-1)&&(this.throwIt(e,this.ck),this.ck=""):t=="use"&&(this.near?this.take(e,this.near):this.nearCar&&this.enter(e,this.nearCar))}}}}setView(t,e=!1){this.fpp=t,this.onView?.(t),e||this.hud?.say(t?"First person":"Third person")}exit(t){const e=this.plane.position,n=this.route,s=Math.hypot(n.bx-n.ax,n.bz-n.az),r=(n.bx-n.ax)/s,o=(n.bz-n.az)/s;t.b.x=e.x-r*15.5,t.b.y=e.y-2.6,t.b.z=e.z-o*15.5,t.b.vx=r*s/n.T*.62,t.b.vz=o*s/n.T*.62,t.b.vy=-2,t.s.fall=.25,t.hv=Math.random()*9}jumpOut(){const t=this.me;t.mode!="plane"||this.route.t<this.route.T*.09||(t.mode="fall",this.state="play",this.exit(t),t.yaw=t.dy=this.yaw,this.hud?.jumped())}frame(t){this.t+=t,js.value=this.t;const e=this.zone,n=this.me;if(this.state=="idle")return;vv();for(const l of gt.q.splice(0))this.action(l);this.state=="play"||this.state=="plane"?this.control(t):gt.lx=gt.ly=0,this.ck&&n.alive&&(n.cook+=t,this.ck=="frag"&&n.cook>3&&(n.it.frag--,this.ck="",n.cook=0,this.explode(n.b.x,n.b.y+1,n.b.z,n,118,8.5)));const s=this.route;if(s.t+=t,this.plane.visible){const l=s.t/s.T;this.plane.position.set(dt(s.ax,s.bx,l),235,dt(s.az,s.bz,l)),this.plane.rotation.y=Math.atan2(-(s.bx-s.ax),-(s.bz-s.az)),this.plane.rotation.z=Math.sin(this.t*.4)*.02,this.props.forEach(h=>h.material.uniforms.t.value=this.t*40);const c=this.plane.position.distanceTo(this.camP);Si("plane",.34*Math.min(1,60/c),1),n.mode=="plane"&&l>.93&&this.jumpOut(),l>1.3&&(this.plane.visible=!1,Si("plane",0))}for(const l of this.F)l.bot&&l.alive&&(l.mode=="plane"?s.t>=l.ai.jump&&(l.mode="fall",this.exit(l),l.pitch=-.4,l.dy=l.yaw=this.plane.rotation.y):_v(l,this,t)),l.tick(t),l.alive&&l.mode!="plane"&&l.mode!="fall"&&Math.hypot(l.b.x-e.x,l.b.z-e.z)>e.r&&(l.tag=(l.tag||0)+t,l.tag>=1&&(l.tag=0,this.damage(l,e.dps*(l.bot?.9:1),null,"zone",!1)));if(this.state!="over"){const l=e.update(t);l=="move"?(this.hud?.say("The safe zone is closing",!0),e.i<3&&en(300,.2)):l=="stop"&&this.hud?.say("A new safe zone is on the map")}for(const l of this.cars)l.update(t);if(n.car){const l=n.car;n.b.x=l.x,n.b.y=l.y,n.b.z=l.z}for(this.bullets(t),this.grenades(t),this.canopies(t);this.heard.length&&this.t-this.heard[0].t>.6;)this.heard.shift();if((this.state=="dead"||this.state=="over")&&(this.outT+=t),this.state=="dead"&&this.spect&&!this.spect.alive&&(this.spect=this.spect.by&&this.spect.by.alive?this.spect.by:this.F.find(l=>l.alive)||null),n.mode=="ground"){let l=1.9;this.near=null;const c=n.b;if(this.nearEach(c.x,c.z,2,h=>{if(Math.abs(h.y-c.y)>1.3)return;const u=Math.hypot(h.x-c.x,h.z-c.z);if(u<1.35&&!this.hud?.blocked&&this.take(n,h,!0)||h.gone)return;!Ns(n,h)&&u<l&&(l=u,this.near=h)}),this.nearCar=null,!this.near)for(const h of this.cars)!h.drv&&h.dead<=0&&h.hp>0&&Math.hypot(h.x-c.x,h.z-c.z)<2.9&&Math.abs(h.y-c.y)<2&&(this.nearCar=h)}else this.near=null,this.nearCar=null;this.camera(t),this.scenery(t);const r=Is;r.x=this.camP.x,r.y=this.camP.y,r.z=this.camP.z,r.yaw=this.yaw;const o=n.mode=="fall"?.55:n.mode=="chute"?.2:0;Si("rush",o,n.mode=="fall"?1+Math.abs(n.b.vy)*.012:.7),Si("wind",.05+Dt((this.camP.y-14)*.002,0,.05),1+Math.sin(this.t*.37)*.25);const a=Math.abs(e.r-Math.hypot(n.b.x-e.x,n.b.z-e.z));Si("zone",n.alive&&a<40?.16*(1-a/40):0,1),n.car||Si("jeep",0)}camera(t){const e=this.me,n=this.cam;let s,r,o,a=this.yaw,l=this.pitch,c=3.15,h=.6,u=66;const f=this.spect;if(this.scoped=!1,e.mode=="plane"){const D=this.plane.position;s=D.x,r=D.y+3,o=D.z,c=38,h=0,u=62}else if(this.state=="dead"&&this.outT>2.2&&f)s=f.b.x,r=f.b.y+(f.car?1.6:1.62-f.s.c*.42),o=f.b.z,this.yaw=a=this.yaw+Gh(f.yaw-this.yaw)*(1-Math.exp(-t*5)),this.pitch=l=dt(this.pitch,f.pitch*.6-.08,1-Math.exp(-t*4)),c=3.2;else{const D=e.b;s=D.x,r=D.y+1.62-e.s.c*.44,o=D.z;const F=e.gun;if(e.mode=="fall")c=6.2,h=0,r-=.1,u=72+e.dive*10;else if(e.mode=="chute")c=9.6,h=0,r+=2.3,u=68;else if(e.mode=="car")c=7,h=0,r+=.55,u=66+Math.min(12,Math.abs(e.car.v)*.5);else if(!e.alive)c=4.6,r=D.y+.9,h=0,l=Math.min(l,-.45),this.state=="dead"&&(this.yaw+=t*.12);else if(this.state=="over")c=3.6,h=0,this.yaw+=t*.22,l=-.06,u=52;else if(e.aim&&F){const I=F.g.id=="snip"?6:F.scope?4:0;this.zoomT=Math.min(1,this.zoomT+t*6);const H=this.fpp||this.ads;H&&I&&this.zoomT>.75&&this.fpv>.9?(this.scoped=!0,u=66/I):H?u=66/(I?1.6:F.g.zoom):(c=1.95,h=.68,u=52)}e.aim||(this.zoomT=0),e.sprint&&this.state=="play"&&e.smooth>5.5&&(u+=5)}{const D=(this.fpp||this.ads&&e.aim)&&e.alive&&e.mode=="ground"&&(this.state=="play"||this.state=="over"&&this.fpp)&&this.view.ready;this.fpv=D?Math.min(1,this.fpv+t/.15):Math.max(0,this.fpv-t/.17)}this.fov+=(u-this.fov)*(1-Math.exp(-t*(this.scoped?30:13))),this.dist+=(c-this.dist)*(1-Math.exp(-t*(this.cs>0?3.2:e.aim?15:9))),this.side+=(h-this.side)*(1-Math.exp(-t*12)),c=this.dist;{const D=this.state+e.mode+(this.state=="dead"&&this.outT>2.2&&f?f.name:"");if(D!=this.pm){if(this.pm&&e.mode!="plane"){const I=this.lp.x-s,H=this.lp.y-r,N=this.lp.z-o;I*I+H*H+N*N<900&&this.po.set(I,H,N),this.cs=1.3}else this.po.set(0,0,0);this.pm=D}this.cs-=t;const F=Math.exp(-t*(this.cs>0?3.4:6));this.po.multiplyScalar(F),s+=this.po.x,r+=this.po.y,o+=this.po.z,this.lp.set(s,r,o)}e.mode=="ground"&&this.state=="play"&&!e.vault&&e.b.on&&(r+=Dt(e.gy-e.b.y,-.3,.3)),this.hr=Math.abs(this.hr-r)>3||e.mode!="ground"||!e.b.on||e.b.on&&!e.vault&&Math.abs(this.hr-r)<.02?r:this.hr+(r-this.hr)*(1-Math.exp(-t*22)),e.mode=="ground"&&this.state=="play"&&(r=this.hr);const m=Math.cos(l),g=-Math.sin(a)*m,v=Math.sin(l),p=-Math.cos(a)*m,d=Math.cos(a),_=-Math.sin(a);let x,M,y;if(_e.thick=!0,this.scoped)x=s+g*.12,M=r+.02,y=o+p*.12;else{let D=this.side;if(e.mode!="plane"){const $=fn(s,r,o,d,0,_,Math.abs(D)+.22);D=Math.min(D,$-.22)}this.sds+=(D-this.sds)*(1-Math.exp(-t*(D<this.sds?26:7))),D=this.sds;const F=s+d*D,I=r+.1,H=o+_*D;let N=c;if(e.mode!="plane"){N=fn(F,I,H,-g,-v,-p,c+.3)-.25;for(const[$,k]of[[.2,.12],[-.2,.12],[0,-.18]]){const j=fn(F,I,H,-g*c+d*$,-v*c+k,-p*c+_*$,1);j<1&&(N=Math.min(N,j*c-.12))}}if(N=Dt(N,.25,c),N<this.cd-.02?this.cw=.35:this.cw-=t,N>this.cd)this.cv=0,this.cd+=(N-this.cd)*(1-Math.exp(-t*(this.cw>0?0:4.5)));else{const k=Math.ceil(t/.009),j=t/k;for(let q=0;q<k;q++)this.cv+=((N-this.cd)*440-this.cv*42)*j,this.cd+=this.cv*j}if(N=this.cd,x=F-g*N,M=I-v*N,y=H-p*N,this.fpv>0){const $=this.fpv*this.fpv*(3-2*this.fpv),k=Dt(e.smooth/4.5,0,1.35)*(e.aim?.25:1)*(e.b.on?1:0),j=e.s.ph*6.283,q=Math.sin(j)*.016*k,W=(-Math.abs(Math.cos(j))+.6)*.03*k,nt=s+d*q-Math.sin(a)*.05,pt=r+.02+W,st=o+_*q-Math.cos(a)*.05;x=dt(x,nt,$),M=dt(M,pt,$),y=dt(y,st,$),this.cd=dt(this.cd,.1,$)}}_e.thick=!1,this.sh*=Math.exp(-t*5.5);const S=this.sh*this.sh*.5+(e.car?Math.abs(e.car.v)*4e-4:0);n.position.set(x+(Math.random()-.5)*S,Math.max(M,xt(x,y)+.15)+(Math.random()-.5)*S,y+(Math.random()-.5)*S),n.rotation.set(l+(this.scoped?Math.sin(this.t*1.7)*.0011:0),a+(this.scoped?Math.sin(this.t*1.1)*.0013:0),0,"YXZ"),Math.abs(n.fov-this.fov)>.01&&(n.fov=this.fov,n.updateProjectionMatrix()),n.updateMatrixWorld(),this.camP.copy(n.position),e.s.g.visible=!this.scoped||this.fpv>.6;const w=n.rotation.y,T=Math.cos(n.rotation.x),b=-Math.sin(w)*T,E=Math.sin(n.rotation.x),P=-Math.cos(w)*T,B=this.scoped?.2:Math.max(.3,this.cd+.35);let Y=fn(x+b*B,M+E*B,y+P*B,b,E,P,900)+B;this.onE=null;for(const D of this.F){if(!D.alive||D===e||D.mode=="plane")continue;const F=D.b.x-x,I=D.b.y+1-D.s.c*.3-M,H=D.b.z-y,N=F*b+I*E+H*P;if(N>B&&N<Y){const $=x+b*N-D.b.x,k=y+P*N-D.b.z,j=M+E*N;$*$+k*k<.11&&j>D.b.y&&j<D.b.y+1.85-D.s.c*.45&&(Y=N,this.onE=D)}}this.ax=x+b*Y,this.ay=M+E*Y,this.az=y+P*Y;const U=e.gun;if(U){const D=Y/U.g.vel;this.ay+=4.9*D*D*(Y<120?1:.55)}}scenery(t){const e=this.cam,n=this.camP;this.frus.setFromProjectionMatrix(new Ot().multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse));for(let a=this.F.length-1;a>=0;a--){const l=this.F[a];if(l.mode=="dead"&&l.deadT>24&&l!==this.me){l.s.g.visible=!1;continue}l.draw(t,n,this.frus)}{const a=this.fpv>.62;this.hideOwn(a),a&&(this.me.s.g.visible=!0),this.view.update(t,a&&!this.scoped)}this.flora.update(n.x,n.z);const s=this.SR;for(const a of this.small){const l=a.geometry.boundingSphere;a.visible=Math.hypot(l.center.x-n.x,l.center.z-n.z)<l.radius+s&&n.y<130}const r=this.zone,o=this.wall;o.position.set(r.x,50,r.z),o.scale.set(Math.max(.01,r.r),190,Math.max(.01,r.r)),o.visible=r.r<740;{const a=Math.hypot(n.x-this.scx,n.z-this.scz);if(this.state=="idle"||a>7||this.stale){this.stale=!1,this.scx=n.x,this.scz=n.z;const l=this.sun.shadow.camera.right,c=l*2/this.sun.shadow.mapSize.x;pr.set(n.x,xt(n.x,n.z),n.z);const h=pr.dot(Cc),u=pr.dot(Vh),f=pr.dot(Cn);oc.copy(Cc).multiplyScalar(Math.round(h/c)*c).addScaledVector(Vh,Math.round(u/c)*c).addScaledVector(Cn,Math.round(f/2)*2),this.sun.target.position.copy(oc),this.sun.position.copy(oc).addScaledVector(Cn,190),this.sun.updateMatrixWorld(),this.sun.target.updateMatrixWorld(),this.redo=n.y<190||!this.sun.shadow.map}}this.itT-=t,this.itT<=0&&(this.itT=.35,this.drawItems()),this.fx.update(t,e)}drawItems(){const t=this.camP,e={},n=new Ot,s=new Me,r=new bn,o=new In,a=new In(1,1,1),l=[0,16777215,14206876,9411240].map(c=>new qt(c||16777215));this.nearEach(t.x,t.z,this.q=="low"?18:this.q=="mid"?26:36,c=>{const h=c.k,u=this.inst[h];if(!u)return;const f=e[h]||0;f>=u.instanceMatrix.count||(Rn[h]?(r.set(0,c.a,Math.PI/2),s.setFromEuler(r),o.set(c.x,c.y+.035,c.z)):h=="vest"?(r.set(-1.42,c.a,0,"YXZ"),s.setFromEuler(r),o.set(c.x,c.y+.14,c.z)):h=="bag"?(r.set(-1.45,c.a,0,"YXZ"),s.setFromEuler(r),o.set(c.x+Math.sin(c.a)*1.2,c.y-.12,c.z+Math.cos(c.a)*1.2)):(r.set(0,c.a,h=="scope"?1.2:0),s.setFromEuler(r),o.set(c.x,c.y+(h=="helm"?-.02:0),c.z)),a.setScalar(h=="frag"||h=="smoke"||h=="band"||h=="scope"||h=="drink"?1.35:1),n.compose(o,s,a),u.setMatrixAt(f,n),(h=="vest"||h=="helm")&&u.setColorAt(f,l[c.l]),e[h]=f+1)});for(const c in this.inst){const h=this.inst[c];h.count=e[c]||0,h.instanceMatrix.needsUpdate=!0,h.instanceColor&&(h.instanceColor.needsUpdate=!0)}}shade(){const t=this.r,e=this.sun.shadow;this.scene;const n=t.getContext(),s=this.keep;if(!s)return;const r=t.properties,o=c=>r.get(c).__webglFramebuffer,a=t.state,l=e.map.width;a.bindFramebuffer(n.READ_FRAMEBUFFER,o(s)),a.bindFramebuffer(n.DRAW_FRAMEBUFFER,o(e.map)),n.disable(n.SCISSOR_TEST),a.setScissorTest(!1),n.blitFramebuffer(0,0,l,l,0,0,l,l,n.COLOR_BUFFER_BIT|n.DEPTH_BUFFER_BIT,n.NEAREST),a.bindFramebuffer(n.READ_FRAMEBUFFER,null),a.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),this.movers()}movers(){const t=this.r,e=this.sun.shadow,n=this.scene,s=this.dc,r=e.camera;s.left=r.left,s.right=r.right,s.top=r.top,s.bottom=r.bottom,s.near=r.near,s.far=r.far,s.position.copy(r.position),s.quaternion.copy(r.quaternion),s.updateProjectionMatrix(),s.updateMatrixWorld(),s.layers.set(1);const o=t.autoClear,a=n.matrixWorldAutoUpdate;t.autoClear=!1,n.matrixWorldAutoUpdate=!1,n.overrideMaterial=this.dm,t.setRenderTarget(e.map),t.render(n,s),t.setRenderTarget(null),n.overrideMaterial=null,t.autoClear=o,n.matrixWorldAutoUpdate=a}store(){const t=this.r,e=this.sun.shadow,n=t.getContext();if(!e.map)return;(!this.keep||this.keep.width!=e.map.width)&&(this.keep?.dispose(),this.keep=e.map.clone(),t.setRenderTarget(this.keep),t.setRenderTarget(null));const s=t.properties,r=t.state,o=e.map.width;r.bindFramebuffer(n.READ_FRAMEBUFFER,s.get(e.map).__webglFramebuffer),r.bindFramebuffer(n.DRAW_FRAMEBUFFER,s.get(this.keep).__webglFramebuffer),r.setScissorTest(!1),n.blitFramebuffer(0,0,o,o,0,0,o,o,n.COLOR_BUFFER_BIT|n.DEPTH_BUFFER_BIT,n.NEAREST),r.bindFramebuffer(n.READ_FRAMEBUFFER,null),r.bindFramebuffer(n.DRAW_FRAMEBUFFER,null)}draw(){const t=this.r,e=this.scene;e.updateMatrixWorld(),e.matrixWorldAutoUpdate=!1,this.redo||!this.sun.shadow.map?(this.redo=!1,t.shadowMap.needsUpdate=!0,t.setRenderTarget(this.tiny),t.render(e,this.tc),t.setRenderTarget(null),this.store(),this.movers()):this.shade(),t.setRenderTarget(this.post.rt),t.render(e,this.cam),this.post.show(t),e.matrixWorldAutoUpdate=!0}render(t){this.auto&&t<400&&(this.cnt++,t>26&&this.slow++,t>42&&this.bad++,t<18.6&&this.quick++,this.cnt>=100&&(this.t>6&&(this.slow>62?(this.calm=0,this.up&&(this.top=this.scale-.02,this.up=!1),this.lite?this.scale>.7?(this.scale=Math.max(.7,this.scale-.1),this.resize()):this.bad>50&&this.scale>.56&&(this.scale=.56,this.resize()):this.light()):this.quick>92?++this.calm>=4&&this.scale<this.top?(this.scale=Math.min(this.top,this.scale+.08),this.up=!0,this.calm=0,this.resize()):this.calm>=4&&(this.up=!1):this.calm=0),this.cnt=this.slow=this.bad=this.quick=0)),this.draw()}light(){this.lite=!0,this.SR*=.7;const t=this.sun.shadow;t.mapSize.set(1024,1024),t.map?.dispose(),t.map=null,t.camera.left=t.camera.bottom=-30,t.camera.right=t.camera.top=30,t.camera.updateProjectionMatrix(),this.stale=!0}}function Ns(i,t){const e=t.k;if(Rn[e])return!1;if(e in i.ammo||e in i.it)return i.room(e)<1;if(e=="vest"||e=="helm"){const n=i[e];return n&&n.l>=t.l&&n.h>=(t.mag??0)}return e=="bag"?i.bag:e=="scope"?!i.slots.some(n=>n&&n.g.id!="snip"&&n.g.id!="shot"&&n.g.id!="pist"&&!n.scope):!1}const qe=(i,t=24)=>`<svg viewBox="0 0 ${t} ${t}" aria-hidden="true">${i}</svg>`,Se='fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"',ii={fire:qe('<g fill="currentColor"><path d="M4.6 10.4C4.6 7 5.6 4.8 7 3.4c1.4 1.4 2.4 3.6 2.4 7zM4.6 12h4.8v8H4.6z"/><path d="M10.6 12.4c0-3.4 1-5.6 2.4-7 1.4 1.4 2.4 3.6 2.4 7zM10.6 14h4.8v6.6h-4.8z" opacity=".85"/><path d="M16.4 14.4c0-2.8.8-4.6 2-5.8 1.2 1.2 2 3 2 5.8zM16.4 15.8h4v5h-4z" opacity=".7"/></g>'),view:qe(`<path d="M2.6 12C5.2 7.6 8.4 5.6 12 5.6s6.8 2 9.4 6.4c-2.6 4.4-5.8 6.4-9.4 6.4S5.2 16.4 2.6 12z" ${Se}/><circle cx="12" cy="12" r="2.9" ${Se}/>`),aim:qe(`<circle cx="12" cy="12" r="6.6" ${Se}/><path d="M12 2.6v5M12 16.4v5M2.6 12h5M16.4 12h5" ${Se}/>`),jump:qe(`<path d="M6 12l6-6 6 6M6 18.5l6-6 6 6" ${Se}/>`),crouch:qe(`<circle cx="13.5" cy="5.4" r="2.3" ${Se}/><path d="M12.6 9.6L8 12.4l4.6 3-1 5M8 12.4L5.6 20M12.4 10l3.4 3h3" ${Se}/>`),reload:qe(`<path d="M19 12a7 7 0 11-2.2-5.1M19.4 3.4v4.2h-4.2" ${Se}/>`),heal:qe(`<path d="M9.4 4h5.2v5.4H20v5.2h-5.4V20H9.4v-5.4H4V9.4h5.4z" ${Se}/>`),frag:qe(`<path d="M8.2 10.4a6 6 0 107.6 0z" ${Se}/><path d="M10 10V7h4v3M14 7l4.4 1.6.8 4M10.4 7A2.6 2.6 0 116 5.4" ${Se}/>`),smoke:qe(`<rect x="8" y="8" width="8" height="13" rx="1.6" ${Se}/><path d="M10 8V5h4v3M14 5.4l4 1.4v4M8 13h8" ${Se}/>`),use:qe(`<path d="M8 12V6.4a1.4 1.4 0 012.8 0V11m0-1V4.8a1.4 1.4 0 012.8 0V11m0-4.6a1.4 1.4 0 012.8 0v6.8c0 4-2 6.8-5.4 6.8-2.6 0-4-1.2-5.2-3.4L4.4 13.4c-.6-1.4 1.2-2.4 2.2-1.2L8 14" ${Se}/>`),map:qe(`<path d="M3.6 6.4L9 4l6 2.4L20.4 4v13.6L15 20l-6-2.4L3.6 20zM9 4v13.6M15 6.4V20" ${Se}/>`),bag:qe(`<path d="M6 9.4C6 6 8.6 4 12 4s6 2 6 5.4V20H6zM9.4 4V2.6h5.2V4M9 13.4h6v3.4H9z" ${Se}/>`),pause:qe('<path d="M8 5v14M16 5v14" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round"/>'),swap:qe(`<path d="M4 8.4h14.4L15 5M20 15.6H5.6L9 19" ${Se}/>`),skull:qe(`<path d="M12 3.4c-4.6 0-7.6 3-7.6 7 0 2.6 1.2 4.4 3.2 5.4v3.4h8.8v-3.4c2-1 3.2-2.8 3.2-5.4 0-4-3-7-7.6-7z" ${Se}/><circle cx="9" cy="11" r="1.5" fill="currentColor"/><circle cx="15" cy="11" r="1.5" fill="currentColor"/>`),man:qe(`<circle cx="12" cy="6.4" r="3.2" ${Se}/><path d="M5.6 20.4c0-4.6 2.6-7.4 6.4-7.4s6.4 2.8 6.4 7.4" ${Se}/>`),car:qe(`<path d="M3.4 16.6v-4.2l2.4-1L8 7h7l2.6 4.2 3 1v4.4" ${Se}/><circle cx="7.4" cy="17" r="2" ${Se}/><circle cx="16.8" cy="17" r="2" ${Se}/><path d="M9.4 17h5.4" ${Se}/>`),helm:qe(`<path d="M4 14.4C4 9 7.4 5 12 5s8 4 8 9.4zM4 14.4h16M7 14.4v3.4h3.4" ${Se}/>`),vest:qe(`<path d="M7.4 3.6v4L5 10.4V20h14v-9.6l-2.4-2.8v-4l-2.4 1.6h-4.4z" ${Se}/><path d="M8 14.4h8" ${Se}/>`)},Nt=i=>document.getElementById(i),mr=i=>i.replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]);class qv{constructor(t){this.G=t,this.blocked=!1,this.pics={},this.open="",this.last={},this.hits=[],this.mk=0,this.sayT=0,this.zt=0,this.mapS=1,this.onEnd=()=>{},this.bound=!1,this.near=[],this.lt=0,this.ls=[],this.mm=Nt("mini").getContext("2d"),this.bm=Nt("big").getContext("2d"),document.querySelectorAll("[data-ic]").forEach(e=>e.insertAdjacentHTML("afterbegin",ii[e.dataset.ic]||"")),Nt("bagx").onclick=()=>this.close(),Nt("mapx").onclick=()=>this.close(),Nt("big").addEventListener("click",()=>{}),Nt("take").addEventListener("pointerdown",e=>{e.preventDefault(),e.stopPropagation(),zh("use")}),document.querySelectorAll(".slot").forEach((e,n)=>e.addEventListener("pointerdown",s=>{gt.touch&&(s.stopPropagation(),s.preventDefault(),zh("g"+n))})),Nt("bagw").addEventListener("click",e=>{const n=e.target.closest("button[data-t]");if(!n)return;const s=t.me,r=n.dataset.t;if(r[0]=="n"){const o=this.near[+r.slice(1)];o&&!o.gone&&t.take(s,o)}else if(r[0]=="s"){const o=+r.slice(1),a=s.slots[o];if(a&&(t.drop(a.g.id,s.b.x+Math.random()-.5,s.b.y+.3,s.b.z+1,1,1,a.mag,a.scope).a,s.slots[o]=null,s.cur==o)){s.cur=-1;const l=[0,1,2].find(c=>s.slots[c]);l!=null?s.equip(l):s.show()}}else if(r[0]=="h")this.close(),s.useHeal(r.slice(1));else if(r[0]=="d"){const o=r.slice(1),a=o in s.ammo?Math.min(s.ammo[o],30):1;a>0&&(o in s.ammo?s.ammo[o]-=a:s.it[o]--,t.drop(o,s.b.x+Math.random()*1.6-.8,s.b.y+.3,s.b.z+1.9,a))}this.bag()})}shots(){const t=this.G.r,e=256,n=128,s=new Qn(e,n,{samples:4}),r=new wr;r.environment=this.G.env;const o=new bu(16773341,3.4);o.position.set(2,3,2),r.add(o,new Mu(16777215,8947848,2.2));const a=new Ks(-1,1,.5,-.5,.1,20),l=document.createElement("canvas");l.width=e,l.height=n;const c=l.getContext("2d"),h=new Uint8Array(e*n*4);s.texture.colorSpace=Ie;const u=t.getClearColor(new qt).clone(),f=t.getClearAlpha();for(const m in Kn){const g=Kn[m],v=g.boundingBox,p=v.getCenter(new C),d=v.getSize(new C),_=new ce(g,li),x=m in Rn;_.position.copy(p).negate();const M=new an;M.add(_),M.rotation.set(x?0:.35,x?Math.PI/2:-.6,0,"XYZ"),r.add(M);const y=x?Math.max(d.z,d.y*2)*1.06:Math.max(d.x*1.25+d.z*.4,d.y*1.35)*2.05;a.left=-y/2,a.right=y/2,a.top=y/4,a.bottom=-y/4,a.updateProjectionMatrix(),a.position.set(0,0,5),t.setRenderTarget(s),t.setClearColor(0,0),t.clear(),t.render(r,a),t.readRenderTargetPixels(s,0,0,e,n,h),r.remove(M);const S=c.createImageData(e,n);for(let w=0;w<n;w++)for(let T=0;T<e;T++){const b=((n-1-w)*e+T)*4,E=(w*e+T)*4,P=h[b+3];for(let B=0;B<3;B++)S.data[E+B]=Math.min(255,255*Math.pow(h[b+B]/255,.62));S.data[E+3]=P}c.putImageData(S,0,0),this.pics[m]=l.toDataURL()}t.setRenderTarget(null),t.setClearColor(u,f),s.dispose(),this.map=tv(1024)}begin(){this.bound||(this.bound=!0,Nt("lootl").addEventListener("pointerdown",t=>{const e=t.target.closest("button");if(!e)return;t.preventDefault(),t.stopPropagation();const n=this.ls[+e.dataset.i];n&&!n.gone&&this.G.take(this.G.me,n)})),document.body.classList.add("playing"),document.body.classList.remove("dead","won"),this.last={},Nt("feed").innerHTML="",this.close(!0),Nt("end").hidden=!0,Nt("air").hidden=!1,Nt("hud").hidden=!1,this.say("")}jumped(){this.say("Look down to fall faster. The parachute opens by itself.")}say(t,e=!1){const n=Nt("say");n.textContent=t,n.classList.toggle("on",!!t),n.classList.toggle("warn",e),this.sayT=4.2}got(t){const e=document.createElement("li");zn[t.k]?.name||t.k,e.textContent=(t.n>1?t.n+" ":"")+this.nm(t);const n=Nt("gotl");for(n.append(e);n.children.length>4;)n.firstChild.remove();setTimeout(()=>e.remove(),2300)}nm(t){return t.k=="vest"||t.k=="helm"?zn[t.k+t.l].name:zn[t.k].name}mark(t,e){const n=Nt("hm");n.className=e?"k":t?"h":"n",n.offsetWidth,n.classList.add("go")}hurt(t,e,n){e!=null&&n!="zone"&&this.hits.push({a:e,t:1.6});const s=Nt("red");s.style.opacity=String(Math.min(.9,+(s.style.opacity||0)+t*.022+.12))}feed(t,e,n,s){const r=Nt("feed"),o=document.createElement("li"),a=this.G.me,l=h=>`<b class="${h===a?"me":""}">${mr(h.name)}</b>`,c=n=="zone"?"was lost outside the zone":n=="fall"?"fell":n=="crash"?"crashed":"was caught in a blast";for(o.innerHTML=t?`${l(t)}<i>${mr(n=="jeep"?"Jeep":n)}${s?" "+ii.aim:""}</i>${l(e)}`:`${l(e)} <i>${c}</i>`,r.append(o);r.children.length>5;)r.firstChild.remove();if(setTimeout(()=>o.remove(),6500),t===a&&e!==a){const h=Nt("kill");h.innerHTML=`<b>${mr(e.name)}</b> is out<span>${a.kills} ${a.kills==1?"elimination":"eliminations"}</span>`,h.classList.remove("go"),h.offsetWidth,h.classList.add("go")}}dead(t,e,n){document.body.classList.add("dead"),setTimeout(()=>{this.G.state=="dead"&&this.end(!1,t,e,n)},2600)}win(){document.body.classList.add("won"),setTimeout(()=>{this.G.state=="over"&&this.end(!0,1,null,"")},3400)}end(t,e,n,s){const r=this.G.me;this.open="end",this.blocked=!0,document.body.classList.add("cover"),qs(),Nt("endt").textContent=t?"You hold the ruins":"Number "+e,Nt("ends").textContent=t?`Last one standing out of ${this.G.total}.`:n?`${n.name} got you${s&&Rn[Object.keys(Rn).find(l=>Rn[l].name==s)||""]?" with the "+s:""}. ${e-1} still fighting.`:s=="zone"?`The zone got you. ${e-1} still fighting.`:`${e-1} still fighting.`;const o=Math.floor(this.G.t/60),a=Math.floor(this.G.t%60);Nt("endn").innerHTML=[["Eliminations",r.kills],["Damage",Math.round(r.dmg)],["Time alive",`${o}:${String(a).padStart(2,"0")}`]].map(l=>`<div><b>${l[1]}</b>${l[0]}</div>`).join(""),Nt("watch").hidden=t||!this.G.F.some(l=>l.alive),Nt("end").hidden=!1,Nt("end").classList.toggle("w",t),t||Xu(!1);try{const l="ruinwatch-best",c=JSON.parse(localStorage.getItem(l)||'{"wins":0,"kills":0,"place":99,"games":0}');c.games++,t&&c.wins++,c.kills=Math.max(c.kills,r.kills),c.place=Math.min(c.place,e),localStorage.setItem(l,JSON.stringify(c)),Nt("endb").textContent=`Your best: number ${c.place}, ${c.kills} eliminations, ${c.wins} ${c.wins==1?"win":"wins"} in ${c.games} ${c.games==1?"match":"matches"}`}catch{}setTimeout(()=>Nt("again").focus(),60)}watch(){document.body.classList.remove("cover"),Nt("end").hidden=!0,this.open="",this.blocked=!1,document.body.classList.add("spec")}action(t){this.open!="end"&&(t=="map"?this.open=="map"?this.close():this.show("map"):t=="bag"?this.open=="bag"?this.close():this.show("bag"):t=="esc"?this.open?this.close():this.show("pause"):t=="unlock"&&!this.open&&(this.G.state=="play"||this.G.state=="plane")&&this.show("pause"))}show(t){document.body.classList.toggle("cover",t!="map"),!(t=="bag"&&!this.G.me.alive)&&(this.close(!0),this.open=t,this.blocked=t!="map",Nt(t+"w").hidden=!1,t=="bag"&&(this.bag(),qs()),t=="map"&&this.big(),t=="pause"&&qs(),t!="map"&&(gt.fire=!1))}close(t=!1){document.body.classList.remove("cover");for(const n of["map","bag","pause"])Nt(n+"w").hidden=!0;const e=this.open;this.open="",this.blocked=!1,!t&&(e=="bag"||e=="pause")&&tl()}lost(){this.say("The graphics stopped. Please reload the page.",!0)}bag(){const t=this.G.me,e=this.G;this.near=[],e.nearEach(t.b.x,t.b.z,3,r=>{Math.abs(r.y-t.b.y)<1.5&&this.near.push(r)}),this.near.sort((r,o)=>+Ns(t,r)-+Ns(t,o));const n=r=>`<img alt="" src="${this.pics[r]||this.pics.vest}">`;Nt("b1l").innerHTML=this.near.map((r,o)=>`<button data-t="n${o}" class="${Ns(t,r)?"dim":""}">${r.k=="bag"?ii.bag:n(r.k)}<span>${mr(this.nm(r))}</span><em>${r.n>1?r.n:""}</em></button>`).join("")||"<p>Nothing on the ground here</p>";const s=[];for(const r of["am1","am2","am3","am4"])t.ammo[r]&&s.push(`<button data-t="d${r}" title="Drop 30">${n(r)}<span>${zn[r].name}</span><em>${t.ammo[r]}</em></button>`);for(const r of["med","band","drink","frag","smoke"])t.it[r]&&s.push(`<button data-t="${r=="frag"||r=="smoke"?"d":"h"}${r}">${n(r)}<span>${zn[r].name}</span><em>${t.it[r]}</em></button>`);Nt("b2l").innerHTML=s.join("")||"<p>Your pack is empty</p>",Nt("b3l").innerHTML=t.slots.map((r,o)=>r?`<div class="gn">${n(r.g.id)}<b>${r.g.name}</b><span>${r.mag} / ${t.ammo[r.g.ammo]} ${zn[r.g.ammo].name.toLowerCase()}${r.scope?" · 4x scope":""}</span><button data-t="s${o}">Drop</button></div>`:`<div class="gn none">${["First gun","Second gun","Sidearm"][o]}</div>`).join("")+`<div class="ar"><span>${ii.helm}${t.helm?zn["helm"+t.helm.l].name+" "+Math.round(t.helm.h):"No helmet"}</span><span>${ii.vest}${t.vest?zn["vest"+t.vest.l].name+" "+Math.round(t.vest.h):"No vest"}</span><span>${ii.bag}${t.bag?"Backpack":"No backpack"}</span></div>`}drawMap(t,e,n,s,r,o,a){const l=this.G,c=l.me,h=l.zone,u=e/o;t.fillStyle="#2c424e",t.fillRect(0,0,e,n);const f=M=>(M-s)*u+e/2,m=M=>(M-r)*u+n/2,g=1024/1200;t.imageSmoothingEnabled=!0;const v=(s-o/2+wt)*g,p=(r-o/2*n/e+wt)*g;t.drawImage(this.map,v,p,o*g,o*n/e*g,0,0,e,n);const d=a?e/420:2;if(t.save(),t.beginPath(),t.rect(0,0,e,n),t.arc(f(h.x),m(h.z),h.r*u,0,6.2832,!0),t.fillStyle="rgba(40,96,150,.34)",t.fill(),t.restore(),t.lineWidth=d*1.2,t.strokeStyle="rgba(120,190,235,.95)",t.beginPath(),t.arc(f(h.x),m(h.z),h.r*u,0,6.2832),t.stroke(),h.next&&h.nr>0&&(t.strokeStyle="#fff",t.lineWidth=d,t.beginPath(),t.arc(f(h.nx),m(h.nz),h.nr*u,0,6.2832),t.stroke()),l.plane.visible){const M=l.route;t.strokeStyle="rgba(255,255,255,.7)",t.setLineDash([d*5,d*4]),t.lineWidth=d,t.beginPath(),t.moveTo(f(M.ax),m(M.az)),t.lineTo(f(M.bx),m(M.bz)),t.stroke(),t.setLineDash([])}for(const M of l.cars)if(M.dead<=0&&M.hp>0){t.fillStyle="#e9e3d6",t.globalAlpha=.8;const y=a?e/260:2.6;t.fillRect(f(M.x)-y,m(M.z)-y*.7,y*2,y*1.4),t.globalAlpha=1}if(a){t.textAlign="center";for(const M of Ye)t.font=`600 ${Math.round(e/(M.r>100?34:46))}px Bar,sans-serif`,t.lineWidth=e/220,t.strokeStyle="rgba(20,24,28,.75)",t.strokeText(M.n,f(M.x),m(M.z)-M.r*u*0+0),t.fillStyle="#fff",t.fillText(M.n,f(M.x),m(M.z))}const _=c.mode=="plane"?l.plane.position:l.spect&&l.state=="dead"&&l.outT>2.2?{x:l.spect.b.x,z:l.spect.b.z}:{x:c.b.x,z:c.b.z};if(!a&&h.next&&Math.hypot(_.x-h.nx,_.z-h.nz)>h.nr){t.strokeStyle="rgba(255,255,255,.8)",t.lineWidth=1.4,t.setLineDash([4,4]),t.beginPath(),t.moveTo(f(_.x),m(_.z));const M=Math.hypot(_.x-h.nx,_.z-h.nz),y=1-h.nr/M;t.lineTo(f(_.x+(h.nx-_.x)*y),m(_.z+(h.nz-_.z)*y)),t.stroke(),t.setLineDash([])}t.save(),t.translate(f(_.x),m(_.z)),t.rotate(-l.yaw);const x=a?e/75:8;t.fillStyle="rgba(243,183,119,.28)",t.beginPath(),t.moveTo(0,0),t.arc(0,0,x*3.2,-2.15,-1),t.fill(),t.fillStyle="#ffb765",t.strokeStyle="#1a130a",t.lineWidth=a?e/500:1.4,t.beginPath(),t.moveTo(0,-x),t.lineTo(x*.72,x*.8),t.lineTo(0,x*.42),t.lineTo(-x*.72,x*.8),t.closePath(),t.fill(),t.stroke(),t.restore()}big(){const t=Nt("big"),e=t.getBoundingClientRect(),n=Math.min(2,devicePixelRatio||1),s=Math.max(200,Math.round(e.width*n));t.width!=s&&(t.width=t.height=s),this.drawMap(this.bm,s,s,0,0,1200,!0)}set(t,e){this.last[t]!==e&&(this.last[t]=e,Nt(t).textContent=e)}update(t){const e=this.G,n=e.me;if(!n)return;const s=this.last;this.set("alive",String(e.F.filter(x=>x.alive).length)),this.set("kills",String(n.kills)),this.sayT>0&&(this.sayT-=t,this.sayT<=0&&Nt("say").classList.remove("on"));const r=Math.max(0,Math.ceil(n.hp));s.hp!==r&&(s.hp=r,Nt("hpf").style.width=r+"%",Nt("hpb").className=r<30?"lo":r<75?"mi":"",Nt("hpn").textContent=String(r));const o=Math.ceil(n.boost);s.bo!==o&&(s.bo=o,Nt("bof").style.width=o+"%");const a=Nt("red"),l=+(a.style.opacity||0),c=n.alive&&r<30?.32:0;Math.abs(l-c)>.005&&(a.style.opacity=String(l+(c-l)*Math.min(1,t*2.4)));const h=n.slots.map((x,M)=>x?`${x.g.id}${M==n.cur}${x.mag}/${n.ammo[x.g.ammo]}${x.scope}`:"-").join();if(s.gs!==h){s.gs=h,document.querySelectorAll(".slot").forEach((M,y)=>{const S=n.slots[y];M.className="slot"+(y==n.cur?" on":"")+(S?"":" no"),M.innerHTML=S?`<img alt="" src="${this.pics[S.g.id]}"><span>${S.mag}<small>${n.ammo[S.g.ammo]}</small></span>`:""});const x=n.gun;Nt("mag").textContent=x?String(x.mag):"",Nt("res").textContent=x?String(n.ammo[x.g.ammo]):"",Nt("gn").textContent=x?x.g.name:"",Nt("mag").className=x&&x.mag<=x.g.mag*.25?"lo":""}const u=`${n.helm?n.helm.l+":"+Math.ceil(n.helm.h/20):0}|${n.vest?n.vest.l+":"+Math.ceil(n.vest.h/20):0}|${n.bag}`;s.ar!==u&&(s.ar=u,Nt("armor").innerHTML=(n.helm?`<span class="l${n.helm.l}" style="--h:${n.helm.h/[1,90,130,180][n.helm.l]}">${ii.helm}</span>`:"")+(n.vest?`<span class="l${n.vest.l}" style="--h:${n.vest.h/[1,90,130,180][n.vest.l]}">${ii.vest}</span>`:"")+(n.bag?`<span class="l1" style="--h:1">${ii.bag}</span>`:""));const f=`${n.it.frag}|${n.it.smoke}|${n.it.band+n.it.med+n.it.drink}`;if(s.th!==f){s.th=f;for(const[x,M]of[["frag",n.it.frag],["smoke",n.it.smoke],["heal",n.it.band+n.it.med+n.it.drink]])document.querySelectorAll(`[data-n=${x}]`).forEach(y=>{y.textContent=M?String(M):"",y.parentElement.classList.toggle("nil",!M)})}const m=n.heal?[n.heal.t/n.heal.T,zn[n.heal.k].name,n.heal.T-n.heal.t]:n.rel>0?[1-n.rel/n.relT,"Reloading",n.rel]:e.ck=="frag"&&n.cook>.3?[n.cook/3,"Let go to throw",3-n.cook]:null;Nt("prog").hidden=!m,m&&(Nt("ring").style.strokeDashoffset=String(100-100*m[0]),this.set("prn",m[2].toFixed(1)),this.set("prt",m[1]));let g="";if(n.mode=="plane"?g=e.route.t>e.route.T*.09?"Jump":"":n.mode=="fall"?g="Open parachute":n.mode=="car"?g="Get out":e.near&&!document.body.classList.contains("touch")?g="Take "+this.nm(e.near)+(e.near.n>1?" × "+e.near.n:""):e.nearCar&&(g="Drive the jeep"),e.state!="play"&&e.state!="plane"&&(g=""),s.tk!==g){s.tk=g,Nt("take").hidden=!g,Nt("takt").textContent=g;const x=e.near?.k;Nt("taki").src=x&&this.pics[x]?this.pics[x]:"data:,",Nt("taki").hidden=!(x&&this.pics[x])}if((this.lt=(this.lt||0)-t)<=0){this.lt=.12;const x=[];n.mode=="ground"&&e.state=="play"&&!this.open&&e.nearEach(n.b.x,n.b.z,2.4,S=>{Math.abs(S.y-n.b.y)<1.4&&x.push(S)}),x.sort((S,w)=>+(w===e.near)-+(S===e.near)||+Ns(n,S)-+Ns(n,w));const M=x.slice(0,document.body.classList.contains("touch")?3:4),y=M.map(S=>S.k+S.l+S.n).join();this.ls=M,y!==s.loot&&(s.loot=y,Nt("loot").hidden=!M.length,Nt("lootl").innerHTML=M.map((S,w)=>`<button data-i="${w}"><i>${S.k=="bag"?ii.bag:`<img alt="" src="${this.pics[S.k]||this.pics.vest}">`}</i><span>${mr(this.nm(S))}</span><em>${S.n>1?S.n:""}</em></button>`).join(""))}s.fp!==e.fpp&&(s.fp=e.fpp,Nt("fpt").textContent=e.fpp?"TPP":"FPP");const v=n.gun,p=e.state=="play"&&!e.scoped&&!(e.fpv>.6&&n.aim)&&n.mode=="ground"&&!n.sw&&this.open!="map";if(Nt("cross").hidden=!p,p){const x=Math.hypot(n.b.vx,n.b.vz),M=v?(n.aim?v.g.spread:v.g.hip)*(1+x*.16+(n.b.on?0:1.8))*(n.crouch?.75:1)+n.bloom*(n.aim?.5:1):.006,y=Dt(M/Math.tan(e.fov*Math.PI/360)*e.Hh/2,v?3:2,90),S=y.toFixed(1)+(e.onE?"e":"")+(v?"":"n");if(s.cx!==S){s.cx=S;const w=Nt("cross");w.style.setProperty("--s",y.toFixed(1)+"px"),w.className=(e.onE?"e":"")+(v?"":" n")}}Nt("scope").hidden=!e.scoped;let d="";for(let x=this.hits.length-1;x>=0;x--){const M=this.hits[x];if(M.t-=t,M.t<=0){this.hits.splice(x,1);continue}const y=M.a+0,S=Math.atan2(Math.sin(y),Math.cos(y))+e.yaw;d+=`<i style="transform:rotate(${S}rad);opacity:${Math.min(1,M.t)}"></i>`}(d||s.hh)&&(Nt("hits").innerHTML=d,s.hh=d);const _=(-e.yaw*180/Math.PI%360+360)%360;if(Math.abs((s.dg??-9)-_)>.25){s.dg=_;let x="";for(let M=Math.ceil((_-52)/15)*15;M<=_+52;M+=15){const y=(M%360+360)%360,S={0:"N",45:"NE",90:"E",135:"SE",180:"S",225:"SW",270:"W",315:"NW"}[y];x+=`<span style="left:${50+(M-_)/52*50}%" class="${S?"c":""}">${S||y}</span>`}Nt("comp").innerHTML=x}if(this.zt-=t,this.zt<=0){this.zt=.07;const x=Nt("mini"),M=n.mode=="plane"?e.plane.position:e.state=="dead"&&e.spect&&e.outT>2.2?e.spect.b:n.b;this.drawMap(this.mm,x.width,x.height,M.x,M.z,n.mode=="plane"||n.mode=="fall"?560:n.mode=="car"?340:230,!1);const y=e.zone,S=Math.max(0,Math.ceil(y.t));this.set("zt",y.next?`${Math.floor(S/60)}:${String(S%60).padStart(2,"0")}`:""),this.set("zs",y.next?y.mv?"Closing now":"Closes in":"Final zone"),Nt("zone").classList.toggle("mv",y.mv);const w=n.alive&&n.mode!="plane"&&Math.hypot(n.b.x-y.x,n.b.z-y.z)>y.r;document.body.classList.toggle("outz",w),this.open=="map"&&this.big();const T=n.mode;s.md!==T&&(s.md=T,Nt("air").hidden=T!="plane",document.body.dataset.mode=T),(T=="fall"||T=="chute")&&this.set("alt",`${Math.max(0,Math.round(n.b.y-Math.max(0,e.gy(n.b.x,n.b.z))))} m`),e.state=="dead"&&e.spect&&this.set("spn",e.spect.name)}}}const Ge=i=>document.getElementById(i);let sn,ai,vn,sa,Xo=0,Do=0,To=null;const Ao=["Land away from the plane line and fewer soldiers will follow you.","Loot sits inside houses. The broken towers hold the best guns.","A backpack lets you carry far more ammo.","Crouch before you shoot. Your aim gets much steadier.","The white circle on the map is where the next safe zone will be.","Smoke hides you from the bots. Throw it before you run or heal.","Press jump at a low wall or a window to climb through.","Shots can be heard from far away. So can running feet.","Jeeps are fast, but everyone hears them coming."],Wh=()=>Ge("game");function Zu(){vn.sens/100,sn.sens=vn.sens/100,nv(vn.mute?0:Math.pow(vn.vol/100,1.4)*.95)}function Xv(){const i=navigator.deviceMemory||0,t=navigator.hardwareConcurrency||4;return matchMedia("(pointer:coarse)").matches?i&&i<6||t<6:t<=2||t<=4&&i>0&&i<=4}async function Yv(){const i=vn.g=="low"?"low":vn.g=="high"?"high":Xv()?"low":"mid",t=[...document.querySelectorAll("#load .sh")],e=t.map((r,o)=>o).sort((r,o)=>r*7%11-o*7%11),n=new Wv(Wh(),i,vn.g!="high");await n.load((r,o)=>{Ge("lbar").firstElementChild.setAttribute("style",`transform:scaleX(${r.toFixed(3)})`),Ge("ls").textContent!=o&&(Ge("ls").textContent=o),e.forEach((a,l)=>{l/e.length<r&&t[a].classList.add("in")})}),sn=n,ai=sn.hud=new qv(sn),ai.shots(),sn.resize(),Rv(Wh()),addEventListener("message",r=>{r.data&&r.data.dw=="ask"&&qs()}),Lv(Ge("hud")),addEventListener("resize",()=>sn.resize()),document.addEventListener("visibilitychange",()=>{document.body.classList.contains("ingame")&&(iv(document.hidden),document.hidden&&sn.state=="play"&&!ai.open&&ai.show("pause"))}),Ge("res1").onclick=()=>ai.close(),Ge("quit").onclick=ac,Ge("menu2").onclick=ac,Ge("spx").onclick=ac,Ge("again").onclick=()=>{hv(),Ku()},Ge("watch").onclick=()=>ai.watch();const s=(r,o,a)=>{const l=Ge(r),c=()=>{l.style.setProperty("--p",(+l.value-+l.min)/(+l.max-+l.min)*100+"%"),Ge(a).textContent=l.value};l.oninput=()=>{vn[o]=+l.value,o=="vol"&&(vn.mute=!1),c(),Zu(),sa.save()},l.sync=()=>{l.value=vn[o],c()}};s("sen","sens","seno"),s("vol2","vol","vol2o"),window.RW=sn}function Ku(){document.body.classList.remove("spec","dead","won","outz");for(const i of["sen","vol2"])Ge(i).sync();sn.start(vn.e=="easy"?2.5:vn.e=="hard"?1:1.6),$u(!0),gt.q.length=0,Po(),Ge("hud").hidden=!1,gt.touch||tl(),sn.warm(),sn.setView(vn.v=="fp",!0),sn.onView=i=>{vn.v=i?"fp":"tp",sa.save()},Do=0,cancelAnimationFrame(Xo),Xo=requestAnimationFrame(Ju)}function ac(){cancelAnimationFrame(Xo),$u(!1),qs(),ai.close(!0),Ge("end").hidden=!0,Ge("hud").hidden=!0,sn.state="idle",sn.clear(),Tc(),document.body.classList.remove("ingame","playing","spec","dead","won","outz"),sa.back()}async function jv(i,t){vn=i,sa=t,ev();const e=Ge("load");e.hidden=!1,e.classList.remove("go"),Ge("lt").textContent=Ao[Math.random()*Ao.length|0];const n=setInterval(()=>Ge("lt").textContent=Ao[Math.random()*Ao.length|0],4200);document.body.classList.add("ingame");try{To||(To=Yv()),await To}catch(s){throw To=null,clearInterval(n),s}clearInterval(n),Zu(),Ku(),await new Promise(s=>setTimeout(s,350)),e.classList.add("go"),setTimeout(()=>e.hidden=!0,750)}function Ju(i){Xo=requestAnimationFrame(Ju);const t=Do?i-Do:16;if(Do=i,window.RWstop)return;let e=Math.min(.1,t/1e3);if(Cv(),ai.open=="pause"&&sn.state!="over")for(const s of gt.q.splice(0))s=="esc"&&ai.close();else{const s=e>.034?Math.ceil(e/.034):1;for(let r=0;r<s;r++)sn.frame(e/s)}ai.update(e),sn.render(t)}export{jv as play};
