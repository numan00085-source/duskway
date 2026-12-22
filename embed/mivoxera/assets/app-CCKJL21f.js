/**
 * @license
 * Copyright 2010-2023 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Ga="160";const Mn="",Ge="srgb",Kn="srgb-linear",Ha="display-p3",To="display-p3-linear",po="linear",Le="srgb",mo="rec709",go="p3";const vl="300 es";class As{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const i=this._listeners[t];if(i!==void 0){const r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}}const sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ao=Math.PI/180,Sa=180/Math.PI;function Jn(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(sn[s&255]+sn[s>>8&255]+sn[s>>16&255]+sn[s>>24&255]+"-"+sn[t&255]+sn[t>>8&255]+"-"+sn[t>>16&15|64]+sn[t>>24&255]+"-"+sn[e&63|128]+sn[e>>8&255]+"-"+sn[e>>16&255]+sn[e>>24&255]+sn[n&255]+sn[n>>8&255]+sn[n>>16&255]+sn[n>>24&255]).toLowerCase()}function tn(s,t,e){return Math.max(t,Math.min(e,s))}function Wh(s,t){return(s%t+t)%t}function Bo(s,t,e){return(1-e)*s+e*t}function xl(s){return(s&s-1)===0&&s!==0}function wa(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function qn(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Ae(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}class Ut{constructor(t=0,e=0){Ut.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(tn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class pe{constructor(t,e,n,i,r,o,a,l,c){pe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c)}set(t,e,n,i,r,o,a,l,c){const h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],p=n[5],g=n[8],v=i[0],m=i[3],f=i[6],_=i[1],x=i[4],b=i[7],O=i[2],T=i[5],P=i[8];return r[0]=o*v+a*_+l*O,r[3]=o*m+a*x+l*T,r[6]=o*f+a*b+l*P,r[1]=c*v+h*_+u*O,r[4]=c*m+h*x+u*T,r[7]=c*f+h*b+u*P,r[2]=d*v+p*_+g*O,r[5]=d*m+p*x+g*T,r[8]=d*f+p*b+g*P,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+i*r*c-i*o*l}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,d=a*l-h*r,p=c*r-o*l,g=e*u+n*d+i*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=u*v,t[1]=(i*c-h*n)*v,t[2]=(a*n-i*o)*v,t[3]=d*v,t[4]=(h*e-i*l)*v,t[5]=(i*r-a*e)*v,t[6]=p*v,t[7]=(n*l-c*e)*v,t[8]=(o*e-n*r)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-i*c,i*l,-i*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(ko.makeScale(t,e)),this}rotate(t){return this.premultiply(ko.makeRotation(-t)),this}translate(t,e){return this.premultiply(ko.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const ko=new pe;function Vc(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function vo(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Xh(){const s=vo("canvas");return s.style.display="block",s}const _l={};function Zs(s){s in _l||(_l[s]=!0,console.warn(s))}const yl=new pe().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Ml=new pe().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),yr={[Kn]:{transfer:po,primaries:mo,toReference:s=>s,fromReference:s=>s},[Ge]:{transfer:Le,primaries:mo,toReference:s=>s.convertSRGBToLinear(),fromReference:s=>s.convertLinearToSRGB()},[To]:{transfer:po,primaries:go,toReference:s=>s.applyMatrix3(Ml),fromReference:s=>s.applyMatrix3(yl)},[Ha]:{transfer:Le,primaries:go,toReference:s=>s.convertSRGBToLinear().applyMatrix3(Ml),fromReference:s=>s.applyMatrix3(yl).convertLinearToSRGB()}},qh=new Set([Kn,To]),we={enabled:!0,_workingColorSpace:Kn,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(s){if(!qh.has(s))throw new Error(`Unsupported working color space, "${s}".`);this._workingColorSpace=s},convert:function(s,t,e){if(this.enabled===!1||t===e||!t||!e)return s;const n=yr[t].toReference,i=yr[e].fromReference;return i(n(s))},fromWorkingColorSpace:function(s,t){return this.convert(s,this._workingColorSpace,t)},toWorkingColorSpace:function(s,t){return this.convert(s,t,this._workingColorSpace)},getPrimaries:function(s){return yr[s].primaries},getTransfer:function(s){return s===Mn?po:yr[s].transfer}};function ps(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Go(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let Bi;class Wc{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Bi===void 0&&(Bi=vo("canvas")),Bi.width=t.width,Bi.height=t.height;const n=Bi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Bi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=vo("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=ps(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ps(e[n]/255)*255):e[n]=ps(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let $h=0;class Xc{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:$h++}),this.uuid=Jn(),this.data=t,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Ho(i[o].image)):r.push(Ho(i[o]))}else r=Ho(i);n.url=r}return e||(t.images[this.uuid]=n),n}}function Ho(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Wc.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Yh=0;class fn extends As{constructor(t=fn.DEFAULT_IMAGE,e=fn.DEFAULT_MAPPING,n=1001,i=1001,r=1006,o=1008,a=1023,l=1009,c=fn.DEFAULT_ANISOTROPY,h=Mn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Yh++}),this.uuid=Jn(),this.name="",this.source=new Xc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ut(0,0),this.repeat=new Ut(1,1),this.center=new Ut(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new pe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(Zs("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===3001?Ge:Mn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==300)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case 1e3:t.x=t.x-Math.floor(t.x);break;case 1001:t.x=t.x<0?0:1;break;case 1002:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case 1e3:t.y=t.y-Math.floor(t.y);break;case 1001:t.y=t.y<0?0:1;break;case 1002:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return Zs("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===Ge?3001:3e3}set encoding(t){Zs("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=t===3001?Ge:Mn}}fn.DEFAULT_IMAGE=null;fn.DEFAULT_MAPPING=300;fn.DEFAULT_ANISOTROPY=1;class Ne{constructor(t=0,e=0,n=0,i=1){Ne.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r;const l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],p=l[5],g=l[9],v=l[2],m=l[6],f=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const x=(c+1)/2,b=(p+1)/2,O=(f+1)/2,T=(h+d)/4,P=(u+v)/4,F=(g+m)/4;return x>b&&x>O?x<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(x),i=T/n,r=P/n):b>O?b<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(b),n=T/i,r=F/i):O<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(O),n=P/r,i=F/r),this.set(n,i,r,e),this}let _=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(u-v)/_,this.z=(d-h)/_,this.w=Math.acos((c+p+f-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class jh extends As{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Ne(0,0,t,e),this.scissorTest=!1,this.viewport=new Ne(0,0,t,e);const i={width:t,height:e,depth:1};n.encoding!==void 0&&(Zs("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===3001?Ge:Mn),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new fn(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(t,e,n=1){(this.width!==t||this.height!==e||this.depth!==n)&&(this.width=t,this.height=e,this.depth=n,this.texture.image.width=t,this.texture.image.height=e,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.texture=t.texture.clone(),this.texture.isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Xc(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class bn extends jh{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class qc extends fn{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Jh extends fn{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Cs{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3];const d=r[o+0],p=r[o+1],g=r[o+2],v=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=p,t[e+2]=g,t[e+3]=v;return}if(u!==v||l!==d||c!==p||h!==g){let m=1-a;const f=l*d+c*p+h*g+u*v,_=f>=0?1:-1,x=1-f*f;if(x>Number.EPSILON){const O=Math.sqrt(x),T=Math.atan2(O,f*_);m=Math.sin(m*T)/O,a=Math.sin(a*T)/O}const b=a*_;if(l=l*m+d*b,c=c*m+p*b,h=h*m+g*b,u=u*m+v*b,m===1-a){const O=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=O,c*=O,h*=O,u*=O}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,o){const a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[o],d=r[o+1],p=r[o+2],g=r[o+3];return t[e]=a*g+h*u+l*p-c*d,t[e+1]=l*g+h*d+c*u-a*p,t[e+2]=c*g+h*p+a*d-l*u,t[e+3]=h*g-a*u-l*d-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),u=a(r/2),d=l(n/2),p=l(i/2),g=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u-d*p*g;break;case"YXZ":this._x=d*h*u+c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u+d*p*g;break;case"ZXY":this._x=d*h*u-c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u-d*p*g;break;case"ZYX":this._x=d*h*u-c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u+d*p*g;break;case"YZX":this._x=d*h*u+c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u-d*p*g;break;case"XZY":this._x=d*h*u-c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u+d*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){const p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(o-i)*p}else if(n>a&&n>u){const p=2*Math.sqrt(1+n-a-u);this._w=(h-l)/p,this._x=.25*p,this._y=(i+o)/p,this._z=(r+c)/p}else if(a>u){const p=2*Math.sqrt(1+a-n-u);this._w=(r-c)/p,this._x=(i+o)/p,this._y=.25*p,this._z=(l+h)/p}else{const p=2*Math.sqrt(1+u-n-a);this._w=(o-i)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(tn(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+i*c-r*l,this._y=i*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+i*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const p=1-e;return this._w=p*o+e*this._w,this._x=p*n+e*this._x,this._y=p*i+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=Math.random(),e=Math.sqrt(1-t),n=Math.sqrt(t),i=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(e*Math.cos(i),n*Math.sin(r),n*Math.cos(r),e*Math.sin(i))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class z{constructor(t=0,e=0,n=0){z.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(bl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(bl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*i-a*n),h=2*(a*e-r*i),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=i+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Vo.copy(this).projectOnVector(t),this.sub(Vo)}reflect(t){return this.sub(Vo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(tn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=(Math.random()-.5)*2,e=Math.random()*Math.PI*2,n=Math.sqrt(1-t**2);return this.x=n*Math.cos(e),this.y=n*Math.sin(e),this.z=t,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Vo=new z,bl=new Cs;class Ii{constructor(t=new z(1/0,1/0,1/0),e=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(wn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(wn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=wn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,wn):wn.fromBufferAttribute(r,o),wn.applyMatrix4(t.matrixWorld),this.expandByPoint(wn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Mr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Mr.copy(n.boundingBox)),Mr.applyMatrix4(t.matrixWorld),this.union(Mr)}const i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,wn),wn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ds),br.subVectors(this.max,Ds),ki.subVectors(t.a,Ds),Gi.subVectors(t.b,Ds),Hi.subVectors(t.c,Ds),ti.subVectors(Gi,ki),ei.subVectors(Hi,Gi),xi.subVectors(ki,Hi);let e=[0,-ti.z,ti.y,0,-ei.z,ei.y,0,-xi.z,xi.y,ti.z,0,-ti.x,ei.z,0,-ei.x,xi.z,0,-xi.x,-ti.y,ti.x,0,-ei.y,ei.x,0,-xi.y,xi.x,0];return!Wo(e,ki,Gi,Hi,br)||(e=[1,0,0,0,1,0,0,0,1],!Wo(e,ki,Gi,Hi,br))?!1:(Sr.crossVectors(ti,ei),e=[Sr.x,Sr.y,Sr.z],Wo(e,ki,Gi,Hi,br))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,wn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(wn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Fn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Fn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Fn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Fn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Fn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Fn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Fn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Fn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Fn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Fn=[new z,new z,new z,new z,new z,new z,new z,new z],wn=new z,Mr=new Ii,ki=new z,Gi=new z,Hi=new z,ti=new z,ei=new z,xi=new z,Ds=new z,br=new z,Sr=new z,_i=new z;function Wo(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){_i.fromArray(s,r);const a=i.x*Math.abs(_i.x)+i.y*Math.abs(_i.y)+i.z*Math.abs(_i.z),l=t.dot(_i),c=e.dot(_i),h=n.dot(_i);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const Zh=new Ii,Us=new z,Xo=new z;class Ni{constructor(t=new z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Zh.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Us.subVectors(t,this.center);const e=Us.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Us,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Xo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Us.copy(t.center).add(Xo)),this.expandByPoint(Us.copy(t.center).sub(Xo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const zn=new z,qo=new z,wr=new z,ni=new z,$o=new z,Er=new z,Yo=new z;class Ao{constructor(t=new z,e=new z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,zn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=zn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(zn.copy(this.origin).addScaledVector(this.direction,e),zn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){qo.copy(t).add(e).multiplyScalar(.5),wr.copy(e).sub(t).normalize(),ni.copy(this.origin).sub(qo);const r=t.distanceTo(e)*.5,o=-this.direction.dot(wr),a=ni.dot(this.direction),l=-ni.dot(wr),c=ni.lengthSq(),h=Math.abs(1-o*o);let u,d,p,g;if(h>0)if(u=o*l-a,d=o*a-l,g=r*h,u>=0)if(d>=-g)if(d<=g){const v=1/h;u*=v,d*=v,p=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(qo).addScaledVector(wr,d),p}intersectSphere(t,e){zn.subVectors(t.center,this.origin);const n=zn.dot(this.direction),i=zn.dot(zn)-n*n,r=t.radius*t.radius;if(i>r)return null;const o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,i=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,i=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,zn)!==null}intersectTriangle(t,e,n,i,r){$o.subVectors(e,t),Er.subVectors(n,t),Yo.crossVectors($o,Er);let o=this.direction.dot(Yo),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ni.subVectors(this.origin,t);const l=a*this.direction.dot(Er.crossVectors(ni,Er));if(l<0)return null;const c=a*this.direction.dot($o.cross(ni));if(c<0||l+c>o)return null;const h=-a*ni.dot(Yo);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class _e{constructor(t,e,n,i,r,o,a,l,c,h,u,d,p,g,v,m){_e.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c,h,u,d,p,g,v,m)}set(t,e,n,i,r,o,a,l,c,h,u,d,p,g,v,m){const f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=i,f[1]=r,f[5]=o,f[9]=a,f[13]=l,f[2]=c,f[6]=h,f[10]=u,f[14]=d,f[3]=p,f[7]=g,f[11]=v,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new _e().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/Vi.setFromMatrixColumn(t,0).length(),r=1/Vi.setFromMatrixColumn(t,1).length(),o=1/Vi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const d=o*h,p=o*u,g=a*h,v=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=p+g*c,e[5]=d-v*c,e[9]=-a*l,e[2]=v-d*c,e[6]=g+p*c,e[10]=o*l}else if(t.order==="YXZ"){const d=l*h,p=l*u,g=c*h,v=c*u;e[0]=d+v*a,e[4]=g*a-p,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=p*a-g,e[6]=v+d*a,e[10]=o*l}else if(t.order==="ZXY"){const d=l*h,p=l*u,g=c*h,v=c*u;e[0]=d-v*a,e[4]=-o*u,e[8]=g+p*a,e[1]=p+g*a,e[5]=o*h,e[9]=v-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const d=o*h,p=o*u,g=a*h,v=a*u;e[0]=l*h,e[4]=g*c-p,e[8]=d*c+v,e[1]=l*u,e[5]=v*c+d,e[9]=p*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const d=o*l,p=o*c,g=a*l,v=a*c;e[0]=l*h,e[4]=v-d*u,e[8]=g*u+p,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=p*u+g,e[10]=d-v*u}else if(t.order==="XZY"){const d=o*l,p=o*c,g=a*l,v=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+v,e[5]=o*h,e[9]=p*u-g,e[2]=g*u-p,e[6]=a*h,e[10]=v*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Kh,t,Qh)}lookAt(t,e,n){const i=this.elements;return dn.subVectors(t,e),dn.lengthSq()===0&&(dn.z=1),dn.normalize(),ii.crossVectors(n,dn),ii.lengthSq()===0&&(Math.abs(n.z)===1?dn.x+=1e-4:dn.z+=1e-4,dn.normalize(),ii.crossVectors(n,dn)),ii.normalize(),Tr.crossVectors(dn,ii),i[0]=ii.x,i[4]=Tr.x,i[8]=dn.x,i[1]=ii.y,i[5]=Tr.y,i[9]=dn.y,i[2]=ii.z,i[6]=Tr.z,i[10]=dn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],p=n[13],g=n[2],v=n[6],m=n[10],f=n[14],_=n[3],x=n[7],b=n[11],O=n[15],T=i[0],P=i[4],F=i[8],y=i[12],E=i[1],$=i[5],k=i[9],it=i[13],I=i[2],B=i[6],Y=i[10],vt=i[14],pt=i[3],Mt=i[7],ft=i[11],mt=i[15];return r[0]=o*T+a*E+l*I+c*pt,r[4]=o*P+a*$+l*B+c*Mt,r[8]=o*F+a*k+l*Y+c*ft,r[12]=o*y+a*it+l*vt+c*mt,r[1]=h*T+u*E+d*I+p*pt,r[5]=h*P+u*$+d*B+p*Mt,r[9]=h*F+u*k+d*Y+p*ft,r[13]=h*y+u*it+d*vt+p*mt,r[2]=g*T+v*E+m*I+f*pt,r[6]=g*P+v*$+m*B+f*Mt,r[10]=g*F+v*k+m*Y+f*ft,r[14]=g*y+v*it+m*vt+f*mt,r[3]=_*T+x*E+b*I+O*pt,r[7]=_*P+x*$+b*B+O*Mt,r[11]=_*F+x*k+b*Y+O*ft,r[15]=_*y+x*it+b*vt+O*mt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],p=t[14],g=t[3],v=t[7],m=t[11],f=t[15];return g*(+r*l*u-i*c*u-r*a*d+n*c*d+i*a*p-n*l*p)+v*(+e*l*p-e*c*d+r*o*d-i*o*p+i*c*h-r*l*h)+m*(+e*c*u-e*a*p-r*o*u+n*o*p+r*a*h-n*c*h)+f*(-i*a*h-e*l*u+e*a*d+i*o*u-n*o*d+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],p=t[11],g=t[12],v=t[13],m=t[14],f=t[15],_=u*m*c-v*d*c+v*l*p-a*m*p-u*l*f+a*d*f,x=g*d*c-h*m*c-g*l*p+o*m*p+h*l*f-o*d*f,b=h*v*c-g*u*c+g*a*p-o*v*p-h*a*f+o*u*f,O=g*u*l-h*v*l-g*a*d+o*v*d+h*a*m-o*u*m,T=e*_+n*x+i*b+r*O;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const P=1/T;return t[0]=_*P,t[1]=(v*d*r-u*m*r-v*i*p+n*m*p+u*i*f-n*d*f)*P,t[2]=(a*m*r-v*l*r+v*i*c-n*m*c-a*i*f+n*l*f)*P,t[3]=(u*l*r-a*d*r-u*i*c+n*d*c+a*i*p-n*l*p)*P,t[4]=x*P,t[5]=(h*m*r-g*d*r+g*i*p-e*m*p-h*i*f+e*d*f)*P,t[6]=(g*l*r-o*m*r-g*i*c+e*m*c+o*i*f-e*l*f)*P,t[7]=(o*d*r-h*l*r+h*i*c-e*d*c-o*i*p+e*l*p)*P,t[8]=b*P,t[9]=(g*u*r-h*v*r-g*n*p+e*v*p+h*n*f-e*u*f)*P,t[10]=(o*v*r-g*a*r+g*n*c-e*v*c-o*n*f+e*a*f)*P,t[11]=(h*a*r-o*u*r-h*n*c+e*u*c+o*n*p-e*a*p)*P,t[12]=O*P,t[13]=(h*v*i-g*u*i+g*n*d-e*v*d-h*n*m+e*u*m)*P,t[14]=(g*a*i-o*v*i-g*n*l+e*v*l+o*n*m-e*a*m)*P,t[15]=(o*u*i-h*a*i+h*n*l-e*u*l-o*n*d+e*a*d)*P,this}scale(t){const e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,d=r*c,p=r*h,g=r*u,v=o*h,m=o*u,f=a*u,_=l*c,x=l*h,b=l*u,O=n.x,T=n.y,P=n.z;return i[0]=(1-(v+f))*O,i[1]=(p+b)*O,i[2]=(g-x)*O,i[3]=0,i[4]=(p-b)*T,i[5]=(1-(d+f))*T,i[6]=(m+_)*T,i[7]=0,i[8]=(g+x)*P,i[9]=(m-_)*P,i[10]=(1-(d+v))*P,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let r=Vi.set(i[0],i[1],i[2]).length();const o=Vi.set(i[4],i[5],i[6]).length(),a=Vi.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],En.copy(this);const c=1/r,h=1/o,u=1/a;return En.elements[0]*=c,En.elements[1]*=c,En.elements[2]*=c,En.elements[4]*=h,En.elements[5]*=h,En.elements[6]*=h,En.elements[8]*=u,En.elements[9]*=u,En.elements[10]*=u,e.setFromRotationMatrix(En),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,i,r,o,a=2e3){const l=this.elements,c=2*r/(e-t),h=2*r/(n-i),u=(e+t)/(e-t),d=(n+i)/(n-i);let p,g;if(a===2e3)p=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===2001)p=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,r,o,a=2e3){const l=this.elements,c=1/(e-t),h=1/(n-i),u=1/(o-r),d=(e+t)*c,p=(n+i)*h;let g,v;if(a===2e3)g=(o+r)*u,v=-2*u;else if(a===2001)g=r*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Vi=new z,En=new _e,Kh=new z(0,0,0),Qh=new z(1,1,1),ii=new z,Tr=new z,dn=new z,Sl=new _e,wl=new Cs;class dr{constructor(t=0,e=0,n=0,i=dr.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],p=i[10];switch(e){case"XYZ":this._y=Math.asin(tn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-tn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(tn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-tn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(tn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-tn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Sl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Sl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return wl.setFromEuler(this),this.setFromQuaternion(wl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}dr.DEFAULT_ORDER="XYZ";class Va{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let tu=0;const El=new z,Wi=new Cs,On=new _e,Ar=new z,Is=new z,eu=new z,nu=new Cs,Tl=new z(1,0,0),Al=new z(0,1,0),Cl=new z(0,0,1),iu={type:"added"},su={type:"removed"};class $e extends As{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:tu++}),this.uuid=Jn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=$e.DEFAULT_UP.clone();const t=new z,e=new dr,n=new Cs,i=new z(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new _e},normalMatrix:{value:new pe}}),this.matrix=new _e,this.matrixWorld=new _e,this.matrixAutoUpdate=$e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=$e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Va,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Wi.setFromAxisAngle(t,e),this.quaternion.multiply(Wi),this}rotateOnWorldAxis(t,e){return Wi.setFromAxisAngle(t,e),this.quaternion.premultiply(Wi),this}rotateX(t){return this.rotateOnAxis(Tl,t)}rotateY(t){return this.rotateOnAxis(Al,t)}rotateZ(t){return this.rotateOnAxis(Cl,t)}translateOnAxis(t,e){return El.copy(t).applyQuaternion(this.quaternion),this.position.add(El.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Tl,t)}translateY(t){return this.translateOnAxis(Al,t)}translateZ(t){return this.translateOnAxis(Cl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(On.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ar.copy(t):Ar.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Is.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?On.lookAt(Is,Ar,this.up):On.lookAt(Ar,Is,this.up),this.quaternion.setFromRotationMatrix(On),i&&(On.extractRotation(i.matrixWorld),Wi.setFromRotationMatrix(On),this.quaternion.premultiply(Wi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(iu)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(su)),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),On.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),On.multiply(t.parent.matrixWorld)),t.applyMatrix4(On),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Is,t,eu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Is,nu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++){const r=e[n];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){const i=this.children;for(let r=0,o=i.length;r<o;r++){const a=i[r];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxGeometryCount=this._maxGeometryCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];i.animations.push(r(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),p=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}$e.DEFAULT_UP=new z(0,1,0);$e.DEFAULT_MATRIX_AUTO_UPDATE=!0;$e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Tn=new z,Bn=new z,jo=new z,kn=new z,Xi=new z,qi=new z,Rl=new z,Jo=new z,Zo=new z,Ko=new z;let Cr=!1;class mn{constructor(t=new z,e=new z,n=new z){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Tn.subVectors(t,e),i.cross(Tn);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){Tn.subVectors(i,e),Bn.subVectors(n,e),jo.subVectors(t,e);const o=Tn.dot(Tn),a=Tn.dot(Bn),l=Tn.dot(jo),c=Bn.dot(Bn),h=Bn.dot(jo),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;const d=1/u,p=(c*l-a*h)*d,g=(o*h-a*l)*d;return r.set(1-p-g,g,p)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,kn)===null?!1:kn.x>=0&&kn.y>=0&&kn.x+kn.y<=1}static getUV(t,e,n,i,r,o,a,l){return Cr===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Cr=!0),this.getInterpolation(t,e,n,i,r,o,a,l)}static getInterpolation(t,e,n,i,r,o,a,l){return this.getBarycoord(t,e,n,i,kn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,kn.x),l.addScaledVector(o,kn.y),l.addScaledVector(a,kn.z),l)}static isFrontFacing(t,e,n,i){return Tn.subVectors(n,e),Bn.subVectors(t,e),Tn.cross(Bn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Tn.subVectors(this.c,this.b),Bn.subVectors(this.a,this.b),Tn.cross(Bn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return mn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return mn.getBarycoord(t,this.a,this.b,this.c,e)}getUV(t,e,n,i,r){return Cr===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Cr=!0),mn.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}getInterpolation(t,e,n,i,r){return mn.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return mn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return mn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,r=this.c;let o,a;Xi.subVectors(i,n),qi.subVectors(r,n),Jo.subVectors(t,n);const l=Xi.dot(Jo),c=qi.dot(Jo);if(l<=0&&c<=0)return e.copy(n);Zo.subVectors(t,i);const h=Xi.dot(Zo),u=qi.dot(Zo);if(h>=0&&u<=h)return e.copy(i);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(Xi,o);Ko.subVectors(t,r);const p=Xi.dot(Ko),g=qi.dot(Ko);if(g>=0&&p<=g)return e.copy(r);const v=p*c-l*g;if(v<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(qi,a);const m=h*g-p*u;if(m<=0&&u-h>=0&&p-g>=0)return Rl.subVectors(r,i),a=(u-h)/(u-h+(p-g)),e.copy(i).addScaledVector(Rl,a);const f=1/(m+v+d);return o=v*f,a=d*f,e.copy(n).addScaledVector(Xi,o).addScaledVector(qi,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const $c={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},si={h:0,s:0,l:0},Rr={h:0,s:0,l:0};function Qo(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class ee{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ge){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,we.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=we.workingColorSpace){return this.r=t,this.g=e,this.b=n,we.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=we.workingColorSpace){if(t=Wh(t,1),e=tn(e,0,1),n=tn(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Qo(o,r,t+1/3),this.g=Qo(o,r,t),this.b=Qo(o,r,t-1/3)}return we.toWorkingColorSpace(this,i),this}setStyle(t,e=Ge){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ge){const n=$c[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ps(t.r),this.g=ps(t.g),this.b=ps(t.b),this}copyLinearToSRGB(t){return this.r=Go(t.r),this.g=Go(t.g),this.b=Go(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ge){return we.fromWorkingColorSpace(rn.copy(this),t),Math.round(tn(rn.r*255,0,255))*65536+Math.round(tn(rn.g*255,0,255))*256+Math.round(tn(rn.b*255,0,255))}getHexString(t=Ge){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=we.workingColorSpace){we.fromWorkingColorSpace(rn.copy(this),e);const n=rn.r,i=rn.g,r=rn.b,o=Math.max(n,i,r),a=Math.min(n,i,r);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=we.workingColorSpace){return we.fromWorkingColorSpace(rn.copy(this),e),t.r=rn.r,t.g=rn.g,t.b=rn.b,t}getStyle(t=Ge){we.fromWorkingColorSpace(rn.copy(this),t);const e=rn.r,n=rn.g,i=rn.b;return t!==Ge?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(si),this.setHSL(si.h+t,si.s+e,si.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(si),t.getHSL(Rr);const n=Bo(si.h,Rr.h,e),i=Bo(si.s,Rr.s,e),r=Bo(si.l,Rr.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const rn=new ee;ee.NAMES=$c;let ru=0;class pi extends As{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ru++}),this.uuid=Jn(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ee(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==0&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==204&&(n.blendSrc=this.blendSrc),this.blendDst!==205&&(n.blendDst=this.blendDst),this.blendEquation!==100&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==7680&&(n.stencilFail=this.stencilFail),this.stencilZFail!==7680&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==7680&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(e){const r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class Sn extends pi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ee(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ve=new z,Pr=new Ut;class Ie{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=35044,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=1015,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Pr.fromBufferAttribute(this,e),Pr.applyMatrix3(t),this.setXY(e,Pr.x,Pr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.applyMatrix3(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.applyMatrix4(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.applyNormalMatrix(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.transformDirection(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=qn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ae(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=qn(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ae(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=qn(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ae(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=qn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ae(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=qn(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ae(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ae(e,this.array),n=Ae(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=Ae(e,this.array),n=Ae(n,this.array),i=Ae(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=Ae(e,this.array),n=Ae(n,this.array),i=Ae(i,this.array),r=Ae(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==35044&&(t.usage=this.usage),t}}class Yc extends Ie{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class jc extends Ie{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class ue extends Ie{constructor(t,e,n){super(new Float32Array(t),e,n)}}let ou=0;const xn=new _e,ta=new $e,$i=new z,pn=new Ii,Ns=new Ii,Je=new z;class Pe extends As{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ou++}),this.uuid=Jn(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Vc(t)?jc:Yc)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new pe().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return xn.makeRotationFromQuaternion(t),this.applyMatrix4(xn),this}rotateX(t){return xn.makeRotationX(t),this.applyMatrix4(xn),this}rotateY(t){return xn.makeRotationY(t),this.applyMatrix4(xn),this}rotateZ(t){return xn.makeRotationZ(t),this.applyMatrix4(xn),this}translate(t,e,n){return xn.makeTranslation(t,e,n),this.applyMatrix4(xn),this}scale(t,e,n){return xn.makeScale(t,e,n),this.applyMatrix4(xn),this}lookAt(t){return ta.lookAt(t),ta.updateMatrix(),this.applyMatrix4(ta.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter($i).negate(),this.translate($i.x,$i.y,$i.z),this}setFromPoints(t){const e=[];for(let n=0,i=t.length;n<i;n++){const r=t[n];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new ue(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ii);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const r=e[n];pn.setFromBufferAttribute(r),this.morphTargetsRelative?(Je.addVectors(this.boundingBox.min,pn.min),this.boundingBox.expandByPoint(Je),Je.addVectors(this.boundingBox.max,pn.max),this.boundingBox.expandByPoint(Je)):(this.boundingBox.expandByPoint(pn.min),this.boundingBox.expandByPoint(pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ni);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new z,1/0);return}if(t){const n=this.boundingSphere.center;if(pn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];Ns.setFromBufferAttribute(a),this.morphTargetsRelative?(Je.addVectors(pn.min,Ns.min),pn.expandByPoint(Je),Je.addVectors(pn.max,Ns.max),pn.expandByPoint(Je)):(pn.expandByPoint(Ns.min),pn.expandByPoint(Ns.max))}pn.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)Je.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Je));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Je.fromBufferAttribute(a,c),l&&($i.fromBufferAttribute(t,c),Je.add($i)),i=Math.max(i,n.distanceToSquared(Je))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.array,i=e.position.array,r=e.normal.array,o=e.uv.array,a=i.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ie(new Float32Array(4*a),4));const l=this.getAttribute("tangent").array,c=[],h=[];for(let E=0;E<a;E++)c[E]=new z,h[E]=new z;const u=new z,d=new z,p=new z,g=new Ut,v=new Ut,m=new Ut,f=new z,_=new z;function x(E,$,k){u.fromArray(i,E*3),d.fromArray(i,$*3),p.fromArray(i,k*3),g.fromArray(o,E*2),v.fromArray(o,$*2),m.fromArray(o,k*2),d.sub(u),p.sub(u),v.sub(g),m.sub(g);const it=1/(v.x*m.y-m.x*v.y);isFinite(it)&&(f.copy(d).multiplyScalar(m.y).addScaledVector(p,-v.y).multiplyScalar(it),_.copy(p).multiplyScalar(v.x).addScaledVector(d,-m.x).multiplyScalar(it),c[E].add(f),c[$].add(f),c[k].add(f),h[E].add(_),h[$].add(_),h[k].add(_))}let b=this.groups;b.length===0&&(b=[{start:0,count:n.length}]);for(let E=0,$=b.length;E<$;++E){const k=b[E],it=k.start,I=k.count;for(let B=it,Y=it+I;B<Y;B+=3)x(n[B+0],n[B+1],n[B+2])}const O=new z,T=new z,P=new z,F=new z;function y(E){P.fromArray(r,E*3),F.copy(P);const $=c[E];O.copy($),O.sub(P.multiplyScalar(P.dot($))).normalize(),T.crossVectors(F,$);const it=T.dot(h[E])<0?-1:1;l[E*4]=O.x,l[E*4+1]=O.y,l[E*4+2]=O.z,l[E*4+3]=it}for(let E=0,$=b.length;E<$;++E){const k=b[E],it=k.start,I=k.count;for(let B=it,Y=it+I;B<Y;B+=3)y(n[B+0]),y(n[B+1]),y(n[B+2])}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ie(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);const i=new z,r=new z,o=new z,a=new z,l=new z,c=new z,h=new z,u=new z;if(t)for(let d=0,p=t.count;d<p;d+=3){const g=t.getX(d+0),v=t.getX(d+1),m=t.getX(d+2);i.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,p=e.count;d<p;d+=3)i.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Je.fromBufferAttribute(t,e),Je.normalize(),t.setXYZ(e,Je.x,Je.y,Je.z)}toNonIndexed(){function t(a,l){const c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h);let p=0,g=0;for(let v=0,m=l.length;v<m;v++){a.isInterleavedBufferAttribute?p=l[v]*a.data.stride+a.offset:p=l[v]*h;for(let f=0;f<h;f++)d[g++]=c[p++]}return new Ie(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Pe,n=this.index.array,i=this.attributes;for(const a in i){const l=i[a],c=t(l,n);e.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){const d=c[h],p=t(d,n);l.push(p)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const i={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const p=c[u];h.push(p.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const i=t.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],u=r[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,h=o.length;c<h;c++){const u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Pl=new _e,yi=new Ao,Lr=new Ni,Ll=new z,Yi=new z,ji=new z,Ji=new z,ea=new z,Dr=new z,Ur=new Ut,Ir=new Ut,Nr=new Ut,Dl=new z,Ul=new z,Il=new z,Fr=new z,zr=new z;class re extends $e{constructor(t=new Pe,e=new Sn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const a=this.morphTargetInfluences;if(r&&a){Dr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=a[l],u=r[l];h!==0&&(ea.fromBufferAttribute(u,t),o?Dr.addScaledVector(ea,h):Dr.addScaledVector(ea.sub(e),h))}e.add(Dr)}return e}raycast(t,e){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Lr.copy(n.boundingSphere),Lr.applyMatrix4(r),yi.copy(t.ray).recast(t.near),!(Lr.containsPoint(yi.origin)===!1&&(yi.intersectSphere(Lr,Ll)===null||yi.origin.distanceToSquared(Ll)>(t.far-t.near)**2))&&(Pl.copy(r).invert(),yi.copy(t.ray).applyMatrix4(Pl),!(n.boundingBox!==null&&yi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,yi)))}_computeIntersections(t,e,n){let i;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=d.length;g<v;g++){const m=d[g],f=o[m.materialIndex],_=Math.max(m.start,p.start),x=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let b=_,O=x;b<O;b+=3){const T=a.getX(b),P=a.getX(b+1),F=a.getX(b+2);i=Or(this,f,t,n,c,h,u,T,P,F),i&&(i.faceIndex=Math.floor(b/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const g=Math.max(0,p.start),v=Math.min(a.count,p.start+p.count);for(let m=g,f=v;m<f;m+=3){const _=a.getX(m),x=a.getX(m+1),b=a.getX(m+2);i=Or(this,o,t,n,c,h,u,_,x,b),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,v=d.length;g<v;g++){const m=d[g],f=o[m.materialIndex],_=Math.max(m.start,p.start),x=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let b=_,O=x;b<O;b+=3){const T=b,P=b+1,F=b+2;i=Or(this,f,t,n,c,h,u,T,P,F),i&&(i.faceIndex=Math.floor(b/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const g=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);for(let m=g,f=v;m<f;m+=3){const _=m,x=m+1,b=m+2;i=Or(this,o,t,n,c,h,u,_,x,b),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}}function au(s,t,e,n,i,r,o,a){let l;if(t.side===1?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,t.side===0,a),l===null)return null;zr.copy(a),zr.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo(zr);return c<e.near||c>e.far?null:{distance:c,point:zr.clone(),object:s}}function Or(s,t,e,n,i,r,o,a,l,c){s.getVertexPosition(a,Yi),s.getVertexPosition(l,ji),s.getVertexPosition(c,Ji);const h=au(s,t,e,n,Yi,ji,Ji,Fr);if(h){i&&(Ur.fromBufferAttribute(i,a),Ir.fromBufferAttribute(i,l),Nr.fromBufferAttribute(i,c),h.uv=mn.getInterpolation(Fr,Yi,ji,Ji,Ur,Ir,Nr,new Ut)),r&&(Ur.fromBufferAttribute(r,a),Ir.fromBufferAttribute(r,l),Nr.fromBufferAttribute(r,c),h.uv1=mn.getInterpolation(Fr,Yi,ji,Ji,Ur,Ir,Nr,new Ut),h.uv2=h.uv1),o&&(Dl.fromBufferAttribute(o,a),Ul.fromBufferAttribute(o,l),Il.fromBufferAttribute(o,c),h.normal=mn.getInterpolation(Fr,Yi,ji,Ji,Dl,Ul,Il,new z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const u={a,b:l,c,normal:new z,materialIndex:0};mn.getNormal(Yi,ji,Ji,u.normal),h.face=u}return h}class Un extends Pe{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};const a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],h=[],u=[];let d=0,p=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,i,o,2),g("x","z","y",1,-1,t,n,-e,i,o,3),g("x","y","z",1,-1,t,e,n,i,r,4),g("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new ue(c,3)),this.setAttribute("normal",new ue(h,3)),this.setAttribute("uv",new ue(u,2));function g(v,m,f,_,x,b,O,T,P,F,y){const E=b/P,$=O/F,k=b/2,it=O/2,I=T/2,B=P+1,Y=F+1;let vt=0,pt=0;const Mt=new z;for(let ft=0;ft<Y;ft++){const mt=ft*$-it;for(let At=0;At<B;At++){const lt=At*E-k;Mt[v]=lt*_,Mt[m]=mt*x,Mt[f]=I,c.push(Mt.x,Mt.y,Mt.z),Mt[v]=0,Mt[m]=0,Mt[f]=T>0?1:-1,h.push(Mt.x,Mt.y,Mt.z),u.push(At/P),u.push(1-ft/F),vt+=1}}for(let ft=0;ft<F;ft++)for(let mt=0;mt<P;mt++){const At=d+mt+B*ft,lt=d+mt+B*(ft+1),St=d+(mt+1)+B*(ft+1),Dt=d+(mt+1)+B*ft;l.push(At,lt,Dt),l.push(lt,St,Dt),pt+=6}a.addGroup(p,pt,y),p+=pt,d+=vt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Un(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function gs(s){const t={};for(const e in s){t[e]={};for(const n in s[e]){const i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function ln(s){const t={};for(let e=0;e<s.length;e++){const n=gs(s[e]);for(const i in n)t[i]=n[i]}return t}function lu(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Jc(s){return s.getRenderTarget()===null?s.outputColorSpace:we.workingColorSpace}const vs={clone:gs,merge:ln};var cu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,hu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class qe extends pi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=cu,this.fragmentShader=hu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=gs(t.uniforms),this.uniformsGroups=lu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Zc extends $e{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new _e,this.projectionMatrix=new _e,this.projectionMatrixInverse=new _e,this.coordinateSystem=2e3}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}class un extends Zc{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Sa*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(ao*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Sa*2*Math.atan(Math.tan(ao*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(t,e,n,i,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(ao*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,e-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Zi=-90,Ki=1;class uu extends $e{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new un(Zi,Ki,t,e);i.layers=this.layers,this.add(i);const r=new un(Zi,Ki,t,e);r.layers=this.layers,this.add(r);const o=new un(Zi,Ki,t,e);o.layers=this.layers,this.add(o);const a=new un(Zi,Ki,t,e);a.layers=this.layers,this.add(a);const l=new un(Zi,Ki,t,e);l.layers=this.layers,this.add(l);const c=new un(Zi,Ki,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,r,o,a,l]=e;for(const c of e)this.remove(c);if(t===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,d,p),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Kc extends fn{constructor(t,e,n,i,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:301,super(t,e,n,i,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class fu extends bn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];e.encoding!==void 0&&(Zs("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),e.colorSpace=e.encoding===3001?Ge:Mn),this.texture=new Kc(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:1006}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Un(5,5,5),r=new qe({name:"CubemapFromEquirect",uniforms:gs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});r.uniforms.tEquirect.value=e;const o=new re(i,r),a=e.minFilter;return e.minFilter===1008&&(e.minFilter=1006),new uu(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,i){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(r)}}const na=new z,du=new z,pu=new pe;class Ti{constructor(t=new z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=na.subVectors(n,e).cross(du.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(na),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||pu.getNormalMatrix(t),i=this.coplanarPoint(na).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Mi=new Ni,Br=new z;class Wa{constructor(t=new Ti,e=new Ti,n=new Ti,i=new Ti,r=new Ti,o=new Ti){this.planes=[t,e,n,i,r,o]}set(t,e,n,i,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=2e3){const n=this.planes,i=t.elements,r=i[0],o=i[1],a=i[2],l=i[3],c=i[4],h=i[5],u=i[6],d=i[7],p=i[8],g=i[9],v=i[10],m=i[11],f=i[12],_=i[13],x=i[14],b=i[15];if(n[0].setComponents(l-r,d-c,m-p,b-f).normalize(),n[1].setComponents(l+r,d+c,m+p,b+f).normalize(),n[2].setComponents(l+o,d+h,m+g,b+_).normalize(),n[3].setComponents(l-o,d-h,m-g,b-_).normalize(),n[4].setComponents(l-a,d-u,m-v,b-x).normalize(),e===2e3)n[5].setComponents(l+a,d+u,m+v,b+x).normalize();else if(e===2001)n[5].setComponents(a,u,v,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Mi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Mi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Mi)}intersectsSprite(t){return Mi.center.set(0,0,0),Mi.radius=.7071067811865476,Mi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Mi)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(Br.x=i.normal.x>0?t.max.x:t.min.x,Br.y=i.normal.y>0?t.max.y:t.min.y,Br.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Br)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Qc(){let s=null,t=!1,e=null,n=null;function i(r,o){e(r,o),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function mu(s,t){const e=t.isWebGL2,n=new WeakMap;function i(c,h){const u=c.array,d=c.usage,p=u.byteLength,g=s.createBuffer();s.bindBuffer(h,g),s.bufferData(h,u,d),c.onUploadCallback();let v;if(u instanceof Float32Array)v=s.FLOAT;else if(u instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(e)v=s.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else v=s.UNSIGNED_SHORT;else if(u instanceof Int16Array)v=s.SHORT;else if(u instanceof Uint32Array)v=s.UNSIGNED_INT;else if(u instanceof Int32Array)v=s.INT;else if(u instanceof Int8Array)v=s.BYTE;else if(u instanceof Uint8Array)v=s.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)v=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:g,type:v,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version,size:p}}function r(c,h,u){const d=h.array,p=h._updateRange,g=h.updateRanges;if(s.bindBuffer(u,c),p.count===-1&&g.length===0&&s.bufferSubData(u,0,d),g.length!==0){for(let v=0,m=g.length;v<m;v++){const f=g[v];e?s.bufferSubData(u,f.start*d.BYTES_PER_ELEMENT,d,f.start,f.count):s.bufferSubData(u,f.start*d.BYTES_PER_ELEMENT,d.subarray(f.start,f.start+f.count))}h.clearUpdateRanges()}p.count!==-1&&(e?s.bufferSubData(u,p.offset*d.BYTES_PER_ELEMENT,d,p.offset,p.count):s.bufferSubData(u,p.offset*d.BYTES_PER_ELEMENT,d.subarray(p.offset,p.offset+p.count)),p.count=-1),h.onUploadCallback()}function o(c){return c.isInterleavedBufferAttribute&&(c=c.data),n.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);const h=n.get(c);h&&(s.deleteBuffer(h.buffer),n.delete(c))}function l(c,h){if(c.isGLBufferAttribute){const d=n.get(c);(!d||d.version<c.version)&&n.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);const u=n.get(c);if(u===void 0)n.set(c,i(c,h));else if(u.version<c.version){if(u.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(u.buffer,c,h),u.version=c.version}}return{get:o,remove:a,update:l}}class Re extends Pe{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,u=t/a,d=e/l,p=[],g=[],v=[],m=[];for(let f=0;f<h;f++){const _=f*d-o;for(let x=0;x<c;x++){const b=x*u-r;g.push(b,-_,0),v.push(0,0,1),m.push(x/a),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let _=0;_<a;_++){const x=_+c*f,b=_+c*(f+1),O=_+1+c*(f+1),T=_+1+c*f;p.push(x,b,T),p.push(b,O,T)}this.setIndex(p),this.setAttribute("position",new ue(g,3)),this.setAttribute("normal",new ue(v,3)),this.setAttribute("uv",new ue(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Re(t.width,t.height,t.widthSegments,t.heightSegments)}}var gu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,vu=`#ifdef USE_ALPHAHASH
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
#endif`,xu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,_u=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,yu=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,Mu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,bu=`#ifdef USE_AOMAP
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
#endif`,Su=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,wu=`#ifdef USE_BATCHING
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
#endif`,Eu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,Tu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Au=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Cu=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ru=`#ifdef USE_IRIDESCENCE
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
#endif`,Pu=`#ifdef USE_BUMPMAP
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
#endif`,Lu=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Du=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Uu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Iu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Nu=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Fu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,zu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,Ou=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,Bu=`#define PI 3.141592653589793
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
} // validated`,ku=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Gu=`vec3 transformedNormal = objectNormal;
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
#endif`,Hu=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Vu=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Wu=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Xu=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,qu="gl_FragColor = linearToOutputTexel( gl_FragColor );",$u=`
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
}`,Yu=`#ifdef USE_ENVMAP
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
#endif`,ju=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Ju=`#ifdef USE_ENVMAP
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
#endif`,Zu=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ku=`#ifdef USE_ENVMAP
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
#endif`,Qu=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,tf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ef=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,nf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,sf=`#ifdef USE_GRADIENTMAP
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
}`,rf=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,of=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,af=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,cf=`uniform bool receiveShadow;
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
#endif`,hf=`#ifdef USE_ENVMAP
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
#endif`,uf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ff=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,df=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,pf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,mf=`PhysicalMaterial material;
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
#endif`,gf=`struct PhysicalMaterial {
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
}`,vf=`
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
#endif`,xf=`#if defined( RE_IndirectDiffuse )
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
#endif`,_f=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,yf=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Mf=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bf=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,Sf=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,wf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ef=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Tf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Af=`#if defined( USE_POINTS_UV )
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
#endif`,Cf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Rf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Pf=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Lf=`#ifdef USE_MORPHNORMALS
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
#endif`,Df=`#ifdef USE_MORPHTARGETS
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
#endif`,Uf=`#ifdef USE_MORPHTARGETS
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
#endif`,If=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Nf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ff=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Of=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Bf=`#ifdef USE_NORMALMAP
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
#endif`,kf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Gf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Hf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Vf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Wf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Xf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,qf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,$f=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Yf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,jf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Jf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Zf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Kf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Qf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,td=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ed=`float getShadowMask() {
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
}`,nd=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,id=`#ifdef USE_SKINNING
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
#endif`,sd=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,rd=`#ifdef USE_SKINNING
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
#endif`,od=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ad=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ld=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,cd=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,hd=`#ifdef USE_TRANSMISSION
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
#endif`,ud=`#ifdef USE_TRANSMISSION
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
#endif`,fd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,md=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const gd=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,vd=`uniform sampler2D t2D;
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
}`,xd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_d=`#ifdef ENVMAP_TYPE_CUBE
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
}`,yd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Md=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bd=`#include <common>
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
}`,Sd=`#if DEPTH_PACKING == 3200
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
}`,wd=`#define DISTANCE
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
}`,Ed=`#define DISTANCE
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
}`,Td=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ad=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cd=`uniform float scale;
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
}`,Rd=`uniform vec3 diffuse;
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
}`,Pd=`#include <common>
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
}`,Ld=`uniform vec3 diffuse;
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
}`,Dd=`#define LAMBERT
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
}`,Ud=`#define LAMBERT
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
}`,Id=`#define MATCAP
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
}`,Nd=`#define MATCAP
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
}`,Fd=`#define NORMAL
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
}`,zd=`#define NORMAL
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
}`,Od=`#define PHONG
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
}`,Bd=`#define PHONG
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
}`,kd=`#define STANDARD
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
}`,Gd=`#define STANDARD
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
}`,Hd=`#define TOON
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
}`,Vd=`#define TOON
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
}`,Wd=`uniform float size;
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
}`,Xd=`uniform vec3 diffuse;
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
}`,qd=`#include <common>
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
}`,$d=`uniform vec3 color;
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
}`,Yd=`uniform float rotation;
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
}`,jd=`uniform vec3 diffuse;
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
}`,ce={alphahash_fragment:gu,alphahash_pars_fragment:vu,alphamap_fragment:xu,alphamap_pars_fragment:_u,alphatest_fragment:yu,alphatest_pars_fragment:Mu,aomap_fragment:bu,aomap_pars_fragment:Su,batching_pars_vertex:wu,batching_vertex:Eu,begin_vertex:Tu,beginnormal_vertex:Au,bsdfs:Cu,iridescence_fragment:Ru,bumpmap_pars_fragment:Pu,clipping_planes_fragment:Lu,clipping_planes_pars_fragment:Du,clipping_planes_pars_vertex:Uu,clipping_planes_vertex:Iu,color_fragment:Nu,color_pars_fragment:Fu,color_pars_vertex:zu,color_vertex:Ou,common:Bu,cube_uv_reflection_fragment:ku,defaultnormal_vertex:Gu,displacementmap_pars_vertex:Hu,displacementmap_vertex:Vu,emissivemap_fragment:Wu,emissivemap_pars_fragment:Xu,colorspace_fragment:qu,colorspace_pars_fragment:$u,envmap_fragment:Yu,envmap_common_pars_fragment:ju,envmap_pars_fragment:Ju,envmap_pars_vertex:Zu,envmap_physical_pars_fragment:hf,envmap_vertex:Ku,fog_vertex:Qu,fog_pars_vertex:tf,fog_fragment:ef,fog_pars_fragment:nf,gradientmap_pars_fragment:sf,lightmap_fragment:rf,lightmap_pars_fragment:of,lights_lambert_fragment:af,lights_lambert_pars_fragment:lf,lights_pars_begin:cf,lights_toon_fragment:uf,lights_toon_pars_fragment:ff,lights_phong_fragment:df,lights_phong_pars_fragment:pf,lights_physical_fragment:mf,lights_physical_pars_fragment:gf,lights_fragment_begin:vf,lights_fragment_maps:xf,lights_fragment_end:_f,logdepthbuf_fragment:yf,logdepthbuf_pars_fragment:Mf,logdepthbuf_pars_vertex:bf,logdepthbuf_vertex:Sf,map_fragment:wf,map_pars_fragment:Ef,map_particle_fragment:Tf,map_particle_pars_fragment:Af,metalnessmap_fragment:Cf,metalnessmap_pars_fragment:Rf,morphcolor_vertex:Pf,morphnormal_vertex:Lf,morphtarget_pars_vertex:Df,morphtarget_vertex:Uf,normal_fragment_begin:If,normal_fragment_maps:Nf,normal_pars_fragment:Ff,normal_pars_vertex:zf,normal_vertex:Of,normalmap_pars_fragment:Bf,clearcoat_normal_fragment_begin:kf,clearcoat_normal_fragment_maps:Gf,clearcoat_pars_fragment:Hf,iridescence_pars_fragment:Vf,opaque_fragment:Wf,packing:Xf,premultiplied_alpha_fragment:qf,project_vertex:$f,dithering_fragment:Yf,dithering_pars_fragment:jf,roughnessmap_fragment:Jf,roughnessmap_pars_fragment:Zf,shadowmap_pars_fragment:Kf,shadowmap_pars_vertex:Qf,shadowmap_vertex:td,shadowmask_pars_fragment:ed,skinbase_vertex:nd,skinning_pars_vertex:id,skinning_vertex:sd,skinnormal_vertex:rd,specularmap_fragment:od,specularmap_pars_fragment:ad,tonemapping_fragment:ld,tonemapping_pars_fragment:cd,transmission_fragment:hd,transmission_pars_fragment:ud,uv_pars_fragment:fd,uv_pars_vertex:dd,uv_vertex:pd,worldpos_vertex:md,background_vert:gd,background_frag:vd,backgroundCube_vert:xd,backgroundCube_frag:_d,cube_vert:yd,cube_frag:Md,depth_vert:bd,depth_frag:Sd,distanceRGBA_vert:wd,distanceRGBA_frag:Ed,equirect_vert:Td,equirect_frag:Ad,linedashed_vert:Cd,linedashed_frag:Rd,meshbasic_vert:Pd,meshbasic_frag:Ld,meshlambert_vert:Dd,meshlambert_frag:Ud,meshmatcap_vert:Id,meshmatcap_frag:Nd,meshnormal_vert:Fd,meshnormal_frag:zd,meshphong_vert:Od,meshphong_frag:Bd,meshphysical_vert:kd,meshphysical_frag:Gd,meshtoon_vert:Hd,meshtoon_frag:Vd,points_vert:Wd,points_frag:Xd,shadow_vert:qd,shadow_frag:$d,sprite_vert:Yd,sprite_frag:jd},Vt={common:{diffuse:{value:new ee(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new pe},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new pe}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new pe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new pe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new pe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new pe},normalScale:{value:new Ut(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new pe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new pe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new pe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new pe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ee(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ee(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0},uvTransform:{value:new pe}},sprite:{diffuse:{value:new ee(16777215)},opacity:{value:1},center:{value:new Ut(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new pe},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0}}},Ln={basic:{uniforms:ln([Vt.common,Vt.specularmap,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.fog]),vertexShader:ce.meshbasic_vert,fragmentShader:ce.meshbasic_frag},lambert:{uniforms:ln([Vt.common,Vt.specularmap,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.fog,Vt.lights,{emissive:{value:new ee(0)}}]),vertexShader:ce.meshlambert_vert,fragmentShader:ce.meshlambert_frag},phong:{uniforms:ln([Vt.common,Vt.specularmap,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.fog,Vt.lights,{emissive:{value:new ee(0)},specular:{value:new ee(1118481)},shininess:{value:30}}]),vertexShader:ce.meshphong_vert,fragmentShader:ce.meshphong_frag},standard:{uniforms:ln([Vt.common,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.roughnessmap,Vt.metalnessmap,Vt.fog,Vt.lights,{emissive:{value:new ee(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag},toon:{uniforms:ln([Vt.common,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.gradientmap,Vt.fog,Vt.lights,{emissive:{value:new ee(0)}}]),vertexShader:ce.meshtoon_vert,fragmentShader:ce.meshtoon_frag},matcap:{uniforms:ln([Vt.common,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.fog,{matcap:{value:null}}]),vertexShader:ce.meshmatcap_vert,fragmentShader:ce.meshmatcap_frag},points:{uniforms:ln([Vt.points,Vt.fog]),vertexShader:ce.points_vert,fragmentShader:ce.points_frag},dashed:{uniforms:ln([Vt.common,Vt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ce.linedashed_vert,fragmentShader:ce.linedashed_frag},depth:{uniforms:ln([Vt.common,Vt.displacementmap]),vertexShader:ce.depth_vert,fragmentShader:ce.depth_frag},normal:{uniforms:ln([Vt.common,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,{opacity:{value:1}}]),vertexShader:ce.meshnormal_vert,fragmentShader:ce.meshnormal_frag},sprite:{uniforms:ln([Vt.sprite,Vt.fog]),vertexShader:ce.sprite_vert,fragmentShader:ce.sprite_frag},background:{uniforms:{uvTransform:{value:new pe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ce.background_vert,fragmentShader:ce.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:ce.backgroundCube_vert,fragmentShader:ce.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ce.cube_vert,fragmentShader:ce.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ce.equirect_vert,fragmentShader:ce.equirect_frag},distanceRGBA:{uniforms:ln([Vt.common,Vt.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ce.distanceRGBA_vert,fragmentShader:ce.distanceRGBA_frag},shadow:{uniforms:ln([Vt.lights,Vt.fog,{color:{value:new ee(0)},opacity:{value:1}}]),vertexShader:ce.shadow_vert,fragmentShader:ce.shadow_frag}};Ln.physical={uniforms:ln([Ln.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new pe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new pe},clearcoatNormalScale:{value:new Ut(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new pe},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new pe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new pe},sheen:{value:0},sheenColor:{value:new ee(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new pe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new pe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new pe},transmissionSamplerSize:{value:new Ut},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new pe},attenuationDistance:{value:0},attenuationColor:{value:new ee(0)},specularColor:{value:new ee(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new pe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new pe},anisotropyVector:{value:new Ut},anisotropyMap:{value:null},anisotropyMapTransform:{value:new pe}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag};const kr={r:0,b:0,g:0};function Jd(s,t,e,n,i,r,o){const a=new ee(0);let l=r===!0?0:1,c,h,u=null,d=0,p=null;function g(m,f){let _=!1,x=f.isScene===!0?f.background:null;x&&x.isTexture&&(x=(f.backgroundBlurriness>0?e:t).get(x)),x===null?v(a,l):x&&x.isColor&&(v(x,1),_=!0);const b=s.xr.getEnvironmentBlendMode();b==="additive"?n.buffers.color.setClear(0,0,0,1,o):b==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||_)&&s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil),x&&(x.isCubeTexture||x.mapping===306)?(h===void 0&&(h=new re(new Un(1,1,1),new qe({name:"BackgroundCubeMaterial",uniforms:gs(Ln.backgroundCube.uniforms),vertexShader:Ln.backgroundCube.vertexShader,fragmentShader:Ln.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(O,T,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),h.material.uniforms.envMap.value=x,h.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=f.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=f.backgroundIntensity,h.material.toneMapped=we.getTransfer(x.colorSpace)!==Le,(u!==x||d!==x.version||p!==s.toneMapping)&&(h.material.needsUpdate=!0,u=x,d=x.version,p=s.toneMapping),h.layers.enableAll(),m.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new re(new Re(2,2),new qe({name:"BackgroundMaterial",uniforms:gs(Ln.background.uniforms),vertexShader:Ln.background.vertexShader,fragmentShader:Ln.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=f.backgroundIntensity,c.material.toneMapped=we.getTransfer(x.colorSpace)!==Le,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||d!==x.version||p!==s.toneMapping)&&(c.material.needsUpdate=!0,u=x,d=x.version,p=s.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null))}function v(m,f){m.getRGB(kr,Jc(s)),n.buffers.color.setClear(kr.r,kr.g,kr.b,f,o)}return{getClearColor:function(){return a},setClearColor:function(m,f=1){a.set(m),l=f,v(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(m){l=m,v(a,l)},render:g}}function Zd(s,t,e,n){const i=s.getParameter(s.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:t.get("OES_vertex_array_object"),o=n.isWebGL2||r!==null,a={},l=m(null);let c=l,h=!1;function u(I,B,Y,vt,pt){let Mt=!1;if(o){const ft=v(vt,Y,B);c!==ft&&(c=ft,p(c.object)),Mt=f(I,vt,Y,pt),Mt&&_(I,vt,Y,pt)}else{const ft=B.wireframe===!0;(c.geometry!==vt.id||c.program!==Y.id||c.wireframe!==ft)&&(c.geometry=vt.id,c.program=Y.id,c.wireframe=ft,Mt=!0)}pt!==null&&e.update(pt,s.ELEMENT_ARRAY_BUFFER),(Mt||h)&&(h=!1,F(I,B,Y,vt),pt!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(pt).buffer))}function d(){return n.isWebGL2?s.createVertexArray():r.createVertexArrayOES()}function p(I){return n.isWebGL2?s.bindVertexArray(I):r.bindVertexArrayOES(I)}function g(I){return n.isWebGL2?s.deleteVertexArray(I):r.deleteVertexArrayOES(I)}function v(I,B,Y){const vt=Y.wireframe===!0;let pt=a[I.id];pt===void 0&&(pt={},a[I.id]=pt);let Mt=pt[B.id];Mt===void 0&&(Mt={},pt[B.id]=Mt);let ft=Mt[vt];return ft===void 0&&(ft=m(d()),Mt[vt]=ft),ft}function m(I){const B=[],Y=[],vt=[];for(let pt=0;pt<i;pt++)B[pt]=0,Y[pt]=0,vt[pt]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:Y,attributeDivisors:vt,object:I,attributes:{},index:null}}function f(I,B,Y,vt){const pt=c.attributes,Mt=B.attributes;let ft=0;const mt=Y.getAttributes();for(const At in mt)if(mt[At].location>=0){const St=pt[At];let Dt=Mt[At];if(Dt===void 0&&(At==="instanceMatrix"&&I.instanceMatrix&&(Dt=I.instanceMatrix),At==="instanceColor"&&I.instanceColor&&(Dt=I.instanceColor)),St===void 0||St.attribute!==Dt||Dt&&St.data!==Dt.data)return!0;ft++}return c.attributesNum!==ft||c.index!==vt}function _(I,B,Y,vt){const pt={},Mt=B.attributes;let ft=0;const mt=Y.getAttributes();for(const At in mt)if(mt[At].location>=0){let St=Mt[At];St===void 0&&(At==="instanceMatrix"&&I.instanceMatrix&&(St=I.instanceMatrix),At==="instanceColor"&&I.instanceColor&&(St=I.instanceColor));const Dt={};Dt.attribute=St,St&&St.data&&(Dt.data=St.data),pt[At]=Dt,ft++}c.attributes=pt,c.attributesNum=ft,c.index=vt}function x(){const I=c.newAttributes;for(let B=0,Y=I.length;B<Y;B++)I[B]=0}function b(I){O(I,0)}function O(I,B){const Y=c.newAttributes,vt=c.enabledAttributes,pt=c.attributeDivisors;Y[I]=1,vt[I]===0&&(s.enableVertexAttribArray(I),vt[I]=1),pt[I]!==B&&((n.isWebGL2?s:t.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](I,B),pt[I]=B)}function T(){const I=c.newAttributes,B=c.enabledAttributes;for(let Y=0,vt=B.length;Y<vt;Y++)B[Y]!==I[Y]&&(s.disableVertexAttribArray(Y),B[Y]=0)}function P(I,B,Y,vt,pt,Mt,ft){ft===!0?s.vertexAttribIPointer(I,B,Y,pt,Mt):s.vertexAttribPointer(I,B,Y,vt,pt,Mt)}function F(I,B,Y,vt){if(n.isWebGL2===!1&&(I.isInstancedMesh||vt.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;x();const pt=vt.attributes,Mt=Y.getAttributes(),ft=B.defaultAttributeValues;for(const mt in Mt){const At=Mt[mt];if(At.location>=0){let lt=pt[mt];if(lt===void 0&&(mt==="instanceMatrix"&&I.instanceMatrix&&(lt=I.instanceMatrix),mt==="instanceColor"&&I.instanceColor&&(lt=I.instanceColor)),lt!==void 0){const St=lt.normalized,Dt=lt.itemSize,Ot=e.get(lt);if(Ot===void 0)continue;const Gt=Ot.buffer,qt=Ot.type,Kt=Ot.bytesPerElement,$t=n.isWebGL2===!0&&(qt===s.INT||qt===s.UNSIGNED_INT||lt.gpuType===1013);if(lt.isInterleavedBufferAttribute){const Bt=lt.data,N=Bt.stride,Ct=lt.offset;if(Bt.isInstancedInterleavedBuffer){for(let ht=0;ht<At.locationSize;ht++)O(At.location+ht,Bt.meshPerAttribute);I.isInstancedMesh!==!0&&vt._maxInstanceCount===void 0&&(vt._maxInstanceCount=Bt.meshPerAttribute*Bt.count)}else for(let ht=0;ht<At.locationSize;ht++)b(At.location+ht);s.bindBuffer(s.ARRAY_BUFFER,Gt);for(let ht=0;ht<At.locationSize;ht++)P(At.location+ht,Dt/At.locationSize,qt,St,N*Kt,(Ct+Dt/At.locationSize*ht)*Kt,$t)}else{if(lt.isInstancedBufferAttribute){for(let Bt=0;Bt<At.locationSize;Bt++)O(At.location+Bt,lt.meshPerAttribute);I.isInstancedMesh!==!0&&vt._maxInstanceCount===void 0&&(vt._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let Bt=0;Bt<At.locationSize;Bt++)b(At.location+Bt);s.bindBuffer(s.ARRAY_BUFFER,Gt);for(let Bt=0;Bt<At.locationSize;Bt++)P(At.location+Bt,Dt/At.locationSize,qt,St,Dt*Kt,Dt/At.locationSize*Bt*Kt,$t)}}else if(ft!==void 0){const St=ft[mt];if(St!==void 0)switch(St.length){case 2:s.vertexAttrib2fv(At.location,St);break;case 3:s.vertexAttrib3fv(At.location,St);break;case 4:s.vertexAttrib4fv(At.location,St);break;default:s.vertexAttrib1fv(At.location,St)}}}}T()}function y(){k();for(const I in a){const B=a[I];for(const Y in B){const vt=B[Y];for(const pt in vt)g(vt[pt].object),delete vt[pt];delete B[Y]}delete a[I]}}function E(I){if(a[I.id]===void 0)return;const B=a[I.id];for(const Y in B){const vt=B[Y];for(const pt in vt)g(vt[pt].object),delete vt[pt];delete B[Y]}delete a[I.id]}function $(I){for(const B in a){const Y=a[B];if(Y[I.id]===void 0)continue;const vt=Y[I.id];for(const pt in vt)g(vt[pt].object),delete vt[pt];delete Y[I.id]}}function k(){it(),h=!0,c!==l&&(c=l,p(c.object))}function it(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:u,reset:k,resetDefaultState:it,dispose:y,releaseStatesOfGeometry:E,releaseStatesOfProgram:$,initAttributes:x,enableAttribute:b,disableUnusedAttributes:T}}function Kd(s,t,e,n){const i=n.isWebGL2;let r;function o(h){r=h}function a(h,u){s.drawArrays(r,h,u),e.update(u,r,1)}function l(h,u,d){if(d===0)return;let p,g;if(i)p=s,g="drawArraysInstanced";else if(p=t.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",p===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[g](r,h,u,d),e.update(u,r,d)}function c(h,u,d){if(d===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<d;g++)this.render(h[g],u[g]);else{p.multiDrawArraysWEBGL(r,h,0,u,0,d);let g=0;for(let v=0;v<d;v++)g+=u[v];e.update(g,r,1)}}this.setMode=o,this.render=a,this.renderInstances=l,this.renderMultiDraw=c}function Qd(s,t,e){let n;function i(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){const P=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(P){if(P==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}const o=typeof WebGL2RenderingContext<"u"&&s.constructor.name==="WebGL2RenderingContext";let a=e.precision!==void 0?e.precision:"highp";const l=r(a);l!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",l,"instead."),a=l);const c=o||t.has("WEBGL_draw_buffers"),h=e.logarithmicDepthBuffer===!0,u=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),d=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),v=s.getParameter(s.MAX_VERTEX_ATTRIBS),m=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),f=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),x=d>0,b=o||t.has("OES_texture_float"),O=x&&b,T=o?s.getParameter(s.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:c,getMaxAnisotropy:i,getMaxPrecision:r,precision:a,logarithmicDepthBuffer:h,maxTextures:u,maxVertexTextures:d,maxTextureSize:p,maxCubemapSize:g,maxAttributes:v,maxVertexUniforms:m,maxVaryings:f,maxFragmentUniforms:_,vertexTextures:x,floatFragmentTextures:b,floatVertexTextures:O,maxSamples:T}}function tp(s){const t=this;let e=null,n=0,i=!1,r=!1;const o=new Ti,a=new pe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const p=u.length!==0||d||n!==0||i;return i=d,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,p){const g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,f=s.get(u);if(!i||g===null||g.length===0||r&&!m)r?h(null):c();else{const _=r?0:n,x=_*4;let b=f.clippingState||null;l.value=b,b=h(g,d,x,p);for(let O=0;O!==x;++O)b[O]=e[O];f.clippingState=b,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,p,g){const v=u!==null?u.length:0;let m=null;if(v!==0){if(m=l.value,g!==!0||m===null){const f=p+v*4,_=d.matrixWorldInverse;a.getNormalMatrix(_),(m===null||m.length<f)&&(m=new Float32Array(f));for(let x=0,b=p;x!==v;++x,b+=4)o.copy(u[x]).applyMatrix4(_,a),o.normal.toArray(m,b),m[b+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function ep(s){let t=new WeakMap;function e(o,a){return a===303?o.mapping=301:a===304&&(o.mapping=302),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===303||a===304)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new fu(l.height/2);return c.fromEquirectangularTexture(s,o),t.set(o,c),o.addEventListener("dispose",i),e(c.texture,o.mapping)}else return null}}return o}function i(o){const a=o.target;a.removeEventListener("dispose",i);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}class Xa extends Zc{constructor(t=-1,e=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const cs=4,Nl=[.125,.215,.35,.446,.526,.582],Ri=20,ia=new Xa,Fl=new ee;let sa=null,ra=0,oa=0;const Ai=(1+Math.sqrt(5))/2,Qi=1/Ai,zl=[new z(1,1,1),new z(-1,1,1),new z(1,1,-1),new z(-1,1,-1),new z(0,Ai,Qi),new z(0,Ai,-Qi),new z(Qi,0,Ai),new z(-Qi,0,Ai),new z(Ai,Qi,0),new z(-Ai,Qi,0)];class Ea{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){sa=this._renderer.getRenderTarget(),ra=this._renderer.getActiveCubeFace(),oa=this._renderer.getActiveMipmapLevel(),this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,i,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=kl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Bl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(sa,ra,oa),t.scissorTest=!1,Gr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===301||t.mapping===302?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),sa=this._renderer.getRenderTarget(),ra=this._renderer.getActiveCubeFace(),oa=this._renderer.getActiveMipmapLevel();const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:1006,minFilter:1006,generateMipmaps:!1,type:1016,format:1023,colorSpace:Kn,depthBuffer:!1},i=Ol(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ol(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=np(r)),this._blurMaterial=ip(r,t,e)}return i}_compileMaterial(t){const e=new re(this._lodPlanes[0],t);this._renderer.compile(e,ia)}_sceneToCubeUV(t,e,n,i){const a=new un(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Fl),h.toneMapping=0,h.autoClear=!1;const p=new Sn({name:"PMREM.Background",side:1,depthWrite:!1,depthTest:!1}),g=new re(new Un,p);let v=!1;const m=t.background;m?m.isColor&&(p.color.copy(m),t.background=null,v=!0):(p.color.copy(Fl),v=!0);for(let f=0;f<6;f++){const _=f%3;_===0?(a.up.set(0,l[f],0),a.lookAt(c[f],0,0)):_===1?(a.up.set(0,0,l[f]),a.lookAt(0,c[f],0)):(a.up.set(0,l[f],0),a.lookAt(0,0,c[f]));const x=this._cubeSize;Gr(i,_*x,f>2?x:0,x,x),h.setRenderTarget(i),v&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===301||t.mapping===302;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=kl()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Bl());const r=i?this._cubemapMaterial:this._equirectMaterial,o=new re(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const l=this._cubeSize;Gr(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,ia)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;for(let i=1;i<this._lodPlanes.length;i++){const r=Math.sqrt(this._sigmas[i]*this._sigmas[i]-this._sigmas[i-1]*this._sigmas[i-1]),o=zl[(i-1)%zl.length];this._blur(t,i-1,i,r,o)}e.autoClear=n}_blur(t,e,n,i,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",r),this._halfBlur(o,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new re(this._lodPlanes[i],c),d=c.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Ri-1),v=r/g,m=isFinite(r)?1+Math.floor(h*v):Ri;m>Ri&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ri}`);const f=[];let _=0;for(let P=0;P<Ri;++P){const F=P/v,y=Math.exp(-F*F/2);f.push(y),P===0?_+=y:P<m&&(_+=2*y)}for(let P=0;P<f.length;P++)f[P]=f[P]/_;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=f,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:x}=this;d.dTheta.value=g,d.mipInt.value=x-n;const b=this._sizeLods[i],O=3*b*(i>x-cs?i-x+cs:0),T=4*(this._cubeSize-b);Gr(e,O,T,3*b,2*b),l.setRenderTarget(e),l.render(u,ia)}}function np(s){const t=[],e=[],n=[];let i=s;const r=s-cs+1+Nl.length;for(let o=0;o<r;o++){const a=Math.pow(2,i);e.push(a);let l=1/a;o>s-cs?l=Nl[o-s+cs-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,g=6,v=3,m=2,f=1,_=new Float32Array(v*g*p),x=new Float32Array(m*g*p),b=new Float32Array(f*g*p);for(let T=0;T<p;T++){const P=T%3*2/3-1,F=T>2?0:-1,y=[P,F,0,P+2/3,F,0,P+2/3,F+1,0,P,F,0,P+2/3,F+1,0,P,F+1,0];_.set(y,v*g*T),x.set(d,m*g*T);const E=[T,T,T,T,T,T];b.set(E,f*g*T)}const O=new Pe;O.setAttribute("position",new Ie(_,v)),O.setAttribute("uv",new Ie(x,m)),O.setAttribute("faceIndex",new Ie(b,f)),t.push(O),i>cs&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Ol(s,t,e){const n=new bn(s,t,e);return n.texture.mapping=306,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Gr(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function ip(s,t,e){const n=new Float32Array(Ri),i=new z(0,1,0);return new qe({name:"SphericalGaussianBlur",defines:{n:Ri,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:qa(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function Bl(){return new qe({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:qa(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function kl(){return new qe({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:qa(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function qa(){return`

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
	`}function sp(s){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===303||l===304,h=l===301||l===302;if(c||h)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let u=t.get(a);return e===null&&(e=new Ea(s)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),t.set(a,u),u.texture}else{if(t.has(a))return t.get(a).texture;{const u=a.image;if(c&&u&&u.height>0||h&&u&&i(u)){e===null&&(e=new Ea(s));const d=c?e.fromEquirectangular(a):e.fromCubemap(a);return t.set(a,d),a.addEventListener("dispose",r),d.texture}else return null}}}return a}function i(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function rp(s){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(n){n.isWebGL2?(e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance")):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(n){const i=e(n);return i===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function op(s,t,e,n){const i={},r=new WeakMap;function o(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const g in d.attributes)t.remove(d.attributes[g]);for(const g in d.morphAttributes){const v=d.morphAttributes[g];for(let m=0,f=v.length;m<f;m++)t.remove(v[m])}d.removeEventListener("dispose",o),delete i[d.id];const p=r.get(d);p&&(t.remove(p),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return i[d.id]===!0||(d.addEventListener("dispose",o),i[d.id]=!0,e.memory.geometries++),d}function l(u){const d=u.attributes;for(const g in d)t.update(d[g],s.ARRAY_BUFFER);const p=u.morphAttributes;for(const g in p){const v=p[g];for(let m=0,f=v.length;m<f;m++)t.update(v[m],s.ARRAY_BUFFER)}}function c(u){const d=[],p=u.index,g=u.attributes.position;let v=0;if(p!==null){const _=p.array;v=p.version;for(let x=0,b=_.length;x<b;x+=3){const O=_[x+0],T=_[x+1],P=_[x+2];d.push(O,T,T,P,P,O)}}else if(g!==void 0){const _=g.array;v=g.version;for(let x=0,b=_.length/3-1;x<b;x+=3){const O=x+0,T=x+1,P=x+2;d.push(O,T,T,P,P,O)}}else return;const m=new(Vc(d)?jc:Yc)(d,1);m.version=v;const f=r.get(u);f&&t.remove(f),r.set(u,m)}function h(u){const d=r.get(u);if(d){const p=u.index;p!==null&&d.version<p.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function ap(s,t,e,n){const i=n.isWebGL2;let r;function o(p){r=p}let a,l;function c(p){a=p.type,l=p.bytesPerElement}function h(p,g){s.drawElements(r,g,a,p*l),e.update(g,r,1)}function u(p,g,v){if(v===0)return;let m,f;if(i)m=s,f="drawElementsInstanced";else if(m=t.get("ANGLE_instanced_arrays"),f="drawElementsInstancedANGLE",m===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[f](r,g,a,p*l,v),e.update(g,r,v)}function d(p,g,v){if(v===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<v;f++)this.render(p[f]/l,g[f]);else{m.multiDrawElementsWEBGL(r,g,0,a,p,0,v);let f=0;for(let _=0;_<v;_++)f+=g[_];e.update(f,r,1)}}this.setMode=o,this.setIndex=c,this.render=h,this.renderInstances=u,this.renderMultiDraw=d}function lp(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function cp(s,t){return s[0]-t[0]}function hp(s,t){return Math.abs(t[1])-Math.abs(s[1])}function up(s,t,e){const n={},i=new Float32Array(8),r=new WeakMap,o=new Ne,a=[];for(let c=0;c<8;c++)a[c]=[c,0];function l(c,h,u){const d=c.morphTargetInfluences;if(t.isWebGL2===!0){const g=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,v=g!==void 0?g.length:0;let m=r.get(h);if(m===void 0||m.count!==v){let B=function(){it.dispose(),r.delete(h),h.removeEventListener("dispose",B)};var p=B;m!==void 0&&m.texture.dispose();const x=h.morphAttributes.position!==void 0,b=h.morphAttributes.normal!==void 0,O=h.morphAttributes.color!==void 0,T=h.morphAttributes.position||[],P=h.morphAttributes.normal||[],F=h.morphAttributes.color||[];let y=0;x===!0&&(y=1),b===!0&&(y=2),O===!0&&(y=3);let E=h.attributes.position.count*y,$=1;E>t.maxTextureSize&&($=Math.ceil(E/t.maxTextureSize),E=t.maxTextureSize);const k=new Float32Array(E*$*4*v),it=new qc(k,E,$,v);it.type=1015,it.needsUpdate=!0;const I=y*4;for(let Y=0;Y<v;Y++){const vt=T[Y],pt=P[Y],Mt=F[Y],ft=E*$*4*Y;for(let mt=0;mt<vt.count;mt++){const At=mt*I;x===!0&&(o.fromBufferAttribute(vt,mt),k[ft+At+0]=o.x,k[ft+At+1]=o.y,k[ft+At+2]=o.z,k[ft+At+3]=0),b===!0&&(o.fromBufferAttribute(pt,mt),k[ft+At+4]=o.x,k[ft+At+5]=o.y,k[ft+At+6]=o.z,k[ft+At+7]=0),O===!0&&(o.fromBufferAttribute(Mt,mt),k[ft+At+8]=o.x,k[ft+At+9]=o.y,k[ft+At+10]=o.z,k[ft+At+11]=Mt.itemSize===4?o.w:1)}}m={count:v,texture:it,size:new Ut(E,$)},r.set(h,m),h.addEventListener("dispose",B)}let f=0;for(let x=0;x<d.length;x++)f+=d[x];const _=h.morphTargetsRelative?1:1-f;u.getUniforms().setValue(s,"morphTargetBaseInfluence",_),u.getUniforms().setValue(s,"morphTargetInfluences",d),u.getUniforms().setValue(s,"morphTargetsTexture",m.texture,e),u.getUniforms().setValue(s,"morphTargetsTextureSize",m.size)}else{const g=d===void 0?0:d.length;let v=n[h.id];if(v===void 0||v.length!==g){v=[];for(let b=0;b<g;b++)v[b]=[b,0];n[h.id]=v}for(let b=0;b<g;b++){const O=v[b];O[0]=b,O[1]=d[b]}v.sort(hp);for(let b=0;b<8;b++)b<g&&v[b][1]?(a[b][0]=v[b][0],a[b][1]=v[b][1]):(a[b][0]=Number.MAX_SAFE_INTEGER,a[b][1]=0);a.sort(cp);const m=h.morphAttributes.position,f=h.morphAttributes.normal;let _=0;for(let b=0;b<8;b++){const O=a[b],T=O[0],P=O[1];T!==Number.MAX_SAFE_INTEGER&&P?(m&&h.getAttribute("morphTarget"+b)!==m[T]&&h.setAttribute("morphTarget"+b,m[T]),f&&h.getAttribute("morphNormal"+b)!==f[T]&&h.setAttribute("morphNormal"+b,f[T]),i[b]=P,_+=P):(m&&h.hasAttribute("morphTarget"+b)===!0&&h.deleteAttribute("morphTarget"+b),f&&h.hasAttribute("morphNormal"+b)===!0&&h.deleteAttribute("morphNormal"+b),i[b]=0)}const x=h.morphTargetsRelative?1:1-_;u.getUniforms().setValue(s,"morphTargetBaseInfluence",x),u.getUniforms().setValue(s,"morphTargetInfluences",i)}}return{update:l}}function fp(s,t,e,n){let i=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,u=t.get(l,h);if(i.get(u)!==c&&(t.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;i.get(d)!==c&&(d.update(),i.set(d,c))}return u}function o(){i=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}class th extends fn{constructor(t,e,n,i,r,o,a,l,c,h){if(h=h!==void 0?h:1026,h!==1026&&h!==1027)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===1026&&(n=1014),n===void 0&&h===1027&&(n=1020),super(null,i,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:1003,this.minFilter=l!==void 0?l:1003,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const eh=new fn,nh=new th(1,1);nh.compareFunction=515;const ih=new qc,sh=new Jh,rh=new Kc,Gl=[],Hl=[],Vl=new Float32Array(16),Wl=new Float32Array(9),Xl=new Float32Array(4);function Rs(s,t,e){const n=s[0];if(n<=0||n>0)return s;const i=t*e;let r=Gl[i];if(r===void 0&&(r=new Float32Array(i),Gl[i]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function Ye(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function je(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function Co(s,t){let e=Hl[t];e===void 0&&(e=new Int32Array(t),Hl[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function dp(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function pp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;s.uniform2fv(this.addr,t),je(e,t)}}function mp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ye(e,t))return;s.uniform3fv(this.addr,t),je(e,t)}}function gp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;s.uniform4fv(this.addr,t),je(e,t)}}function vp(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ye(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),je(e,t)}else{if(Ye(e,n))return;Xl.set(n),s.uniformMatrix2fv(this.addr,!1,Xl),je(e,n)}}function xp(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ye(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),je(e,t)}else{if(Ye(e,n))return;Wl.set(n),s.uniformMatrix3fv(this.addr,!1,Wl),je(e,n)}}function _p(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ye(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),je(e,t)}else{if(Ye(e,n))return;Vl.set(n),s.uniformMatrix4fv(this.addr,!1,Vl),je(e,n)}}function yp(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Mp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;s.uniform2iv(this.addr,t),je(e,t)}}function bp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ye(e,t))return;s.uniform3iv(this.addr,t),je(e,t)}}function Sp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;s.uniform4iv(this.addr,t),je(e,t)}}function wp(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function Ep(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;s.uniform2uiv(this.addr,t),je(e,t)}}function Tp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ye(e,t))return;s.uniform3uiv(this.addr,t),je(e,t)}}function Ap(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;s.uniform4uiv(this.addr,t),je(e,t)}}function Cp(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);const r=this.type===s.SAMPLER_2D_SHADOW?nh:eh;e.setTexture2D(t||r,i)}function Rp(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||sh,i)}function Pp(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||rh,i)}function Lp(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||ih,i)}function Dp(s){switch(s){case 5126:return dp;case 35664:return pp;case 35665:return mp;case 35666:return gp;case 35674:return vp;case 35675:return xp;case 35676:return _p;case 5124:case 35670:return yp;case 35667:case 35671:return Mp;case 35668:case 35672:return bp;case 35669:case 35673:return Sp;case 5125:return wp;case 36294:return Ep;case 36295:return Tp;case 36296:return Ap;case 35678:case 36198:case 36298:case 36306:case 35682:return Cp;case 35679:case 36299:case 36307:return Rp;case 35680:case 36300:case 36308:case 36293:return Pp;case 36289:case 36303:case 36311:case 36292:return Lp}}function Up(s,t){s.uniform1fv(this.addr,t)}function Ip(s,t){const e=Rs(t,this.size,2);s.uniform2fv(this.addr,e)}function Np(s,t){const e=Rs(t,this.size,3);s.uniform3fv(this.addr,e)}function Fp(s,t){const e=Rs(t,this.size,4);s.uniform4fv(this.addr,e)}function zp(s,t){const e=Rs(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Op(s,t){const e=Rs(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Bp(s,t){const e=Rs(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function kp(s,t){s.uniform1iv(this.addr,t)}function Gp(s,t){s.uniform2iv(this.addr,t)}function Hp(s,t){s.uniform3iv(this.addr,t)}function Vp(s,t){s.uniform4iv(this.addr,t)}function Wp(s,t){s.uniform1uiv(this.addr,t)}function Xp(s,t){s.uniform2uiv(this.addr,t)}function qp(s,t){s.uniform3uiv(this.addr,t)}function $p(s,t){s.uniform4uiv(this.addr,t)}function Yp(s,t,e){const n=this.cache,i=t.length,r=Co(e,i);Ye(n,r)||(s.uniform1iv(this.addr,r),je(n,r));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||eh,r[o])}function jp(s,t,e){const n=this.cache,i=t.length,r=Co(e,i);Ye(n,r)||(s.uniform1iv(this.addr,r),je(n,r));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||sh,r[o])}function Jp(s,t,e){const n=this.cache,i=t.length,r=Co(e,i);Ye(n,r)||(s.uniform1iv(this.addr,r),je(n,r));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||rh,r[o])}function Zp(s,t,e){const n=this.cache,i=t.length,r=Co(e,i);Ye(n,r)||(s.uniform1iv(this.addr,r),je(n,r));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||ih,r[o])}function Kp(s){switch(s){case 5126:return Up;case 35664:return Ip;case 35665:return Np;case 35666:return Fp;case 35674:return zp;case 35675:return Op;case 35676:return Bp;case 5124:case 35670:return kp;case 35667:case 35671:return Gp;case 35668:case 35672:return Hp;case 35669:case 35673:return Vp;case 5125:return Wp;case 36294:return Xp;case 36295:return qp;case 36296:return $p;case 35678:case 36198:case 36298:case 36306:case 35682:return Yp;case 35679:case 36299:case 36307:return jp;case 35680:case 36300:case 36308:case 36293:return Jp;case 36289:case 36303:case 36311:case 36292:return Zp}}class Qp{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Dp(e.type)}}class t0{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Kp(e.type)}}class e0{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let r=0,o=i.length;r!==o;++r){const a=i[r];a.setValue(t,e[a.id],n)}}}const aa=/(\w+)(\])?(\[|\.)?/g;function ql(s,t){s.seq.push(t),s.map[t.id]=t}function n0(s,t,e){const n=s.name,i=n.length;for(aa.lastIndex=0;;){const r=aa.exec(n),o=aa.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){ql(e,c===void 0?new Qp(a,s,t):new t0(a,s,t));break}else{let u=e.map[a];u===void 0&&(u=new e0(a),ql(e,u)),e=u}}}class lo{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=t.getActiveUniform(e,i),o=t.getUniformLocation(e,r.name);n0(r,o,this)}}setValue(t,e,n,i){const r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,o=e.length;r!==o;++r){const a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,r=t.length;i!==r;++i){const o=t[i];o.id in e&&n.push(o)}return n}}function $l(s,t,e){const n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}const i0=37297;let s0=0;function r0(s,t){const e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=i;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}function o0(s){const t=we.getPrimaries(we.workingColorSpace),e=we.getPrimaries(s);let n;switch(t===e?n="":t===go&&e===mo?n="LinearDisplayP3ToLinearSRGB":t===mo&&e===go&&(n="LinearSRGBToLinearDisplayP3"),s){case Kn:case To:return[n,"LinearTransferOETF"];case Ge:case Ha:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",s),[n,"LinearTransferOETF"]}}function Yl(s,t,e){const n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";const r=/ERROR: 0:(\d+)/.exec(i);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+i+`

`+r0(s.getShaderSource(t),o)}else return i}function a0(s,t){const e=o0(t);return`vec4 ${s}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function l0(s,t){let e;switch(t){case 1:e="Linear";break;case 2:e="Reinhard";break;case 3:e="OptimizedCineon";break;case 4:e="ACESFilmic";break;case 6:e="AgX";break;case 5:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function c0(s){return[s.extensionDerivatives||s.envMapCubeUVHeight||s.bumpMap||s.normalMapTangentSpace||s.clearcoatNormalMap||s.flatShading||s.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(s.extensionFragDepth||s.logarithmicDepthBuffer)&&s.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",s.extensionDrawBuffers&&s.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(s.extensionShaderTextureLOD||s.envMap||s.transmission)&&s.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(hs).join(`
`)}function h0(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(hs).join(`
`)}function u0(s){const t=[];for(const e in s){const n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function f0(s,t){const e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(t,i),o=r.name;let a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function hs(s){return s!==""}function jl(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Jl(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const d0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ta(s){return s.replace(d0,m0)}const p0=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function m0(s,t){let e=ce[t];if(e===void 0){const n=p0.get(t);if(n!==void 0)e=ce[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Ta(e)}const g0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Zl(s){return s.replace(g0,v0)}function v0(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Kl(s){let t="precision "+s.precision+` float;
precision `+s.precision+" int;";return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function x0(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===1?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===2?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===3&&(t="SHADOWMAP_TYPE_VSM"),t}function _0(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case 301:case 302:t="ENVMAP_TYPE_CUBE";break;case 306:t="ENVMAP_TYPE_CUBE_UV";break}return t}function y0(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case 302:t="ENVMAP_MODE_REFRACTION";break}return t}function M0(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case 0:t="ENVMAP_BLENDING_MULTIPLY";break;case 1:t="ENVMAP_BLENDING_MIX";break;case 2:t="ENVMAP_BLENDING_ADD";break}return t}function b0(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function S0(s,t,e,n){const i=s.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=x0(e),c=_0(e),h=y0(e),u=M0(e),d=b0(e),p=e.isWebGL2?"":c0(e),g=h0(e),v=u0(r),m=i.createProgram();let f,_,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(hs).join(`
`),f.length>0&&(f+=`
`),_=[p,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(hs).join(`
`),_.length>0&&(_+=`
`)):(f=[Kl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(hs).join(`
`),_=[p,Kl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==0?"#define TONE_MAPPING":"",e.toneMapping!==0?ce.tonemapping_pars_fragment:"",e.toneMapping!==0?l0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ce.colorspace_pars_fragment,a0("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(hs).join(`
`)),o=Ta(o),o=jl(o,e),o=Jl(o,e),a=Ta(a),a=jl(a,e),a=Jl(a,e),o=Zl(o),a=Zl(a),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,f=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,_=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===vl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===vl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);const b=x+f+o,O=x+_+a,T=$l(i,i.VERTEX_SHADER,b),P=$l(i,i.FRAGMENT_SHADER,O);i.attachShader(m,T),i.attachShader(m,P),e.index0AttributeName!==void 0?i.bindAttribLocation(m,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(m,0,"position"),i.linkProgram(m);function F(k){if(s.debug.checkShaderErrors){const it=i.getProgramInfoLog(m).trim(),I=i.getShaderInfoLog(T).trim(),B=i.getShaderInfoLog(P).trim();let Y=!0,vt=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1)if(Y=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,m,T,P);else{const pt=Yl(i,T,"vertex"),Mt=Yl(i,P,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Program Info Log: `+it+`
`+pt+`
`+Mt)}else it!==""?console.warn("THREE.WebGLProgram: Program Info Log:",it):(I===""||B==="")&&(vt=!1);vt&&(k.diagnostics={runnable:Y,programLog:it,vertexShader:{log:I,prefix:f},fragmentShader:{log:B,prefix:_}})}i.deleteShader(T),i.deleteShader(P),y=new lo(i,m),E=f0(i,m)}let y;this.getUniforms=function(){return y===void 0&&F(this),y};let E;this.getAttributes=function(){return E===void 0&&F(this),E};let $=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return $===!1&&($=i.getProgramParameter(m,i0)),$},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=s0++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=T,this.fragmentShader=P,this}let w0=0;class E0{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new T0(t),e.set(t,n)),n}}class T0{constructor(t){this.id=w0++,this.code=t,this.usedTimes=0}}function A0(s,t,e,n,i,r,o){const a=new Va,l=new E0,c=[],h=i.isWebGL2,u=i.logarithmicDepthBuffer,d=i.vertexTextures;let p=i.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(y){return y===0?"uv":`uv${y}`}function m(y,E,$,k,it){const I=k.fog,B=it.geometry,Y=y.isMeshStandardMaterial?k.environment:null,vt=(y.isMeshStandardMaterial?e:t).get(y.envMap||Y),pt=vt&&vt.mapping===306?vt.image.height:null,Mt=g[y.type];y.precision!==null&&(p=i.getMaxPrecision(y.precision),p!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",p,"instead."));const ft=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,mt=ft!==void 0?ft.length:0;let At=0;B.morphAttributes.position!==void 0&&(At=1),B.morphAttributes.normal!==void 0&&(At=2),B.morphAttributes.color!==void 0&&(At=3);let lt,St,Dt,Ot;if(Mt){const Qt=Ln[Mt];lt=Qt.vertexShader,St=Qt.fragmentShader}else lt=y.vertexShader,St=y.fragmentShader,l.update(y),Dt=l.getVertexShaderID(y),Ot=l.getFragmentShaderID(y);const Gt=s.getRenderTarget(),qt=it.isInstancedMesh===!0,Kt=it.isBatchedMesh===!0,$t=!!y.map,Bt=!!y.matcap,N=!!vt,Ct=!!y.aoMap,ht=!!y.lightMap,dt=!!y.bumpMap,gt=!!y.normalMap,Xt=!!y.displacementMap,kt=!!y.emissiveMap,R=!!y.metalnessMap,w=!!y.roughnessMap,Z=y.anisotropy>0,_t=y.clearcoat>0,Tt=y.iridescence>0,G=y.sheen>0,j=y.transmission>0,tt=Z&&!!y.anisotropyMap,et=_t&&!!y.clearcoatMap,M=_t&&!!y.clearcoatNormalMap,C=_t&&!!y.clearcoatRoughnessMap,L=Tt&&!!y.iridescenceMap,nt=Tt&&!!y.iridescenceThicknessMap,rt=G&&!!y.sheenColorMap,xt=G&&!!y.sheenRoughnessMap,ct=!!y.specularMap,K=!!y.specularColorMap,J=!!y.specularIntensityMap,at=j&&!!y.transmissionMap,Rt=j&&!!y.thicknessMap,Ft=!!y.gradientMap,bt=!!y.alphaMap,V=y.alphaTest>0,zt=!!y.alphaHash,Ht=!!y.extensions,se=!!B.attributes.uv1,Jt=!!B.attributes.uv2,ge=!!B.attributes.uv3;let ie=0;return y.toneMapped&&(Gt===null||Gt.isXRRenderTarget===!0)&&(ie=s.toneMapping),{isWebGL2:h,shaderID:Mt,shaderType:y.type,shaderName:y.name,vertexShader:lt,fragmentShader:St,defines:y.defines,customVertexShaderID:Dt,customFragmentShaderID:Ot,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:p,batching:Kt,instancing:qt,instancingColor:qt&&it.instanceColor!==null,supportsVertexTextures:d,outputColorSpace:Gt===null?s.outputColorSpace:Gt.isXRRenderTarget===!0?Gt.texture.colorSpace:Kn,map:$t,matcap:Bt,envMap:N,envMapMode:N&&vt.mapping,envMapCubeUVHeight:pt,aoMap:Ct,lightMap:ht,bumpMap:dt,normalMap:gt,displacementMap:d&&Xt,emissiveMap:kt,normalMapObjectSpace:gt&&y.normalMapType===1,normalMapTangentSpace:gt&&y.normalMapType===0,metalnessMap:R,roughnessMap:w,anisotropy:Z,anisotropyMap:tt,clearcoat:_t,clearcoatMap:et,clearcoatNormalMap:M,clearcoatRoughnessMap:C,iridescence:Tt,iridescenceMap:L,iridescenceThicknessMap:nt,sheen:G,sheenColorMap:rt,sheenRoughnessMap:xt,specularMap:ct,specularColorMap:K,specularIntensityMap:J,transmission:j,transmissionMap:at,thicknessMap:Rt,gradientMap:Ft,opaque:y.transparent===!1&&y.blending===1,alphaMap:bt,alphaTest:V,alphaHash:zt,combine:y.combine,mapUv:$t&&v(y.map.channel),aoMapUv:Ct&&v(y.aoMap.channel),lightMapUv:ht&&v(y.lightMap.channel),bumpMapUv:dt&&v(y.bumpMap.channel),normalMapUv:gt&&v(y.normalMap.channel),displacementMapUv:Xt&&v(y.displacementMap.channel),emissiveMapUv:kt&&v(y.emissiveMap.channel),metalnessMapUv:R&&v(y.metalnessMap.channel),roughnessMapUv:w&&v(y.roughnessMap.channel),anisotropyMapUv:tt&&v(y.anisotropyMap.channel),clearcoatMapUv:et&&v(y.clearcoatMap.channel),clearcoatNormalMapUv:M&&v(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:C&&v(y.clearcoatRoughnessMap.channel),iridescenceMapUv:L&&v(y.iridescenceMap.channel),iridescenceThicknessMapUv:nt&&v(y.iridescenceThicknessMap.channel),sheenColorMapUv:rt&&v(y.sheenColorMap.channel),sheenRoughnessMapUv:xt&&v(y.sheenRoughnessMap.channel),specularMapUv:ct&&v(y.specularMap.channel),specularColorMapUv:K&&v(y.specularColorMap.channel),specularIntensityMapUv:J&&v(y.specularIntensityMap.channel),transmissionMapUv:at&&v(y.transmissionMap.channel),thicknessMapUv:Rt&&v(y.thicknessMap.channel),alphaMapUv:bt&&v(y.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(gt||Z),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,vertexUv1s:se,vertexUv2s:Jt,vertexUv3s:ge,pointsUvs:it.isPoints===!0&&!!B.attributes.uv&&($t||bt),fog:!!I,useFog:y.fog===!0,fogExp2:I&&I.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,skinning:it.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:mt,morphTextureStride:At,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:s.shadowMap.enabled&&$.length>0,shadowMapType:s.shadowMap.type,toneMapping:ie,useLegacyLights:s._useLegacyLights,decodeVideoTexture:$t&&y.map.isVideoTexture===!0&&we.getTransfer(y.map.colorSpace)===Le,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===2,flipSided:y.side===1,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionDerivatives:Ht&&y.extensions.derivatives===!0,extensionFragDepth:Ht&&y.extensions.fragDepth===!0,extensionDrawBuffers:Ht&&y.extensions.drawBuffers===!0,extensionShaderTextureLOD:Ht&&y.extensions.shaderTextureLOD===!0,extensionClipCullDistance:Ht&&y.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()}}function f(y){const E=[];if(y.shaderID?E.push(y.shaderID):(E.push(y.customVertexShaderID),E.push(y.customFragmentShaderID)),y.defines!==void 0)for(const $ in y.defines)E.push($),E.push(y.defines[$]);return y.isRawShaderMaterial===!1&&(_(E,y),x(E,y),E.push(s.outputColorSpace)),E.push(y.customProgramCacheKey),E.join()}function _(y,E){y.push(E.precision),y.push(E.outputColorSpace),y.push(E.envMapMode),y.push(E.envMapCubeUVHeight),y.push(E.mapUv),y.push(E.alphaMapUv),y.push(E.lightMapUv),y.push(E.aoMapUv),y.push(E.bumpMapUv),y.push(E.normalMapUv),y.push(E.displacementMapUv),y.push(E.emissiveMapUv),y.push(E.metalnessMapUv),y.push(E.roughnessMapUv),y.push(E.anisotropyMapUv),y.push(E.clearcoatMapUv),y.push(E.clearcoatNormalMapUv),y.push(E.clearcoatRoughnessMapUv),y.push(E.iridescenceMapUv),y.push(E.iridescenceThicknessMapUv),y.push(E.sheenColorMapUv),y.push(E.sheenRoughnessMapUv),y.push(E.specularMapUv),y.push(E.specularColorMapUv),y.push(E.specularIntensityMapUv),y.push(E.transmissionMapUv),y.push(E.thicknessMapUv),y.push(E.combine),y.push(E.fogExp2),y.push(E.sizeAttenuation),y.push(E.morphTargetsCount),y.push(E.morphAttributeCount),y.push(E.numDirLights),y.push(E.numPointLights),y.push(E.numSpotLights),y.push(E.numSpotLightMaps),y.push(E.numHemiLights),y.push(E.numRectAreaLights),y.push(E.numDirLightShadows),y.push(E.numPointLightShadows),y.push(E.numSpotLightShadows),y.push(E.numSpotLightShadowsWithMaps),y.push(E.numLightProbes),y.push(E.shadowMapType),y.push(E.toneMapping),y.push(E.numClippingPlanes),y.push(E.numClipIntersection),y.push(E.depthPacking)}function x(y,E){a.disableAll(),E.isWebGL2&&a.enable(0),E.supportsVertexTextures&&a.enable(1),E.instancing&&a.enable(2),E.instancingColor&&a.enable(3),E.matcap&&a.enable(4),E.envMap&&a.enable(5),E.normalMapObjectSpace&&a.enable(6),E.normalMapTangentSpace&&a.enable(7),E.clearcoat&&a.enable(8),E.iridescence&&a.enable(9),E.alphaTest&&a.enable(10),E.vertexColors&&a.enable(11),E.vertexAlphas&&a.enable(12),E.vertexUv1s&&a.enable(13),E.vertexUv2s&&a.enable(14),E.vertexUv3s&&a.enable(15),E.vertexTangents&&a.enable(16),E.anisotropy&&a.enable(17),E.alphaHash&&a.enable(18),E.batching&&a.enable(19),y.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.skinning&&a.enable(4),E.morphTargets&&a.enable(5),E.morphNormals&&a.enable(6),E.morphColors&&a.enable(7),E.premultipliedAlpha&&a.enable(8),E.shadowMapEnabled&&a.enable(9),E.useLegacyLights&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),y.push(a.mask)}function b(y){const E=g[y.type];let $;if(E){const k=Ln[E];$=vs.clone(k.uniforms)}else $=y.uniforms;return $}function O(y,E){let $;for(let k=0,it=c.length;k<it;k++){const I=c[k];if(I.cacheKey===E){$=I,++$.usedTimes;break}}return $===void 0&&($=new S0(s,E,y,r),c.push($)),$}function T(y){if(--y.usedTimes===0){const E=c.indexOf(y);c[E]=c[c.length-1],c.pop(),y.destroy()}}function P(y){l.remove(y)}function F(){l.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:b,acquireProgram:O,releaseProgram:T,releaseShaderCache:P,programs:c,dispose:F}}function C0(){let s=new WeakMap;function t(r){let o=s.get(r);return o===void 0&&(o={},s.set(r,o)),o}function e(r){s.delete(r)}function n(r,o,a){s.get(r)[o]=a}function i(){s=new WeakMap}return{get:t,remove:e,update:n,dispose:i}}function R0(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function Ql(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function tc(){const s=[];let t=0;const e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function o(u,d,p,g,v,m){let f=s[t];return f===void 0?(f={id:u.id,object:u,geometry:d,material:p,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},s[t]=f):(f.id=u.id,f.object=u,f.geometry=d,f.material=p,f.groupOrder=g,f.renderOrder=u.renderOrder,f.z=v,f.group=m),t++,f}function a(u,d,p,g,v,m){const f=o(u,d,p,g,v,m);p.transmission>0?n.push(f):p.transparent===!0?i.push(f):e.push(f)}function l(u,d,p,g,v,m){const f=o(u,d,p,g,v,m);p.transmission>0?n.unshift(f):p.transparent===!0?i.unshift(f):e.unshift(f)}function c(u,d){e.length>1&&e.sort(u||R0),n.length>1&&n.sort(d||Ql),i.length>1&&i.sort(d||Ql)}function h(){for(let u=t,d=s.length;u<d;u++){const p=s[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:a,unshift:l,finish:h,sort:c}}function P0(){let s=new WeakMap;function t(n,i){const r=s.get(n);let o;return r===void 0?(o=new tc,s.set(n,[o])):i>=r.length?(o=new tc,r.push(o)):o=r[i],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function L0(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new z,color:new ee};break;case"SpotLight":e={position:new z,direction:new z,color:new ee,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new z,color:new ee,distance:0,decay:0};break;case"HemisphereLight":e={direction:new z,skyColor:new ee,groundColor:new ee};break;case"RectAreaLight":e={color:new ee,position:new z,halfWidth:new z,halfHeight:new z};break}return s[t.id]=e,e}}}function D0(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ut};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ut};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ut,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let U0=0;function I0(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function N0(s,t){const e=new L0,n=D0(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)i.probe.push(new z);const r=new z,o=new _e,a=new _e;function l(h,u){let d=0,p=0,g=0;for(let k=0;k<9;k++)i.probe[k].set(0,0,0);let v=0,m=0,f=0,_=0,x=0,b=0,O=0,T=0,P=0,F=0,y=0;h.sort(I0);const E=u===!0?Math.PI:1;for(let k=0,it=h.length;k<it;k++){const I=h[k],B=I.color,Y=I.intensity,vt=I.distance,pt=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)d+=B.r*Y*E,p+=B.g*Y*E,g+=B.b*Y*E;else if(I.isLightProbe){for(let Mt=0;Mt<9;Mt++)i.probe[Mt].addScaledVector(I.sh.coefficients[Mt],Y);y++}else if(I.isDirectionalLight){const Mt=e.get(I);if(Mt.color.copy(I.color).multiplyScalar(I.intensity*E),I.castShadow){const ft=I.shadow,mt=n.get(I);mt.shadowBias=ft.bias,mt.shadowNormalBias=ft.normalBias,mt.shadowRadius=ft.radius,mt.shadowMapSize=ft.mapSize,i.directionalShadow[v]=mt,i.directionalShadowMap[v]=pt,i.directionalShadowMatrix[v]=I.shadow.matrix,b++}i.directional[v]=Mt,v++}else if(I.isSpotLight){const Mt=e.get(I);Mt.position.setFromMatrixPosition(I.matrixWorld),Mt.color.copy(B).multiplyScalar(Y*E),Mt.distance=vt,Mt.coneCos=Math.cos(I.angle),Mt.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),Mt.decay=I.decay,i.spot[f]=Mt;const ft=I.shadow;if(I.map&&(i.spotLightMap[P]=I.map,P++,ft.updateMatrices(I),I.castShadow&&F++),i.spotLightMatrix[f]=ft.matrix,I.castShadow){const mt=n.get(I);mt.shadowBias=ft.bias,mt.shadowNormalBias=ft.normalBias,mt.shadowRadius=ft.radius,mt.shadowMapSize=ft.mapSize,i.spotShadow[f]=mt,i.spotShadowMap[f]=pt,T++}f++}else if(I.isRectAreaLight){const Mt=e.get(I);Mt.color.copy(B).multiplyScalar(Y),Mt.halfWidth.set(I.width*.5,0,0),Mt.halfHeight.set(0,I.height*.5,0),i.rectArea[_]=Mt,_++}else if(I.isPointLight){const Mt=e.get(I);if(Mt.color.copy(I.color).multiplyScalar(I.intensity*E),Mt.distance=I.distance,Mt.decay=I.decay,I.castShadow){const ft=I.shadow,mt=n.get(I);mt.shadowBias=ft.bias,mt.shadowNormalBias=ft.normalBias,mt.shadowRadius=ft.radius,mt.shadowMapSize=ft.mapSize,mt.shadowCameraNear=ft.camera.near,mt.shadowCameraFar=ft.camera.far,i.pointShadow[m]=mt,i.pointShadowMap[m]=pt,i.pointShadowMatrix[m]=I.shadow.matrix,O++}i.point[m]=Mt,m++}else if(I.isHemisphereLight){const Mt=e.get(I);Mt.skyColor.copy(I.color).multiplyScalar(Y*E),Mt.groundColor.copy(I.groundColor).multiplyScalar(Y*E),i.hemi[x]=Mt,x++}}_>0&&(t.isWebGL2?s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Vt.LTC_FLOAT_1,i.rectAreaLTC2=Vt.LTC_FLOAT_2):(i.rectAreaLTC1=Vt.LTC_HALF_1,i.rectAreaLTC2=Vt.LTC_HALF_2):s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Vt.LTC_FLOAT_1,i.rectAreaLTC2=Vt.LTC_FLOAT_2):s.has("OES_texture_half_float_linear")===!0?(i.rectAreaLTC1=Vt.LTC_HALF_1,i.rectAreaLTC2=Vt.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),i.ambient[0]=d,i.ambient[1]=p,i.ambient[2]=g;const $=i.hash;($.directionalLength!==v||$.pointLength!==m||$.spotLength!==f||$.rectAreaLength!==_||$.hemiLength!==x||$.numDirectionalShadows!==b||$.numPointShadows!==O||$.numSpotShadows!==T||$.numSpotMaps!==P||$.numLightProbes!==y)&&(i.directional.length=v,i.spot.length=f,i.rectArea.length=_,i.point.length=m,i.hemi.length=x,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.pointShadow.length=O,i.pointShadowMap.length=O,i.spotShadow.length=T,i.spotShadowMap.length=T,i.directionalShadowMatrix.length=b,i.pointShadowMatrix.length=O,i.spotLightMatrix.length=T+P-F,i.spotLightMap.length=P,i.numSpotLightShadowsWithMaps=F,i.numLightProbes=y,$.directionalLength=v,$.pointLength=m,$.spotLength=f,$.rectAreaLength=_,$.hemiLength=x,$.numDirectionalShadows=b,$.numPointShadows=O,$.numSpotShadows=T,$.numSpotMaps=P,$.numLightProbes=y,i.version=U0++)}function c(h,u){let d=0,p=0,g=0,v=0,m=0;const f=u.matrixWorldInverse;for(let _=0,x=h.length;_<x;_++){const b=h[_];if(b.isDirectionalLight){const O=i.directional[d];O.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),O.direction.sub(r),O.direction.transformDirection(f),d++}else if(b.isSpotLight){const O=i.spot[g];O.position.setFromMatrixPosition(b.matrixWorld),O.position.applyMatrix4(f),O.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),O.direction.sub(r),O.direction.transformDirection(f),g++}else if(b.isRectAreaLight){const O=i.rectArea[v];O.position.setFromMatrixPosition(b.matrixWorld),O.position.applyMatrix4(f),a.identity(),o.copy(b.matrixWorld),o.premultiply(f),a.extractRotation(o),O.halfWidth.set(b.width*.5,0,0),O.halfHeight.set(0,b.height*.5,0),O.halfWidth.applyMatrix4(a),O.halfHeight.applyMatrix4(a),v++}else if(b.isPointLight){const O=i.point[p];O.position.setFromMatrixPosition(b.matrixWorld),O.position.applyMatrix4(f),p++}else if(b.isHemisphereLight){const O=i.hemi[m];O.direction.setFromMatrixPosition(b.matrixWorld),O.direction.transformDirection(f),m++}}}return{setup:l,setupView:c,state:i}}function ec(s,t){const e=new N0(s,t),n=[],i=[];function r(){n.length=0,i.length=0}function o(u){n.push(u)}function a(u){i.push(u)}function l(u){e.setup(n,u)}function c(u){e.setupView(n,u)}return{init:r,state:{lightsArray:n,shadowsArray:i,lights:e},setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function F0(s,t){let e=new WeakMap;function n(r,o=0){const a=e.get(r);let l;return a===void 0?(l=new ec(s,t),e.set(r,[l])):o>=a.length?(l=new ec(s,t),a.push(l)):l=a[o],l}function i(){e=new WeakMap}return{get:n,dispose:i}}class z0 extends pi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class O0 extends pi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const B0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,k0=`uniform sampler2D shadow_pass;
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
}`;function G0(s,t,e){let n=new Wa;const i=new Ut,r=new Ut,o=new Ne,a=new z0({depthPacking:3201}),l=new O0,c={},h=e.maxTextureSize,u={0:1,1:0,2:2},d=new qe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ut},radius:{value:4}},vertexShader:B0,fragmentShader:k0}),p=d.clone();p.defines.HORIZONTAL_PASS=1;const g=new Pe;g.setAttribute("position",new Ie(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new re(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let f=this.type;this.render=function(T,P,F){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;const y=s.getRenderTarget(),E=s.getActiveCubeFace(),$=s.getActiveMipmapLevel(),k=s.state;k.setBlending(0),k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);const it=f!==3&&this.type===3,I=f===3&&this.type!==3;for(let B=0,Y=T.length;B<Y;B++){const vt=T[B],pt=vt.shadow;if(pt===void 0){console.warn("THREE.WebGLShadowMap:",vt,"has no shadow.");continue}if(pt.autoUpdate===!1&&pt.needsUpdate===!1)continue;i.copy(pt.mapSize);const Mt=pt.getFrameExtents();if(i.multiply(Mt),r.copy(pt.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/Mt.x),i.x=r.x*Mt.x,pt.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/Mt.y),i.y=r.y*Mt.y,pt.mapSize.y=r.y)),pt.map===null||it===!0||I===!0){const mt=this.type!==3?{minFilter:1003,magFilter:1003}:{};pt.map!==null&&pt.map.dispose(),pt.map=new bn(i.x,i.y,mt),pt.map.texture.name=vt.name+".shadowMap",pt.camera.updateProjectionMatrix()}s.setRenderTarget(pt.map),s.clear();const ft=pt.getViewportCount();for(let mt=0;mt<ft;mt++){const At=pt.getViewport(mt);o.set(r.x*At.x,r.y*At.y,r.x*At.z,r.y*At.w),k.viewport(o),pt.updateMatrices(vt,mt),n=pt.getFrustum(),b(P,F,pt.camera,vt,this.type)}pt.isPointLightShadow!==!0&&this.type===3&&_(pt,F),pt.needsUpdate=!1}f=this.type,m.needsUpdate=!1,s.setRenderTarget(y,E,$)};function _(T,P){const F=t.update(v);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,p.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new bn(i.x,i.y)),d.uniforms.shadow_pass.value=T.map.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,s.setRenderTarget(T.mapPass),s.clear(),s.renderBufferDirect(P,null,F,d,v,null),p.uniforms.shadow_pass.value=T.mapPass.texture,p.uniforms.resolution.value=T.mapSize,p.uniforms.radius.value=T.radius,s.setRenderTarget(T.map),s.clear(),s.renderBufferDirect(P,null,F,p,v,null)}function x(T,P,F,y){let E=null;const $=F.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if($!==void 0)E=$;else if(E=F.isPointLight===!0?l:a,s.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0){const k=E.uuid,it=P.uuid;let I=c[k];I===void 0&&(I={},c[k]=I);let B=I[it];B===void 0&&(B=E.clone(),I[it]=B,P.addEventListener("dispose",O)),E=B}if(E.visible=P.visible,E.wireframe=P.wireframe,y===3?E.side=P.shadowSide!==null?P.shadowSide:P.side:E.side=P.shadowSide!==null?P.shadowSide:u[P.side],E.alphaMap=P.alphaMap,E.alphaTest=P.alphaTest,E.map=P.map,E.clipShadows=P.clipShadows,E.clippingPlanes=P.clippingPlanes,E.clipIntersection=P.clipIntersection,E.displacementMap=P.displacementMap,E.displacementScale=P.displacementScale,E.displacementBias=P.displacementBias,E.wireframeLinewidth=P.wireframeLinewidth,E.linewidth=P.linewidth,F.isPointLight===!0&&E.isMeshDistanceMaterial===!0){const k=s.properties.get(E);k.light=F}return E}function b(T,P,F,y,E){if(T.visible===!1)return;if(T.layers.test(P.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&E===3)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,T.matrixWorld);const it=t.update(T),I=T.material;if(Array.isArray(I)){const B=it.groups;for(let Y=0,vt=B.length;Y<vt;Y++){const pt=B[Y],Mt=I[pt.materialIndex];if(Mt&&Mt.visible){const ft=x(T,Mt,y,E);T.onBeforeShadow(s,T,P,F,it,ft,pt),s.renderBufferDirect(F,null,it,ft,T,pt),T.onAfterShadow(s,T,P,F,it,ft,pt)}}}else if(I.visible){const B=x(T,I,y,E);T.onBeforeShadow(s,T,P,F,it,B,null),s.renderBufferDirect(F,null,it,B,T,null),T.onAfterShadow(s,T,P,F,it,B,null)}}const k=T.children;for(let it=0,I=k.length;it<I;it++)b(k[it],P,F,y,E)}function O(T){T.target.removeEventListener("dispose",O);for(const F in c){const y=c[F],E=T.target.uuid;E in y&&(y[E].dispose(),delete y[E])}}}function H0(s,t,e){const n=e.isWebGL2;function i(){let V=!1;const zt=new Ne;let Ht=null;const se=new Ne(0,0,0,0);return{setMask:function(Jt){Ht!==Jt&&!V&&(s.colorMask(Jt,Jt,Jt,Jt),Ht=Jt)},setLocked:function(Jt){V=Jt},setClear:function(Jt,ge,ie,fe,Qt){Qt===!0&&(Jt*=fe,ge*=fe,ie*=fe),zt.set(Jt,ge,ie,fe),se.equals(zt)===!1&&(s.clearColor(Jt,ge,ie,fe),se.copy(zt))},reset:function(){V=!1,Ht=null,se.set(-1,0,0,0)}}}function r(){let V=!1,zt=null,Ht=null,se=null;return{setTest:function(Jt){Jt?Kt(s.DEPTH_TEST):$t(s.DEPTH_TEST)},setMask:function(Jt){zt!==Jt&&!V&&(s.depthMask(Jt),zt=Jt)},setFunc:function(Jt){if(Ht!==Jt){switch(Jt){case 0:s.depthFunc(s.NEVER);break;case 1:s.depthFunc(s.ALWAYS);break;case 2:s.depthFunc(s.LESS);break;case 3:s.depthFunc(s.LEQUAL);break;case 4:s.depthFunc(s.EQUAL);break;case 5:s.depthFunc(s.GEQUAL);break;case 6:s.depthFunc(s.GREATER);break;case 7:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Ht=Jt}},setLocked:function(Jt){V=Jt},setClear:function(Jt){se!==Jt&&(s.clearDepth(Jt),se=Jt)},reset:function(){V=!1,zt=null,Ht=null,se=null}}}function o(){let V=!1,zt=null,Ht=null,se=null,Jt=null,ge=null,ie=null,fe=null,Qt=null;return{setTest:function(he){V||(he?Kt(s.STENCIL_TEST):$t(s.STENCIL_TEST))},setMask:function(he){zt!==he&&!V&&(s.stencilMask(he),zt=he)},setFunc:function(he,U,H){(Ht!==he||se!==U||Jt!==H)&&(s.stencilFunc(he,U,H),Ht=he,se=U,Jt=H)},setOp:function(he,U,H){(ge!==he||ie!==U||fe!==H)&&(s.stencilOp(he,U,H),ge=he,ie=U,fe=H)},setLocked:function(he){V=he},setClear:function(he){Qt!==he&&(s.clearStencil(he),Qt=he)},reset:function(){V=!1,zt=null,Ht=null,se=null,Jt=null,ge=null,ie=null,fe=null,Qt=null}}}const a=new i,l=new r,c=new o,h=new WeakMap,u=new WeakMap;let d={},p={},g=new WeakMap,v=[],m=null,f=!1,_=null,x=null,b=null,O=null,T=null,P=null,F=null,y=new ee(0,0,0),E=0,$=!1,k=null,it=null,I=null,B=null,Y=null;const vt=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let pt=!1,Mt=0;const ft=s.getParameter(s.VERSION);ft.indexOf("WebGL")!==-1?(Mt=parseFloat(/^WebGL (\d)/.exec(ft)[1]),pt=Mt>=1):ft.indexOf("OpenGL ES")!==-1&&(Mt=parseFloat(/^OpenGL ES (\d)/.exec(ft)[1]),pt=Mt>=2);let mt=null,At={};const lt=s.getParameter(s.SCISSOR_BOX),St=s.getParameter(s.VIEWPORT),Dt=new Ne().fromArray(lt),Ot=new Ne().fromArray(St);function Gt(V,zt,Ht,se){const Jt=new Uint8Array(4),ge=s.createTexture();s.bindTexture(V,ge),s.texParameteri(V,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(V,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let ie=0;ie<Ht;ie++)n&&(V===s.TEXTURE_3D||V===s.TEXTURE_2D_ARRAY)?s.texImage3D(zt,0,s.RGBA,1,1,se,0,s.RGBA,s.UNSIGNED_BYTE,Jt):s.texImage2D(zt+ie,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Jt);return ge}const qt={};qt[s.TEXTURE_2D]=Gt(s.TEXTURE_2D,s.TEXTURE_2D,1),qt[s.TEXTURE_CUBE_MAP]=Gt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(qt[s.TEXTURE_2D_ARRAY]=Gt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),qt[s.TEXTURE_3D]=Gt(s.TEXTURE_3D,s.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),l.setClear(1),c.setClear(0),Kt(s.DEPTH_TEST),l.setFunc(3),kt(!1),R(1),Kt(s.CULL_FACE),gt(0);function Kt(V){d[V]!==!0&&(s.enable(V),d[V]=!0)}function $t(V){d[V]!==!1&&(s.disable(V),d[V]=!1)}function Bt(V,zt){return p[V]!==zt?(s.bindFramebuffer(V,zt),p[V]=zt,n&&(V===s.DRAW_FRAMEBUFFER&&(p[s.FRAMEBUFFER]=zt),V===s.FRAMEBUFFER&&(p[s.DRAW_FRAMEBUFFER]=zt)),!0):!1}function N(V,zt){let Ht=v,se=!1;if(V)if(Ht=g.get(zt),Ht===void 0&&(Ht=[],g.set(zt,Ht)),V.isWebGLMultipleRenderTargets){const Jt=V.texture;if(Ht.length!==Jt.length||Ht[0]!==s.COLOR_ATTACHMENT0){for(let ge=0,ie=Jt.length;ge<ie;ge++)Ht[ge]=s.COLOR_ATTACHMENT0+ge;Ht.length=Jt.length,se=!0}}else Ht[0]!==s.COLOR_ATTACHMENT0&&(Ht[0]=s.COLOR_ATTACHMENT0,se=!0);else Ht[0]!==s.BACK&&(Ht[0]=s.BACK,se=!0);se&&(e.isWebGL2?s.drawBuffers(Ht):t.get("WEBGL_draw_buffers").drawBuffersWEBGL(Ht))}function Ct(V){return m!==V?(s.useProgram(V),m=V,!0):!1}const ht={100:s.FUNC_ADD,101:s.FUNC_SUBTRACT,102:s.FUNC_REVERSE_SUBTRACT};if(n)ht[103]=s.MIN,ht[104]=s.MAX;else{const V=t.get("EXT_blend_minmax");V!==null&&(ht[103]=V.MIN_EXT,ht[104]=V.MAX_EXT)}const dt={200:s.ZERO,201:s.ONE,202:s.SRC_COLOR,204:s.SRC_ALPHA,210:s.SRC_ALPHA_SATURATE,208:s.DST_COLOR,206:s.DST_ALPHA,203:s.ONE_MINUS_SRC_COLOR,205:s.ONE_MINUS_SRC_ALPHA,209:s.ONE_MINUS_DST_COLOR,207:s.ONE_MINUS_DST_ALPHA,211:s.CONSTANT_COLOR,212:s.ONE_MINUS_CONSTANT_COLOR,213:s.CONSTANT_ALPHA,214:s.ONE_MINUS_CONSTANT_ALPHA};function gt(V,zt,Ht,se,Jt,ge,ie,fe,Qt,he){if(V===0){f===!0&&($t(s.BLEND),f=!1);return}if(f===!1&&(Kt(s.BLEND),f=!0),V!==5){if(V!==_||he!==$){if((x!==100||T!==100)&&(s.blendEquation(s.FUNC_ADD),x=100,T=100),he)switch(V){case 1:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case 2:s.blendFunc(s.ONE,s.ONE);break;case 3:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case 4:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}else switch(V){case 1:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case 2:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case 3:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case 4:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}b=null,O=null,P=null,F=null,y.set(0,0,0),E=0,_=V,$=he}return}Jt=Jt||zt,ge=ge||Ht,ie=ie||se,(zt!==x||Jt!==T)&&(s.blendEquationSeparate(ht[zt],ht[Jt]),x=zt,T=Jt),(Ht!==b||se!==O||ge!==P||ie!==F)&&(s.blendFuncSeparate(dt[Ht],dt[se],dt[ge],dt[ie]),b=Ht,O=se,P=ge,F=ie),(fe.equals(y)===!1||Qt!==E)&&(s.blendColor(fe.r,fe.g,fe.b,Qt),y.copy(fe),E=Qt),_=V,$=!1}function Xt(V,zt){V.side===2?$t(s.CULL_FACE):Kt(s.CULL_FACE);let Ht=V.side===1;zt&&(Ht=!Ht),kt(Ht),V.blending===1&&V.transparent===!1?gt(0):gt(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),l.setFunc(V.depthFunc),l.setTest(V.depthTest),l.setMask(V.depthWrite),a.setMask(V.colorWrite);const se=V.stencilWrite;c.setTest(se),se&&(c.setMask(V.stencilWriteMask),c.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),c.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),Z(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?Kt(s.SAMPLE_ALPHA_TO_COVERAGE):$t(s.SAMPLE_ALPHA_TO_COVERAGE)}function kt(V){k!==V&&(V?s.frontFace(s.CW):s.frontFace(s.CCW),k=V)}function R(V){V!==0?(Kt(s.CULL_FACE),V!==it&&(V===1?s.cullFace(s.BACK):V===2?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):$t(s.CULL_FACE),it=V}function w(V){V!==I&&(pt&&s.lineWidth(V),I=V)}function Z(V,zt,Ht){V?(Kt(s.POLYGON_OFFSET_FILL),(B!==zt||Y!==Ht)&&(s.polygonOffset(zt,Ht),B=zt,Y=Ht)):$t(s.POLYGON_OFFSET_FILL)}function _t(V){V?Kt(s.SCISSOR_TEST):$t(s.SCISSOR_TEST)}function Tt(V){V===void 0&&(V=s.TEXTURE0+vt-1),mt!==V&&(s.activeTexture(V),mt=V)}function G(V,zt,Ht){Ht===void 0&&(mt===null?Ht=s.TEXTURE0+vt-1:Ht=mt);let se=At[Ht];se===void 0&&(se={type:void 0,texture:void 0},At[Ht]=se),(se.type!==V||se.texture!==zt)&&(mt!==Ht&&(s.activeTexture(Ht),mt=Ht),s.bindTexture(V,zt||qt[V]),se.type=V,se.texture=zt)}function j(){const V=At[mt];V!==void 0&&V.type!==void 0&&(s.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function tt(){try{s.compressedTexImage2D.apply(s,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function et(){try{s.compressedTexImage3D.apply(s,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function M(){try{s.texSubImage2D.apply(s,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function C(){try{s.texSubImage3D.apply(s,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function L(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function nt(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function rt(){try{s.texStorage2D.apply(s,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function xt(){try{s.texStorage3D.apply(s,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ct(){try{s.texImage2D.apply(s,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function K(){try{s.texImage3D.apply(s,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function J(V){Dt.equals(V)===!1&&(s.scissor(V.x,V.y,V.z,V.w),Dt.copy(V))}function at(V){Ot.equals(V)===!1&&(s.viewport(V.x,V.y,V.z,V.w),Ot.copy(V))}function Rt(V,zt){let Ht=u.get(zt);Ht===void 0&&(Ht=new WeakMap,u.set(zt,Ht));let se=Ht.get(V);se===void 0&&(se=s.getUniformBlockIndex(zt,V.name),Ht.set(V,se))}function Ft(V,zt){const se=u.get(zt).get(V);h.get(zt)!==se&&(s.uniformBlockBinding(zt,se,V.__bindingPointIndex),h.set(zt,se))}function bt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),n===!0&&(s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null)),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),d={},mt=null,At={},p={},g=new WeakMap,v=[],m=null,f=!1,_=null,x=null,b=null,O=null,T=null,P=null,F=null,y=new ee(0,0,0),E=0,$=!1,k=null,it=null,I=null,B=null,Y=null,Dt.set(0,0,s.canvas.width,s.canvas.height),Ot.set(0,0,s.canvas.width,s.canvas.height),a.reset(),l.reset(),c.reset()}return{buffers:{color:a,depth:l,stencil:c},enable:Kt,disable:$t,bindFramebuffer:Bt,drawBuffers:N,useProgram:Ct,setBlending:gt,setMaterial:Xt,setFlipSided:kt,setCullFace:R,setLineWidth:w,setPolygonOffset:Z,setScissorTest:_t,activeTexture:Tt,bindTexture:G,unbindTexture:j,compressedTexImage2D:tt,compressedTexImage3D:et,texImage2D:ct,texImage3D:K,updateUBOMapping:Rt,uniformBlockBinding:Ft,texStorage2D:rt,texStorage3D:xt,texSubImage2D:M,texSubImage3D:C,compressedTexSubImage2D:L,compressedTexSubImage3D:nt,scissor:J,viewport:at,reset:bt}}function V0(s,t,e,n,i,r,o){const a=i.isWebGL2,l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap;let u;const d=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,w){return p?new OffscreenCanvas(R,w):vo("canvas")}function v(R,w,Z,_t){let Tt=1;if((R.width>_t||R.height>_t)&&(Tt=_t/Math.max(R.width,R.height)),Tt<1||w===!0)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap){const G=w?wa:Math.floor,j=G(Tt*R.width),tt=G(Tt*R.height);u===void 0&&(u=g(j,tt));const et=Z?g(j,tt):u;return et.width=j,et.height=tt,et.getContext("2d").drawImage(R,0,0,j,tt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+R.width+"x"+R.height+") to ("+j+"x"+tt+")."),et}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+R.width+"x"+R.height+")."),R;return R}function m(R){return xl(R.width)&&xl(R.height)}function f(R){return a?!1:R.wrapS!==1001||R.wrapT!==1001||R.minFilter!==1003&&R.minFilter!==1006}function _(R,w){return R.generateMipmaps&&w&&R.minFilter!==1003&&R.minFilter!==1006}function x(R){s.generateMipmap(R)}function b(R,w,Z,_t,Tt=!1){if(a===!1)return w;if(R!==null){if(s[R]!==void 0)return s[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let G=w;if(w===s.RED&&(Z===s.FLOAT&&(G=s.R32F),Z===s.HALF_FLOAT&&(G=s.R16F),Z===s.UNSIGNED_BYTE&&(G=s.R8)),w===s.RED_INTEGER&&(Z===s.UNSIGNED_BYTE&&(G=s.R8UI),Z===s.UNSIGNED_SHORT&&(G=s.R16UI),Z===s.UNSIGNED_INT&&(G=s.R32UI),Z===s.BYTE&&(G=s.R8I),Z===s.SHORT&&(G=s.R16I),Z===s.INT&&(G=s.R32I)),w===s.RG&&(Z===s.FLOAT&&(G=s.RG32F),Z===s.HALF_FLOAT&&(G=s.RG16F),Z===s.UNSIGNED_BYTE&&(G=s.RG8)),w===s.RGBA){const j=Tt?po:we.getTransfer(_t);Z===s.FLOAT&&(G=s.RGBA32F),Z===s.HALF_FLOAT&&(G=s.RGBA16F),Z===s.UNSIGNED_BYTE&&(G=j===Le?s.SRGB8_ALPHA8:s.RGBA8),Z===s.UNSIGNED_SHORT_4_4_4_4&&(G=s.RGBA4),Z===s.UNSIGNED_SHORT_5_5_5_1&&(G=s.RGB5_A1)}return(G===s.R16F||G===s.R32F||G===s.RG16F||G===s.RG32F||G===s.RGBA16F||G===s.RGBA32F)&&t.get("EXT_color_buffer_float"),G}function O(R,w,Z){return _(R,Z)===!0||R.isFramebufferTexture&&R.minFilter!==1003&&R.minFilter!==1006?Math.log2(Math.max(w.width,w.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?w.mipmaps.length:1}function T(R){return R===1003||R===1004||R===1005?s.NEAREST:s.LINEAR}function P(R){const w=R.target;w.removeEventListener("dispose",P),y(w),w.isVideoTexture&&h.delete(w)}function F(R){const w=R.target;w.removeEventListener("dispose",F),$(w)}function y(R){const w=n.get(R);if(w.__webglInit===void 0)return;const Z=R.source,_t=d.get(Z);if(_t){const Tt=_t[w.__cacheKey];Tt.usedTimes--,Tt.usedTimes===0&&E(R),Object.keys(_t).length===0&&d.delete(Z)}n.remove(R)}function E(R){const w=n.get(R);s.deleteTexture(w.__webglTexture);const Z=R.source,_t=d.get(Z);delete _t[w.__cacheKey],o.memory.textures--}function $(R){const w=R.texture,Z=n.get(R),_t=n.get(w);if(_t.__webglTexture!==void 0&&(s.deleteTexture(_t.__webglTexture),o.memory.textures--),R.depthTexture&&R.depthTexture.dispose(),R.isWebGLCubeRenderTarget)for(let Tt=0;Tt<6;Tt++){if(Array.isArray(Z.__webglFramebuffer[Tt]))for(let G=0;G<Z.__webglFramebuffer[Tt].length;G++)s.deleteFramebuffer(Z.__webglFramebuffer[Tt][G]);else s.deleteFramebuffer(Z.__webglFramebuffer[Tt]);Z.__webglDepthbuffer&&s.deleteRenderbuffer(Z.__webglDepthbuffer[Tt])}else{if(Array.isArray(Z.__webglFramebuffer))for(let Tt=0;Tt<Z.__webglFramebuffer.length;Tt++)s.deleteFramebuffer(Z.__webglFramebuffer[Tt]);else s.deleteFramebuffer(Z.__webglFramebuffer);if(Z.__webglDepthbuffer&&s.deleteRenderbuffer(Z.__webglDepthbuffer),Z.__webglMultisampledFramebuffer&&s.deleteFramebuffer(Z.__webglMultisampledFramebuffer),Z.__webglColorRenderbuffer)for(let Tt=0;Tt<Z.__webglColorRenderbuffer.length;Tt++)Z.__webglColorRenderbuffer[Tt]&&s.deleteRenderbuffer(Z.__webglColorRenderbuffer[Tt]);Z.__webglDepthRenderbuffer&&s.deleteRenderbuffer(Z.__webglDepthRenderbuffer)}if(R.isWebGLMultipleRenderTargets)for(let Tt=0,G=w.length;Tt<G;Tt++){const j=n.get(w[Tt]);j.__webglTexture&&(s.deleteTexture(j.__webglTexture),o.memory.textures--),n.remove(w[Tt])}n.remove(w),n.remove(R)}let k=0;function it(){k=0}function I(){const R=k;return R>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+i.maxTextures),k+=1,R}function B(R){const w=[];return w.push(R.wrapS),w.push(R.wrapT),w.push(R.wrapR||0),w.push(R.magFilter),w.push(R.minFilter),w.push(R.anisotropy),w.push(R.internalFormat),w.push(R.format),w.push(R.type),w.push(R.generateMipmaps),w.push(R.premultiplyAlpha),w.push(R.flipY),w.push(R.unpackAlignment),w.push(R.colorSpace),w.join()}function Y(R,w){const Z=n.get(R);if(R.isVideoTexture&&Xt(R),R.isRenderTargetTexture===!1&&R.version>0&&Z.__version!==R.version){const _t=R.image;if(_t===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(_t.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Dt(Z,R,w);return}}e.bindTexture(s.TEXTURE_2D,Z.__webglTexture,s.TEXTURE0+w)}function vt(R,w){const Z=n.get(R);if(R.version>0&&Z.__version!==R.version){Dt(Z,R,w);return}e.bindTexture(s.TEXTURE_2D_ARRAY,Z.__webglTexture,s.TEXTURE0+w)}function pt(R,w){const Z=n.get(R);if(R.version>0&&Z.__version!==R.version){Dt(Z,R,w);return}e.bindTexture(s.TEXTURE_3D,Z.__webglTexture,s.TEXTURE0+w)}function Mt(R,w){const Z=n.get(R);if(R.version>0&&Z.__version!==R.version){Ot(Z,R,w);return}e.bindTexture(s.TEXTURE_CUBE_MAP,Z.__webglTexture,s.TEXTURE0+w)}const ft={1e3:s.REPEAT,1001:s.CLAMP_TO_EDGE,1002:s.MIRRORED_REPEAT},mt={1003:s.NEAREST,1004:s.NEAREST_MIPMAP_NEAREST,1005:s.NEAREST_MIPMAP_LINEAR,1006:s.LINEAR,1007:s.LINEAR_MIPMAP_NEAREST,1008:s.LINEAR_MIPMAP_LINEAR},At={512:s.NEVER,519:s.ALWAYS,513:s.LESS,515:s.LEQUAL,514:s.EQUAL,518:s.GEQUAL,516:s.GREATER,517:s.NOTEQUAL};function lt(R,w,Z){if(Z?(s.texParameteri(R,s.TEXTURE_WRAP_S,ft[w.wrapS]),s.texParameteri(R,s.TEXTURE_WRAP_T,ft[w.wrapT]),(R===s.TEXTURE_3D||R===s.TEXTURE_2D_ARRAY)&&s.texParameteri(R,s.TEXTURE_WRAP_R,ft[w.wrapR]),s.texParameteri(R,s.TEXTURE_MAG_FILTER,mt[w.magFilter]),s.texParameteri(R,s.TEXTURE_MIN_FILTER,mt[w.minFilter])):(s.texParameteri(R,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(R,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE),(R===s.TEXTURE_3D||R===s.TEXTURE_2D_ARRAY)&&s.texParameteri(R,s.TEXTURE_WRAP_R,s.CLAMP_TO_EDGE),(w.wrapS!==1001||w.wrapT!==1001)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),s.texParameteri(R,s.TEXTURE_MAG_FILTER,T(w.magFilter)),s.texParameteri(R,s.TEXTURE_MIN_FILTER,T(w.minFilter)),w.minFilter!==1003&&w.minFilter!==1006&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),w.compareFunction&&(s.texParameteri(R,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(R,s.TEXTURE_COMPARE_FUNC,At[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){const _t=t.get("EXT_texture_filter_anisotropic");if(w.magFilter===1003||w.minFilter!==1005&&w.minFilter!==1008||w.type===1015&&t.has("OES_texture_float_linear")===!1||a===!1&&w.type===1016&&t.has("OES_texture_half_float_linear")===!1)return;(w.anisotropy>1||n.get(w).__currentAnisotropy)&&(s.texParameterf(R,_t.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,i.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy)}}function St(R,w){let Z=!1;R.__webglInit===void 0&&(R.__webglInit=!0,w.addEventListener("dispose",P));const _t=w.source;let Tt=d.get(_t);Tt===void 0&&(Tt={},d.set(_t,Tt));const G=B(w);if(G!==R.__cacheKey){Tt[G]===void 0&&(Tt[G]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,Z=!0),Tt[G].usedTimes++;const j=Tt[R.__cacheKey];j!==void 0&&(Tt[R.__cacheKey].usedTimes--,j.usedTimes===0&&E(w)),R.__cacheKey=G,R.__webglTexture=Tt[G].texture}return Z}function Dt(R,w,Z){let _t=s.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(_t=s.TEXTURE_2D_ARRAY),w.isData3DTexture&&(_t=s.TEXTURE_3D);const Tt=St(R,w),G=w.source;e.bindTexture(_t,R.__webglTexture,s.TEXTURE0+Z);const j=n.get(G);if(G.version!==j.__version||Tt===!0){e.activeTexture(s.TEXTURE0+Z);const tt=we.getPrimaries(we.workingColorSpace),et=w.colorSpace===Mn?null:we.getPrimaries(w.colorSpace),M=w.colorSpace===Mn||tt===et?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,M);const C=f(w)&&m(w.image)===!1;let L=v(w.image,C,!1,i.maxTextureSize);L=kt(w,L);const nt=m(L)||a,rt=r.convert(w.format,w.colorSpace);let xt=r.convert(w.type),ct=b(w.internalFormat,rt,xt,w.colorSpace,w.isVideoTexture);lt(_t,w,nt);let K;const J=w.mipmaps,at=a&&w.isVideoTexture!==!0&&ct!==36196,Rt=j.__version===void 0||Tt===!0,Ft=O(w,L,nt);if(w.isDepthTexture)ct=s.DEPTH_COMPONENT,a?w.type===1015?ct=s.DEPTH_COMPONENT32F:w.type===1014?ct=s.DEPTH_COMPONENT24:w.type===1020?ct=s.DEPTH24_STENCIL8:ct=s.DEPTH_COMPONENT16:w.type===1015&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),w.format===1026&&ct===s.DEPTH_COMPONENT&&w.type!==1012&&w.type!==1014&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),w.type=1014,xt=r.convert(w.type)),w.format===1027&&ct===s.DEPTH_COMPONENT&&(ct=s.DEPTH_STENCIL,w.type!==1020&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),w.type=1020,xt=r.convert(w.type))),Rt&&(at?e.texStorage2D(s.TEXTURE_2D,1,ct,L.width,L.height):e.texImage2D(s.TEXTURE_2D,0,ct,L.width,L.height,0,rt,xt,null));else if(w.isDataTexture)if(J.length>0&&nt){at&&Rt&&e.texStorage2D(s.TEXTURE_2D,Ft,ct,J[0].width,J[0].height);for(let bt=0,V=J.length;bt<V;bt++)K=J[bt],at?e.texSubImage2D(s.TEXTURE_2D,bt,0,0,K.width,K.height,rt,xt,K.data):e.texImage2D(s.TEXTURE_2D,bt,ct,K.width,K.height,0,rt,xt,K.data);w.generateMipmaps=!1}else at?(Rt&&e.texStorage2D(s.TEXTURE_2D,Ft,ct,L.width,L.height),e.texSubImage2D(s.TEXTURE_2D,0,0,0,L.width,L.height,rt,xt,L.data)):e.texImage2D(s.TEXTURE_2D,0,ct,L.width,L.height,0,rt,xt,L.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){at&&Rt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Ft,ct,J[0].width,J[0].height,L.depth);for(let bt=0,V=J.length;bt<V;bt++)K=J[bt],w.format!==1023?rt!==null?at?e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,bt,0,0,0,K.width,K.height,L.depth,rt,K.data,0,0):e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,bt,ct,K.width,K.height,L.depth,0,K.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):at?e.texSubImage3D(s.TEXTURE_2D_ARRAY,bt,0,0,0,K.width,K.height,L.depth,rt,xt,K.data):e.texImage3D(s.TEXTURE_2D_ARRAY,bt,ct,K.width,K.height,L.depth,0,rt,xt,K.data)}else{at&&Rt&&e.texStorage2D(s.TEXTURE_2D,Ft,ct,J[0].width,J[0].height);for(let bt=0,V=J.length;bt<V;bt++)K=J[bt],w.format!==1023?rt!==null?at?e.compressedTexSubImage2D(s.TEXTURE_2D,bt,0,0,K.width,K.height,rt,K.data):e.compressedTexImage2D(s.TEXTURE_2D,bt,ct,K.width,K.height,0,K.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):at?e.texSubImage2D(s.TEXTURE_2D,bt,0,0,K.width,K.height,rt,xt,K.data):e.texImage2D(s.TEXTURE_2D,bt,ct,K.width,K.height,0,rt,xt,K.data)}else if(w.isDataArrayTexture)at?(Rt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Ft,ct,L.width,L.height,L.depth),e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,L.width,L.height,L.depth,rt,xt,L.data)):e.texImage3D(s.TEXTURE_2D_ARRAY,0,ct,L.width,L.height,L.depth,0,rt,xt,L.data);else if(w.isData3DTexture)at?(Rt&&e.texStorage3D(s.TEXTURE_3D,Ft,ct,L.width,L.height,L.depth),e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,L.width,L.height,L.depth,rt,xt,L.data)):e.texImage3D(s.TEXTURE_3D,0,ct,L.width,L.height,L.depth,0,rt,xt,L.data);else if(w.isFramebufferTexture){if(Rt)if(at)e.texStorage2D(s.TEXTURE_2D,Ft,ct,L.width,L.height);else{let bt=L.width,V=L.height;for(let zt=0;zt<Ft;zt++)e.texImage2D(s.TEXTURE_2D,zt,ct,bt,V,0,rt,xt,null),bt>>=1,V>>=1}}else if(J.length>0&&nt){at&&Rt&&e.texStorage2D(s.TEXTURE_2D,Ft,ct,J[0].width,J[0].height);for(let bt=0,V=J.length;bt<V;bt++)K=J[bt],at?e.texSubImage2D(s.TEXTURE_2D,bt,0,0,rt,xt,K):e.texImage2D(s.TEXTURE_2D,bt,ct,rt,xt,K);w.generateMipmaps=!1}else at?(Rt&&e.texStorage2D(s.TEXTURE_2D,Ft,ct,L.width,L.height),e.texSubImage2D(s.TEXTURE_2D,0,0,0,rt,xt,L)):e.texImage2D(s.TEXTURE_2D,0,ct,rt,xt,L);_(w,nt)&&x(_t),j.__version=G.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function Ot(R,w,Z){if(w.image.length!==6)return;const _t=St(R,w),Tt=w.source;e.bindTexture(s.TEXTURE_CUBE_MAP,R.__webglTexture,s.TEXTURE0+Z);const G=n.get(Tt);if(Tt.version!==G.__version||_t===!0){e.activeTexture(s.TEXTURE0+Z);const j=we.getPrimaries(we.workingColorSpace),tt=w.colorSpace===Mn?null:we.getPrimaries(w.colorSpace),et=w.colorSpace===Mn||j===tt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,et);const M=w.isCompressedTexture||w.image[0].isCompressedTexture,C=w.image[0]&&w.image[0].isDataTexture,L=[];for(let bt=0;bt<6;bt++)!M&&!C?L[bt]=v(w.image[bt],!1,!0,i.maxCubemapSize):L[bt]=C?w.image[bt].image:w.image[bt],L[bt]=kt(w,L[bt]);const nt=L[0],rt=m(nt)||a,xt=r.convert(w.format,w.colorSpace),ct=r.convert(w.type),K=b(w.internalFormat,xt,ct,w.colorSpace),J=a&&w.isVideoTexture!==!0,at=G.__version===void 0||_t===!0;let Rt=O(w,nt,rt);lt(s.TEXTURE_CUBE_MAP,w,rt);let Ft;if(M){J&&at&&e.texStorage2D(s.TEXTURE_CUBE_MAP,Rt,K,nt.width,nt.height);for(let bt=0;bt<6;bt++){Ft=L[bt].mipmaps;for(let V=0;V<Ft.length;V++){const zt=Ft[V];w.format!==1023?xt!==null?J?e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,V,0,0,zt.width,zt.height,xt,zt.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,V,K,zt.width,zt.height,0,zt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):J?e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,V,0,0,zt.width,zt.height,xt,ct,zt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,V,K,zt.width,zt.height,0,xt,ct,zt.data)}}}else{Ft=w.mipmaps,J&&at&&(Ft.length>0&&Rt++,e.texStorage2D(s.TEXTURE_CUBE_MAP,Rt,K,L[0].width,L[0].height));for(let bt=0;bt<6;bt++)if(C){J?e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,L[bt].width,L[bt].height,xt,ct,L[bt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,K,L[bt].width,L[bt].height,0,xt,ct,L[bt].data);for(let V=0;V<Ft.length;V++){const Ht=Ft[V].image[bt].image;J?e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,V+1,0,0,Ht.width,Ht.height,xt,ct,Ht.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,V+1,K,Ht.width,Ht.height,0,xt,ct,Ht.data)}}else{J?e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,xt,ct,L[bt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,K,xt,ct,L[bt]);for(let V=0;V<Ft.length;V++){const zt=Ft[V];J?e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,V+1,0,0,xt,ct,zt.image[bt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,V+1,K,xt,ct,zt.image[bt])}}}_(w,rt)&&x(s.TEXTURE_CUBE_MAP),G.__version=Tt.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function Gt(R,w,Z,_t,Tt,G){const j=r.convert(Z.format,Z.colorSpace),tt=r.convert(Z.type),et=b(Z.internalFormat,j,tt,Z.colorSpace);if(!n.get(w).__hasExternalTextures){const C=Math.max(1,w.width>>G),L=Math.max(1,w.height>>G);Tt===s.TEXTURE_3D||Tt===s.TEXTURE_2D_ARRAY?e.texImage3D(Tt,G,et,C,L,w.depth,0,j,tt,null):e.texImage2D(Tt,G,et,C,L,0,j,tt,null)}e.bindFramebuffer(s.FRAMEBUFFER,R),gt(w)?l.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,_t,Tt,n.get(Z).__webglTexture,0,dt(w)):(Tt===s.TEXTURE_2D||Tt>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&Tt<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,_t,Tt,n.get(Z).__webglTexture,G),e.bindFramebuffer(s.FRAMEBUFFER,null)}function qt(R,w,Z){if(s.bindRenderbuffer(s.RENDERBUFFER,R),w.depthBuffer&&!w.stencilBuffer){let _t=a===!0?s.DEPTH_COMPONENT24:s.DEPTH_COMPONENT16;if(Z||gt(w)){const Tt=w.depthTexture;Tt&&Tt.isDepthTexture&&(Tt.type===1015?_t=s.DEPTH_COMPONENT32F:Tt.type===1014&&(_t=s.DEPTH_COMPONENT24));const G=dt(w);gt(w)?l.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,G,_t,w.width,w.height):s.renderbufferStorageMultisample(s.RENDERBUFFER,G,_t,w.width,w.height)}else s.renderbufferStorage(s.RENDERBUFFER,_t,w.width,w.height);s.framebufferRenderbuffer(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.RENDERBUFFER,R)}else if(w.depthBuffer&&w.stencilBuffer){const _t=dt(w);Z&&gt(w)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,_t,s.DEPTH24_STENCIL8,w.width,w.height):gt(w)?l.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,_t,s.DEPTH24_STENCIL8,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,s.DEPTH_STENCIL,w.width,w.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.RENDERBUFFER,R)}else{const _t=w.isWebGLMultipleRenderTargets===!0?w.texture:[w.texture];for(let Tt=0;Tt<_t.length;Tt++){const G=_t[Tt],j=r.convert(G.format,G.colorSpace),tt=r.convert(G.type),et=b(G.internalFormat,j,tt,G.colorSpace),M=dt(w);Z&&gt(w)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,M,et,w.width,w.height):gt(w)?l.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,M,et,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,et,w.width,w.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Kt(R,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,R),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(w.depthTexture).__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),Y(w.depthTexture,0);const _t=n.get(w.depthTexture).__webglTexture,Tt=dt(w);if(w.depthTexture.format===1026)gt(w)?l.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,_t,0,Tt):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,_t,0);else if(w.depthTexture.format===1027)gt(w)?l.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,_t,0,Tt):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,_t,0);else throw new Error("Unknown depthTexture format")}function $t(R){const w=n.get(R),Z=R.isWebGLCubeRenderTarget===!0;if(R.depthTexture&&!w.__autoAllocateDepthBuffer){if(Z)throw new Error("target.depthTexture not supported in Cube render targets");Kt(w.__webglFramebuffer,R)}else if(Z){w.__webglDepthbuffer=[];for(let _t=0;_t<6;_t++)e.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[_t]),w.__webglDepthbuffer[_t]=s.createRenderbuffer(),qt(w.__webglDepthbuffer[_t],R,!1)}else e.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer=s.createRenderbuffer(),qt(w.__webglDepthbuffer,R,!1);e.bindFramebuffer(s.FRAMEBUFFER,null)}function Bt(R,w,Z){const _t=n.get(R);w!==void 0&&Gt(_t.__webglFramebuffer,R,R.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),Z!==void 0&&$t(R)}function N(R){const w=R.texture,Z=n.get(R),_t=n.get(w);R.addEventListener("dispose",F),R.isWebGLMultipleRenderTargets!==!0&&(_t.__webglTexture===void 0&&(_t.__webglTexture=s.createTexture()),_t.__version=w.version,o.memory.textures++);const Tt=R.isWebGLCubeRenderTarget===!0,G=R.isWebGLMultipleRenderTargets===!0,j=m(R)||a;if(Tt){Z.__webglFramebuffer=[];for(let tt=0;tt<6;tt++)if(a&&w.mipmaps&&w.mipmaps.length>0){Z.__webglFramebuffer[tt]=[];for(let et=0;et<w.mipmaps.length;et++)Z.__webglFramebuffer[tt][et]=s.createFramebuffer()}else Z.__webglFramebuffer[tt]=s.createFramebuffer()}else{if(a&&w.mipmaps&&w.mipmaps.length>0){Z.__webglFramebuffer=[];for(let tt=0;tt<w.mipmaps.length;tt++)Z.__webglFramebuffer[tt]=s.createFramebuffer()}else Z.__webglFramebuffer=s.createFramebuffer();if(G)if(i.drawBuffers){const tt=R.texture;for(let et=0,M=tt.length;et<M;et++){const C=n.get(tt[et]);C.__webglTexture===void 0&&(C.__webglTexture=s.createTexture(),o.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&R.samples>0&&gt(R)===!1){const tt=G?w:[w];Z.__webglMultisampledFramebuffer=s.createFramebuffer(),Z.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let et=0;et<tt.length;et++){const M=tt[et];Z.__webglColorRenderbuffer[et]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,Z.__webglColorRenderbuffer[et]);const C=r.convert(M.format,M.colorSpace),L=r.convert(M.type),nt=b(M.internalFormat,C,L,M.colorSpace,R.isXRRenderTarget===!0),rt=dt(R);s.renderbufferStorageMultisample(s.RENDERBUFFER,rt,nt,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+et,s.RENDERBUFFER,Z.__webglColorRenderbuffer[et])}s.bindRenderbuffer(s.RENDERBUFFER,null),R.depthBuffer&&(Z.__webglDepthRenderbuffer=s.createRenderbuffer(),qt(Z.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Tt){e.bindTexture(s.TEXTURE_CUBE_MAP,_t.__webglTexture),lt(s.TEXTURE_CUBE_MAP,w,j);for(let tt=0;tt<6;tt++)if(a&&w.mipmaps&&w.mipmaps.length>0)for(let et=0;et<w.mipmaps.length;et++)Gt(Z.__webglFramebuffer[tt][et],R,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,et);else Gt(Z.__webglFramebuffer[tt],R,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0);_(w,j)&&x(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(G){const tt=R.texture;for(let et=0,M=tt.length;et<M;et++){const C=tt[et],L=n.get(C);e.bindTexture(s.TEXTURE_2D,L.__webglTexture),lt(s.TEXTURE_2D,C,j),Gt(Z.__webglFramebuffer,R,C,s.COLOR_ATTACHMENT0+et,s.TEXTURE_2D,0),_(C,j)&&x(s.TEXTURE_2D)}e.unbindTexture()}else{let tt=s.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(a?tt=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(tt,_t.__webglTexture),lt(tt,w,j),a&&w.mipmaps&&w.mipmaps.length>0)for(let et=0;et<w.mipmaps.length;et++)Gt(Z.__webglFramebuffer[et],R,w,s.COLOR_ATTACHMENT0,tt,et);else Gt(Z.__webglFramebuffer,R,w,s.COLOR_ATTACHMENT0,tt,0);_(w,j)&&x(tt),e.unbindTexture()}R.depthBuffer&&$t(R)}function Ct(R){const w=m(R)||a,Z=R.isWebGLMultipleRenderTargets===!0?R.texture:[R.texture];for(let _t=0,Tt=Z.length;_t<Tt;_t++){const G=Z[_t];if(_(G,w)){const j=R.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:s.TEXTURE_2D,tt=n.get(G).__webglTexture;e.bindTexture(j,tt),x(j),e.unbindTexture()}}}function ht(R){if(a&&R.samples>0&&gt(R)===!1){const w=R.isWebGLMultipleRenderTargets?R.texture:[R.texture],Z=R.width,_t=R.height;let Tt=s.COLOR_BUFFER_BIT;const G=[],j=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,tt=n.get(R),et=R.isWebGLMultipleRenderTargets===!0;if(et)for(let M=0;M<w.length;M++)e.bindFramebuffer(s.FRAMEBUFFER,tt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+M,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,tt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+M,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,tt.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,tt.__webglFramebuffer);for(let M=0;M<w.length;M++){G.push(s.COLOR_ATTACHMENT0+M),R.depthBuffer&&G.push(j);const C=tt.__ignoreDepthValues!==void 0?tt.__ignoreDepthValues:!1;if(C===!1&&(R.depthBuffer&&(Tt|=s.DEPTH_BUFFER_BIT),R.stencilBuffer&&(Tt|=s.STENCIL_BUFFER_BIT)),et&&s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,tt.__webglColorRenderbuffer[M]),C===!0&&(s.invalidateFramebuffer(s.READ_FRAMEBUFFER,[j]),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[j])),et){const L=n.get(w[M]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,L,0)}s.blitFramebuffer(0,0,Z,_t,0,0,Z,_t,Tt,s.NEAREST),c&&s.invalidateFramebuffer(s.READ_FRAMEBUFFER,G)}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),et)for(let M=0;M<w.length;M++){e.bindFramebuffer(s.FRAMEBUFFER,tt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+M,s.RENDERBUFFER,tt.__webglColorRenderbuffer[M]);const C=n.get(w[M]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,tt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+M,s.TEXTURE_2D,C,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,tt.__webglMultisampledFramebuffer)}}function dt(R){return Math.min(i.maxSamples,R.samples)}function gt(R){const w=n.get(R);return a&&R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Xt(R){const w=o.render.frame;h.get(R)!==w&&(h.set(R,w),R.update())}function kt(R,w){const Z=R.colorSpace,_t=R.format,Tt=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||R.format===1035||Z!==Kn&&Z!==Mn&&(we.getTransfer(Z)===Le?a===!1?t.has("EXT_sRGB")===!0&&_t===1023?(R.format=1035,R.minFilter=1006,R.generateMipmaps=!1):w=Wc.sRGBToLinear(w):(_t!==1023||Tt!==1009)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Z)),w}this.allocateTextureUnit=I,this.resetTextureUnits=it,this.setTexture2D=Y,this.setTexture2DArray=vt,this.setTexture3D=pt,this.setTextureCube=Mt,this.rebindTextures=Bt,this.setupRenderTarget=N,this.updateRenderTargetMipmap=Ct,this.updateMultisampleRenderTarget=ht,this.setupDepthRenderbuffer=$t,this.setupFrameBufferTexture=Gt,this.useMultisampledRTT=gt}function W0(s,t,e){const n=e.isWebGL2;function i(r,o=Mn){let a;const l=we.getTransfer(o);if(r===1009)return s.UNSIGNED_BYTE;if(r===1017)return s.UNSIGNED_SHORT_4_4_4_4;if(r===1018)return s.UNSIGNED_SHORT_5_5_5_1;if(r===1010)return s.BYTE;if(r===1011)return s.SHORT;if(r===1012)return s.UNSIGNED_SHORT;if(r===1013)return s.INT;if(r===1014)return s.UNSIGNED_INT;if(r===1015)return s.FLOAT;if(r===1016)return n?s.HALF_FLOAT:(a=t.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(r===1021)return s.ALPHA;if(r===1023)return s.RGBA;if(r===1024)return s.LUMINANCE;if(r===1025)return s.LUMINANCE_ALPHA;if(r===1026)return s.DEPTH_COMPONENT;if(r===1027)return s.DEPTH_STENCIL;if(r===1035)return a=t.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(r===1028)return s.RED;if(r===1029)return s.RED_INTEGER;if(r===1030)return s.RG;if(r===1031)return s.RG_INTEGER;if(r===1033)return s.RGBA_INTEGER;if(r===33776||r===33777||r===33778||r===33779)if(l===Le)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===33776)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===33777)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===33778)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===33779)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===33776)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===33777)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===33778)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===33779)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===35840||r===35841||r===35842||r===35843)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===35840)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===35841)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===35842)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===35843)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===36196)return a=t.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===37492||r===37496)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(r===37492)return l===Le?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===37496)return l===Le?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===37808||r===37809||r===37810||r===37811||r===37812||r===37813||r===37814||r===37815||r===37816||r===37817||r===37818||r===37819||r===37820||r===37821)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(r===37808)return l===Le?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===37809)return l===Le?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===37810)return l===Le?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===37811)return l===Le?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===37812)return l===Le?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===37813)return l===Le?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===37814)return l===Le?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===37815)return l===Le?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===37816)return l===Le?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===37817)return l===Le?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===37818)return l===Le?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===37819)return l===Le?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===37820)return l===Le?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===37821)return l===Le?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===36492||r===36494||r===36495)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(r===36492)return l===Le?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===36494)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===36495)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===36283||r===36284||r===36285||r===36286)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(r===36492)return a.COMPRESSED_RED_RGTC1_EXT;if(r===36284)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===36285)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===36286)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===1020?n?s.UNSIGNED_INT_24_8:(a=t.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):s[r]!==void 0?s[r]:null}return{convert:i}}class X0 extends un{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class ye extends $e{constructor(){super(),this.isGroup=!0,this.type="Group"}}const q0={type:"move"};class la{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ye,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ye,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ye,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const v of t.hand.values()){const m=e.getJointPose(v,n),f=this._getHandJoint(c,v);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,g=.005;c.inputState.pinching&&d>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(q0)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new ye;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class $0 extends As{constructor(t,e){super();const n=this;let i=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,p=null,g=null;const v=e.getContextAttributes();let m=null,f=null;const _=[],x=[],b=new Ut;let O=null;const T=new un;T.layers.enable(1),T.viewport=new Ne;const P=new un;P.layers.enable(2),P.viewport=new Ne;const F=[T,P],y=new X0;y.layers.enable(1),y.layers.enable(2);let E=null,$=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(lt){let St=_[lt];return St===void 0&&(St=new la,_[lt]=St),St.getTargetRaySpace()},this.getControllerGrip=function(lt){let St=_[lt];return St===void 0&&(St=new la,_[lt]=St),St.getGripSpace()},this.getHand=function(lt){let St=_[lt];return St===void 0&&(St=new la,_[lt]=St),St.getHandSpace()};function k(lt){const St=x.indexOf(lt.inputSource);if(St===-1)return;const Dt=_[St];Dt!==void 0&&(Dt.update(lt.inputSource,lt.frame,c||o),Dt.dispatchEvent({type:lt.type,data:lt.inputSource}))}function it(){i.removeEventListener("select",k),i.removeEventListener("selectstart",k),i.removeEventListener("selectend",k),i.removeEventListener("squeeze",k),i.removeEventListener("squeezestart",k),i.removeEventListener("squeezeend",k),i.removeEventListener("end",it),i.removeEventListener("inputsourceschange",I);for(let lt=0;lt<_.length;lt++){const St=x[lt];St!==null&&(x[lt]=null,_[lt].disconnect(St))}E=null,$=null,t.setRenderTarget(m),p=null,d=null,u=null,i=null,f=null,At.stop(),n.isPresenting=!1,t.setPixelRatio(O),t.setSize(b.width,b.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(lt){r=lt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(lt){a=lt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(lt){c=lt},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(lt){if(i=lt,i!==null){if(m=t.getRenderTarget(),i.addEventListener("select",k),i.addEventListener("selectstart",k),i.addEventListener("selectend",k),i.addEventListener("squeeze",k),i.addEventListener("squeezestart",k),i.addEventListener("squeezeend",k),i.addEventListener("end",it),i.addEventListener("inputsourceschange",I),v.xrCompatible!==!0&&await e.makeXRCompatible(),O=t.getPixelRatio(),t.getSize(b),i.renderState.layers===void 0||t.capabilities.isWebGL2===!1){const St={antialias:i.renderState.layers===void 0?v.antialias:!0,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(i,e,St),i.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),f=new bn(p.framebufferWidth,p.framebufferHeight,{format:1023,type:1009,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil})}else{let St=null,Dt=null,Ot=null;v.depth&&(Ot=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,St=v.stencil?1027:1026,Dt=v.stencil?1020:1014);const Gt={colorFormat:e.RGBA8,depthFormat:Ot,scaleFactor:r};u=new XRWebGLBinding(i,e),d=u.createProjectionLayer(Gt),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),f=new bn(d.textureWidth,d.textureHeight,{format:1023,type:1009,depthTexture:new th(d.textureWidth,d.textureHeight,Dt,void 0,void 0,void 0,void 0,void 0,void 0,St),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0});const qt=t.properties.get(f);qt.__ignoreDepthValues=d.ignoreDepthValues}f.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),At.setContext(i),At.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode};function I(lt){for(let St=0;St<lt.removed.length;St++){const Dt=lt.removed[St],Ot=x.indexOf(Dt);Ot>=0&&(x[Ot]=null,_[Ot].disconnect(Dt))}for(let St=0;St<lt.added.length;St++){const Dt=lt.added[St];let Ot=x.indexOf(Dt);if(Ot===-1){for(let qt=0;qt<_.length;qt++)if(qt>=x.length){x.push(Dt),Ot=qt;break}else if(x[qt]===null){x[qt]=Dt,Ot=qt;break}if(Ot===-1)break}const Gt=_[Ot];Gt&&Gt.connect(Dt)}}const B=new z,Y=new z;function vt(lt,St,Dt){B.setFromMatrixPosition(St.matrixWorld),Y.setFromMatrixPosition(Dt.matrixWorld);const Ot=B.distanceTo(Y),Gt=St.projectionMatrix.elements,qt=Dt.projectionMatrix.elements,Kt=Gt[14]/(Gt[10]-1),$t=Gt[14]/(Gt[10]+1),Bt=(Gt[9]+1)/Gt[5],N=(Gt[9]-1)/Gt[5],Ct=(Gt[8]-1)/Gt[0],ht=(qt[8]+1)/qt[0],dt=Kt*Ct,gt=Kt*ht,Xt=Ot/(-Ct+ht),kt=Xt*-Ct;St.matrixWorld.decompose(lt.position,lt.quaternion,lt.scale),lt.translateX(kt),lt.translateZ(Xt),lt.matrixWorld.compose(lt.position,lt.quaternion,lt.scale),lt.matrixWorldInverse.copy(lt.matrixWorld).invert();const R=Kt+Xt,w=$t+Xt,Z=dt-kt,_t=gt+(Ot-kt),Tt=Bt*$t/w*R,G=N*$t/w*R;lt.projectionMatrix.makePerspective(Z,_t,Tt,G,R,w),lt.projectionMatrixInverse.copy(lt.projectionMatrix).invert()}function pt(lt,St){St===null?lt.matrixWorld.copy(lt.matrix):lt.matrixWorld.multiplyMatrices(St.matrixWorld,lt.matrix),lt.matrixWorldInverse.copy(lt.matrixWorld).invert()}this.updateCamera=function(lt){if(i===null)return;y.near=P.near=T.near=lt.near,y.far=P.far=T.far=lt.far,(E!==y.near||$!==y.far)&&(i.updateRenderState({depthNear:y.near,depthFar:y.far}),E=y.near,$=y.far);const St=lt.parent,Dt=y.cameras;pt(y,St);for(let Ot=0;Ot<Dt.length;Ot++)pt(Dt[Ot],St);Dt.length===2?vt(y,T,P):y.projectionMatrix.copy(T.projectionMatrix),Mt(lt,y,St)};function Mt(lt,St,Dt){Dt===null?lt.matrix.copy(St.matrixWorld):(lt.matrix.copy(Dt.matrixWorld),lt.matrix.invert(),lt.matrix.multiply(St.matrixWorld)),lt.matrix.decompose(lt.position,lt.quaternion,lt.scale),lt.updateMatrixWorld(!0),lt.projectionMatrix.copy(St.projectionMatrix),lt.projectionMatrixInverse.copy(St.projectionMatrixInverse),lt.isPerspectiveCamera&&(lt.fov=Sa*2*Math.atan(1/lt.projectionMatrix.elements[5]),lt.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(lt){l=lt,d!==null&&(d.fixedFoveation=lt),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=lt)};let ft=null;function mt(lt,St){if(h=St.getViewerPose(c||o),g=St,h!==null){const Dt=h.views;p!==null&&(t.setRenderTargetFramebuffer(f,p.framebuffer),t.setRenderTarget(f));let Ot=!1;Dt.length!==y.cameras.length&&(y.cameras.length=0,Ot=!0);for(let Gt=0;Gt<Dt.length;Gt++){const qt=Dt[Gt];let Kt=null;if(p!==null)Kt=p.getViewport(qt);else{const Bt=u.getViewSubImage(d,qt);Kt=Bt.viewport,Gt===0&&(t.setRenderTargetTextures(f,Bt.colorTexture,d.ignoreDepthValues?void 0:Bt.depthStencilTexture),t.setRenderTarget(f))}let $t=F[Gt];$t===void 0&&($t=new un,$t.layers.enable(Gt),$t.viewport=new Ne,F[Gt]=$t),$t.matrix.fromArray(qt.transform.matrix),$t.matrix.decompose($t.position,$t.quaternion,$t.scale),$t.projectionMatrix.fromArray(qt.projectionMatrix),$t.projectionMatrixInverse.copy($t.projectionMatrix).invert(),$t.viewport.set(Kt.x,Kt.y,Kt.width,Kt.height),Gt===0&&(y.matrix.copy($t.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),Ot===!0&&y.cameras.push($t)}}for(let Dt=0;Dt<_.length;Dt++){const Ot=x[Dt],Gt=_[Dt];Ot!==null&&Gt!==void 0&&Gt.update(Ot,St,c||o)}ft&&ft(lt,St),St.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:St}),g=null}const At=new Qc;At.setAnimationLoop(mt),this.setAnimationLoop=function(lt){ft=lt},this.dispose=function(){}}}function Y0(s,t){function e(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,Jc(s)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function i(m,f,_,x,b){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(m,f):f.isMeshToonMaterial?(r(m,f),u(m,f)):f.isMeshPhongMaterial?(r(m,f),h(m,f)):f.isMeshStandardMaterial?(r(m,f),d(m,f),f.isMeshPhysicalMaterial&&p(m,f,b)):f.isMeshMatcapMaterial?(r(m,f),g(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),v(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(o(m,f),f.isLineDashedMaterial&&a(m,f)):f.isPointsMaterial?l(m,f,_,x):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,e(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===1&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,e(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===1&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,e(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,e(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);const _=t.get(f).envMap;if(_&&(m.envMap.value=_,m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap){m.lightMap.value=f.lightMap;const x=s._useLegacyLights===!0?Math.PI:1;m.lightMapIntensity.value=f.lightMapIntensity*x,e(f.lightMap,m.lightMapTransform)}f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,m.aoMapTransform))}function o(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform))}function a(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,_,x){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*_,m.scale.value=x*.5,f.map&&(m.map.value=f.map,e(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function u(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function d(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,m.roughnessMapTransform)),t.get(f).envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,_){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===1&&m.clearcoatNormalScale.value.negate())),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function v(m,f){const _=t.get(f).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function j0(s,t,e,n){let i={},r={},o=[];const a=e.isWebGL2?s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(_,x){const b=x.program;n.uniformBlockBinding(_,b)}function c(_,x){let b=i[_.id];b===void 0&&(g(_),b=h(_),i[_.id]=b,_.addEventListener("dispose",m));const O=x.program;n.updateUBOMapping(_,O);const T=t.render.frame;r[_.id]!==T&&(d(_),r[_.id]=T)}function h(_){const x=u();_.__bindingPointIndex=x;const b=s.createBuffer(),O=_.__size,T=_.usage;return s.bindBuffer(s.UNIFORM_BUFFER,b),s.bufferData(s.UNIFORM_BUFFER,O,T),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,x,b),b}function u(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(_){const x=i[_.id],b=_.uniforms,O=_.__cache;s.bindBuffer(s.UNIFORM_BUFFER,x);for(let T=0,P=b.length;T<P;T++){const F=Array.isArray(b[T])?b[T]:[b[T]];for(let y=0,E=F.length;y<E;y++){const $=F[y];if(p($,T,y,O)===!0){const k=$.__offset,it=Array.isArray($.value)?$.value:[$.value];let I=0;for(let B=0;B<it.length;B++){const Y=it[B],vt=v(Y);typeof Y=="number"||typeof Y=="boolean"?($.__data[0]=Y,s.bufferSubData(s.UNIFORM_BUFFER,k+I,$.__data)):Y.isMatrix3?($.__data[0]=Y.elements[0],$.__data[1]=Y.elements[1],$.__data[2]=Y.elements[2],$.__data[3]=0,$.__data[4]=Y.elements[3],$.__data[5]=Y.elements[4],$.__data[6]=Y.elements[5],$.__data[7]=0,$.__data[8]=Y.elements[6],$.__data[9]=Y.elements[7],$.__data[10]=Y.elements[8],$.__data[11]=0):(Y.toArray($.__data,I),I+=vt.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,k,$.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function p(_,x,b,O){const T=_.value,P=x+"_"+b;if(O[P]===void 0)return typeof T=="number"||typeof T=="boolean"?O[P]=T:O[P]=T.clone(),!0;{const F=O[P];if(typeof T=="number"||typeof T=="boolean"){if(F!==T)return O[P]=T,!0}else if(F.equals(T)===!1)return F.copy(T),!0}return!1}function g(_){const x=_.uniforms;let b=0;const O=16;for(let P=0,F=x.length;P<F;P++){const y=Array.isArray(x[P])?x[P]:[x[P]];for(let E=0,$=y.length;E<$;E++){const k=y[E],it=Array.isArray(k.value)?k.value:[k.value];for(let I=0,B=it.length;I<B;I++){const Y=it[I],vt=v(Y),pt=b%O;pt!==0&&O-pt<vt.boundary&&(b+=O-pt),k.__data=new Float32Array(vt.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=b,b+=vt.storage}}}const T=b%O;return T>0&&(b+=O-T),_.__size=b,_.__cache={},this}function v(_){const x={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(x.boundary=4,x.storage=4):_.isVector2?(x.boundary=8,x.storage=8):_.isVector3||_.isColor?(x.boundary=16,x.storage=12):_.isVector4?(x.boundary=16,x.storage=16):_.isMatrix3?(x.boundary=48,x.storage=48):_.isMatrix4?(x.boundary=64,x.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),x}function m(_){const x=_.target;x.removeEventListener("dispose",m);const b=o.indexOf(x.__bindingPointIndex);o.splice(b,1),s.deleteBuffer(i[x.id]),delete i[x.id],delete r[x.id]}function f(){for(const _ in i)s.deleteBuffer(i[_]);o=[],i={},r={}}return{bind:l,update:c,dispose:f}}class $a{constructor(t={}){const{canvas:e=Xh(),context:n=null,depth:i=!0,stencil:r=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=t;this.isWebGLRenderer=!0;let d;n!==null?d=n.getContextAttributes().alpha:d=o;const p=new Uint32Array(4),g=new Int32Array(4);let v=null,m=null;const f=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ge,this._useLegacyLights=!1,this.toneMapping=0,this.toneMappingExposure=1;const x=this;let b=!1,O=0,T=0,P=null,F=-1,y=null;const E=new Ne,$=new Ne;let k=null;const it=new ee(0);let I=0,B=e.width,Y=e.height,vt=1,pt=null,Mt=null;const ft=new Ne(0,0,B,Y),mt=new Ne(0,0,B,Y);let At=!1;const lt=new Wa;let St=!1,Dt=!1,Ot=null;const Gt=new _e,qt=new Ut,Kt=new z,$t={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Bt(){return P===null?vt:1}let N=n;function Ct(S,q){for(let st=0;st<S.length;st++){const A=S[st],D=e.getContext(A,q);if(D!==null)return D}return null}try{const S={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Ga}`),e.addEventListener("webglcontextlost",bt,!1),e.addEventListener("webglcontextrestored",V,!1),e.addEventListener("webglcontextcreationerror",zt,!1),N===null){const q=["webgl2","webgl","experimental-webgl"];if(x.isWebGL1Renderer===!0&&q.shift(),N=Ct(q,S),N===null)throw Ct(q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&N instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),N.getShaderPrecisionFormat===void 0&&(N.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let ht,dt,gt,Xt,kt,R,w,Z,_t,Tt,G,j,tt,et,M,C,L,nt,rt,xt,ct,K,J,at;function Rt(){ht=new rp(N),dt=new Qd(N,ht,t),ht.init(dt),K=new W0(N,ht,dt),gt=new H0(N,ht,dt),Xt=new lp(N),kt=new C0,R=new V0(N,ht,gt,kt,dt,K,Xt),w=new ep(x),Z=new sp(x),_t=new mu(N,dt),J=new Zd(N,ht,_t,dt),Tt=new op(N,_t,Xt,J),G=new fp(N,Tt,_t,Xt),rt=new up(N,dt,R),C=new tp(kt),j=new A0(x,w,Z,ht,dt,J,C),tt=new Y0(x,kt),et=new P0,M=new F0(ht,dt),nt=new Jd(x,w,Z,gt,G,d,l),L=new G0(x,G,dt),at=new j0(N,Xt,dt,gt),xt=new Kd(N,ht,Xt,dt),ct=new ap(N,ht,Xt,dt),Xt.programs=j.programs,x.capabilities=dt,x.extensions=ht,x.properties=kt,x.renderLists=et,x.shadowMap=L,x.state=gt,x.info=Xt}Rt();const Ft=new $0(x,N);this.xr=Ft,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){const S=ht.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){const S=ht.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return vt},this.setPixelRatio=function(S){S!==void 0&&(vt=S,this.setSize(B,Y,!1))},this.getSize=function(S){return S.set(B,Y)},this.setSize=function(S,q,st=!0){if(Ft.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=S,Y=q,e.width=Math.floor(S*vt),e.height=Math.floor(q*vt),st===!0&&(e.style.width=S+"px",e.style.height=q+"px"),this.setViewport(0,0,S,q)},this.getDrawingBufferSize=function(S){return S.set(B*vt,Y*vt).floor()},this.setDrawingBufferSize=function(S,q,st){B=S,Y=q,vt=st,e.width=Math.floor(S*st),e.height=Math.floor(q*st),this.setViewport(0,0,S,q)},this.getCurrentViewport=function(S){return S.copy(E)},this.getViewport=function(S){return S.copy(ft)},this.setViewport=function(S,q,st,A){S.isVector4?ft.set(S.x,S.y,S.z,S.w):ft.set(S,q,st,A),gt.viewport(E.copy(ft).multiplyScalar(vt).floor())},this.getScissor=function(S){return S.copy(mt)},this.setScissor=function(S,q,st,A){S.isVector4?mt.set(S.x,S.y,S.z,S.w):mt.set(S,q,st,A),gt.scissor($.copy(mt).multiplyScalar(vt).floor())},this.getScissorTest=function(){return At},this.setScissorTest=function(S){gt.setScissorTest(At=S)},this.setOpaqueSort=function(S){pt=S},this.setTransparentSort=function(S){Mt=S},this.getClearColor=function(S){return S.copy(nt.getClearColor())},this.setClearColor=function(){nt.setClearColor.apply(nt,arguments)},this.getClearAlpha=function(){return nt.getClearAlpha()},this.setClearAlpha=function(){nt.setClearAlpha.apply(nt,arguments)},this.clear=function(S=!0,q=!0,st=!0){let A=0;if(S){let D=!1;if(P!==null){const ot=P.texture.format;D=ot===1033||ot===1031||ot===1029}if(D){const ot=P.texture.type,Et=ot===1009||ot===1014||ot===1012||ot===1020||ot===1017||ot===1018,Nt=nt.getClearColor(),Yt=nt.getClearAlpha(),Zt=Nt.r,jt=Nt.g,Lt=Nt.b;Et?(p[0]=Zt,p[1]=jt,p[2]=Lt,p[3]=Yt,N.clearBufferuiv(N.COLOR,0,p)):(g[0]=Zt,g[1]=jt,g[2]=Lt,g[3]=Yt,N.clearBufferiv(N.COLOR,0,g))}else A|=N.COLOR_BUFFER_BIT}q&&(A|=N.DEPTH_BUFFER_BIT),st&&(A|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(A)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",bt,!1),e.removeEventListener("webglcontextrestored",V,!1),e.removeEventListener("webglcontextcreationerror",zt,!1),et.dispose(),M.dispose(),kt.dispose(),w.dispose(),Z.dispose(),G.dispose(),J.dispose(),at.dispose(),j.dispose(),Ft.dispose(),Ft.removeEventListener("sessionstart",Qt),Ft.removeEventListener("sessionend",he),Ot&&(Ot.dispose(),Ot=null),U.stop()};function bt(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function V(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;const S=Xt.autoReset,q=L.enabled,st=L.autoUpdate,A=L.needsUpdate,D=L.type;Rt(),Xt.autoReset=S,L.enabled=q,L.autoUpdate=st,L.needsUpdate=A,L.type=D}function zt(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function Ht(S){const q=S.target;q.removeEventListener("dispose",Ht),se(q)}function se(S){Jt(S),kt.remove(S)}function Jt(S){const q=kt.get(S).programs;q!==void 0&&(q.forEach(function(st){j.releaseProgram(st)}),S.isShaderMaterial&&j.releaseShaderCache(S))}this.renderBufferDirect=function(S,q,st,A,D,ot){q===null&&(q=$t);const Et=D.isMesh&&D.matrixWorld.determinant()<0,Nt=oe(S,q,st,A,D);gt.setMaterial(A,Et);let Yt=st.index,Zt=1;if(A.wireframe===!0){if(Yt=Tt.getWireframeAttribute(st),Yt===void 0)return;Zt=2}const jt=st.drawRange,Lt=st.attributes.position;let ne=jt.start*Zt,de=(jt.start+jt.count)*Zt;ot!==null&&(ne=Math.max(ne,ot.start*Zt),de=Math.min(de,(ot.start+ot.count)*Zt)),Yt!==null?(ne=Math.max(ne,0),de=Math.min(de,Yt.count)):Lt!=null&&(ne=Math.max(ne,0),de=Math.min(de,Lt.count));const xe=de-ne;if(xe<0||xe===1/0)return;J.setup(D,A,Nt,st,Yt);let He,Ee=xt;if(Yt!==null&&(He=_t.get(Yt),Ee=ct,Ee.setIndex(He)),D.isMesh)A.wireframe===!0?(gt.setLineWidth(A.wireframeLinewidth*Bt()),Ee.setMode(N.LINES)):Ee.setMode(N.TRIANGLES);else if(D.isLine){let le=A.linewidth;le===void 0&&(le=1),gt.setLineWidth(le*Bt()),D.isLineSegments?Ee.setMode(N.LINES):D.isLineLoop?Ee.setMode(N.LINE_LOOP):Ee.setMode(N.LINE_STRIP)}else D.isPoints?Ee.setMode(N.POINTS):D.isSprite&&Ee.setMode(N.TRIANGLES);if(D.isBatchedMesh)Ee.renderMultiDraw(D._multiDrawStarts,D._multiDrawCounts,D._multiDrawCount);else if(D.isInstancedMesh)Ee.renderInstances(ne,xe,D.count);else if(st.isInstancedBufferGeometry){const le=st._maxInstanceCount!==void 0?st._maxInstanceCount:1/0,gi=Math.min(st.instanceCount,le);Ee.renderInstances(ne,xe,gi)}else Ee.render(ne,xe)};function ge(S,q,st){S.transparent===!0&&S.side===2&&S.forceSinglePass===!1?(S.side=1,S.needsUpdate=!0,It(S,q,st),S.side=0,S.needsUpdate=!0,It(S,q,st),S.side=2):It(S,q,st)}this.compile=function(S,q,st=null){st===null&&(st=S),m=M.get(st),m.init(),_.push(m),st.traverseVisible(function(D){D.isLight&&D.layers.test(q.layers)&&(m.pushLight(D),D.castShadow&&m.pushShadow(D))}),S!==st&&S.traverseVisible(function(D){D.isLight&&D.layers.test(q.layers)&&(m.pushLight(D),D.castShadow&&m.pushShadow(D))}),m.setupLights(x._useLegacyLights);const A=new Set;return S.traverse(function(D){const ot=D.material;if(ot)if(Array.isArray(ot))for(let Et=0;Et<ot.length;Et++){const Nt=ot[Et];ge(Nt,st,D),A.add(Nt)}else ge(ot,st,D),A.add(ot)}),_.pop(),m=null,A},this.compileAsync=function(S,q,st=null){const A=this.compile(S,q,st);return new Promise(D=>{function ot(){if(A.forEach(function(Et){kt.get(Et).currentProgram.isReady()&&A.delete(Et)}),A.size===0){D(S);return}setTimeout(ot,10)}ht.get("KHR_parallel_shader_compile")!==null?ot():setTimeout(ot,10)})};let ie=null;function fe(S){ie&&ie(S)}function Qt(){U.stop()}function he(){U.start()}const U=new Qc;U.setAnimationLoop(fe),typeof self<"u"&&U.setContext(self),this.setAnimationLoop=function(S){ie=S,Ft.setAnimationLoop(S),S===null?U.stop():U.start()},Ft.addEventListener("sessionstart",Qt),Ft.addEventListener("sessionend",he),this.render=function(S,q){if(q!==void 0&&q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),Ft.enabled===!0&&Ft.isPresenting===!0&&(Ft.cameraAutoUpdate===!0&&Ft.updateCamera(q),q=Ft.getCamera()),S.isScene===!0&&S.onBeforeRender(x,S,q,P),m=M.get(S,_.length),m.init(),_.push(m),Gt.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),lt.setFromProjectionMatrix(Gt),Dt=this.localClippingEnabled,St=C.init(this.clippingPlanes,Dt),v=et.get(S,f.length),v.init(),f.push(v),H(S,q,0,x.sortObjects),v.finish(),x.sortObjects===!0&&v.sort(pt,Mt),this.info.render.frame++,St===!0&&C.beginShadows();const st=m.state.shadowsArray;if(L.render(st,S,q),St===!0&&C.endShadows(),this.info.autoReset===!0&&this.info.reset(),nt.render(v,S),m.setupLights(x._useLegacyLights),q.isArrayCamera){const A=q.cameras;for(let D=0,ot=A.length;D<ot;D++){const Et=A[D];X(v,S,Et,Et.viewport)}}else X(v,S,q);P!==null&&(R.updateMultisampleRenderTarget(P),R.updateRenderTargetMipmap(P)),S.isScene===!0&&S.onAfterRender(x,S,q),J.resetDefaultState(),F=-1,y=null,_.pop(),_.length>0?m=_[_.length-1]:m=null,f.pop(),f.length>0?v=f[f.length-1]:v=null};function H(S,q,st,A){if(S.visible===!1)return;if(S.layers.test(q.layers)){if(S.isGroup)st=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(q);else if(S.isLight)m.pushLight(S),S.castShadow&&m.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||lt.intersectsSprite(S)){A&&Kt.setFromMatrixPosition(S.matrixWorld).applyMatrix4(Gt);const Et=G.update(S),Nt=S.material;Nt.visible&&v.push(S,Et,Nt,st,Kt.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||lt.intersectsObject(S))){const Et=G.update(S),Nt=S.material;if(A&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Kt.copy(S.boundingSphere.center)):(Et.boundingSphere===null&&Et.computeBoundingSphere(),Kt.copy(Et.boundingSphere.center)),Kt.applyMatrix4(S.matrixWorld).applyMatrix4(Gt)),Array.isArray(Nt)){const Yt=Et.groups;for(let Zt=0,jt=Yt.length;Zt<jt;Zt++){const Lt=Yt[Zt],ne=Nt[Lt.materialIndex];ne&&ne.visible&&v.push(S,Et,ne,st,Kt.z,Lt)}}else Nt.visible&&v.push(S,Et,Nt,st,Kt.z,null)}}const ot=S.children;for(let Et=0,Nt=ot.length;Et<Nt;Et++)H(ot[Et],q,st,A)}function X(S,q,st,A){const D=S.opaque,ot=S.transmissive,Et=S.transparent;m.setupLightsView(st),St===!0&&C.setGlobalState(x.clippingPlanes,st),ot.length>0&&W(D,ot,q,st),A&&gt.viewport(E.copy(A)),D.length>0&&yt(D,q,st),ot.length>0&&yt(ot,q,st),Et.length>0&&yt(Et,q,st),gt.buffers.depth.setTest(!0),gt.buffers.depth.setMask(!0),gt.buffers.color.setMask(!0),gt.setPolygonOffset(!1)}function W(S,q,st,A){if((st.isScene===!0?st.overrideMaterial:null)!==null)return;const ot=dt.isWebGL2;Ot===null&&(Ot=new bn(1,1,{generateMipmaps:!0,type:ht.has("EXT_color_buffer_half_float")?1016:1009,minFilter:1008,samples:ot?4:0})),x.getDrawingBufferSize(qt),ot?Ot.setSize(qt.x,qt.y):Ot.setSize(wa(qt.x),wa(qt.y));const Et=x.getRenderTarget();x.setRenderTarget(Ot),x.getClearColor(it),I=x.getClearAlpha(),I<1&&x.setClearColor(16777215,.5),x.clear();const Nt=x.toneMapping;x.toneMapping=0,yt(S,st,A),R.updateMultisampleRenderTarget(Ot),R.updateRenderTargetMipmap(Ot);let Yt=!1;for(let Zt=0,jt=q.length;Zt<jt;Zt++){const Lt=q[Zt],ne=Lt.object,de=Lt.geometry,xe=Lt.material,He=Lt.group;if(xe.side===2&&ne.layers.test(A.layers)){const Ee=xe.side;xe.side=1,xe.needsUpdate=!0,wt(ne,st,A,de,xe,He),xe.side=Ee,xe.needsUpdate=!0,Yt=!0}}Yt===!0&&(R.updateMultisampleRenderTarget(Ot),R.updateRenderTargetMipmap(Ot)),x.setRenderTarget(Et),x.setClearColor(it,I),x.toneMapping=Nt}function yt(S,q,st){const A=q.isScene===!0?q.overrideMaterial:null;for(let D=0,ot=S.length;D<ot;D++){const Et=S[D],Nt=Et.object,Yt=Et.geometry,Zt=A===null?Et.material:A,jt=Et.group;Nt.layers.test(st.layers)&&wt(Nt,q,st,Yt,Zt,jt)}}function wt(S,q,st,A,D,ot){S.onBeforeRender(x,q,st,A,D,ot),S.modelViewMatrix.multiplyMatrices(st.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),D.onBeforeRender(x,q,st,A,S,ot),D.transparent===!0&&D.side===2&&D.forceSinglePass===!1?(D.side=1,D.needsUpdate=!0,x.renderBufferDirect(st,q,A,D,S,ot),D.side=0,D.needsUpdate=!0,x.renderBufferDirect(st,q,A,D,S,ot),D.side=2):x.renderBufferDirect(st,q,A,D,S,ot),S.onAfterRender(x,q,st,A,D,ot)}function It(S,q,st){q.isScene!==!0&&(q=$t);const A=kt.get(S),D=m.state.lights,ot=m.state.shadowsArray,Et=D.state.version,Nt=j.getParameters(S,D.state,ot,q,st),Yt=j.getProgramCacheKey(Nt);let Zt=A.programs;A.environment=S.isMeshStandardMaterial?q.environment:null,A.fog=q.fog,A.envMap=(S.isMeshStandardMaterial?Z:w).get(S.envMap||A.environment),Zt===void 0&&(S.addEventListener("dispose",Ht),Zt=new Map,A.programs=Zt);let jt=Zt.get(Yt);if(jt!==void 0){if(A.currentProgram===jt&&A.lightsStateVersion===Et)return te(S,Nt),jt}else Nt.uniforms=j.getUniforms(S),S.onBuild(st,Nt,x),S.onBeforeCompile(Nt,x),jt=j.acquireProgram(Nt,Yt),Zt.set(Yt,jt),A.uniforms=Nt.uniforms;const Lt=A.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Lt.clippingPlanes=C.uniform),te(S,Nt),A.needsLights=ut(S),A.lightsStateVersion=Et,A.needsLights&&(Lt.ambientLightColor.value=D.state.ambient,Lt.lightProbe.value=D.state.probe,Lt.directionalLights.value=D.state.directional,Lt.directionalLightShadows.value=D.state.directionalShadow,Lt.spotLights.value=D.state.spot,Lt.spotLightShadows.value=D.state.spotShadow,Lt.rectAreaLights.value=D.state.rectArea,Lt.ltc_1.value=D.state.rectAreaLTC1,Lt.ltc_2.value=D.state.rectAreaLTC2,Lt.pointLights.value=D.state.point,Lt.pointLightShadows.value=D.state.pointShadow,Lt.hemisphereLights.value=D.state.hemi,Lt.directionalShadowMap.value=D.state.directionalShadowMap,Lt.directionalShadowMatrix.value=D.state.directionalShadowMatrix,Lt.spotShadowMap.value=D.state.spotShadowMap,Lt.spotLightMatrix.value=D.state.spotLightMatrix,Lt.spotLightMap.value=D.state.spotLightMap,Lt.pointShadowMap.value=D.state.pointShadowMap,Lt.pointShadowMatrix.value=D.state.pointShadowMatrix),A.currentProgram=jt,A.uniformsList=null,jt}function Pt(S){if(S.uniformsList===null){const q=S.currentProgram.getUniforms();S.uniformsList=lo.seqWithValue(q.seq,S.uniforms)}return S.uniformsList}function te(S,q){const st=kt.get(S);st.outputColorSpace=q.outputColorSpace,st.batching=q.batching,st.instancing=q.instancing,st.instancingColor=q.instancingColor,st.skinning=q.skinning,st.morphTargets=q.morphTargets,st.morphNormals=q.morphNormals,st.morphColors=q.morphColors,st.morphTargetsCount=q.morphTargetsCount,st.numClippingPlanes=q.numClippingPlanes,st.numIntersection=q.numClipIntersection,st.vertexAlphas=q.vertexAlphas,st.vertexTangents=q.vertexTangents,st.toneMapping=q.toneMapping}function oe(S,q,st,A,D){q.isScene!==!0&&(q=$t),R.resetTextureUnits();const ot=q.fog,Et=A.isMeshStandardMaterial?q.environment:null,Nt=P===null?x.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:Kn,Yt=(A.isMeshStandardMaterial?Z:w).get(A.envMap||Et),Zt=A.vertexColors===!0&&!!st.attributes.color&&st.attributes.color.itemSize===4,jt=!!st.attributes.tangent&&(!!A.normalMap||A.anisotropy>0),Lt=!!st.morphAttributes.position,ne=!!st.morphAttributes.normal,de=!!st.morphAttributes.color;let xe=0;A.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(xe=x.toneMapping);const He=st.morphAttributes.position||st.morphAttributes.normal||st.morphAttributes.color,Ee=He!==void 0?He.length:0,le=kt.get(A),gi=m.state.lights;if(St===!0&&(Dt===!0||S!==y)){const vn=S===y&&A.id===F;C.setState(A,S,vn)}let Me=!1;A.version===le.__version?(le.needsLights&&le.lightsStateVersion!==gi.state.version||le.outputColorSpace!==Nt||D.isBatchedMesh&&le.batching===!1||!D.isBatchedMesh&&le.batching===!0||D.isInstancedMesh&&le.instancing===!1||!D.isInstancedMesh&&le.instancing===!0||D.isSkinnedMesh&&le.skinning===!1||!D.isSkinnedMesh&&le.skinning===!0||D.isInstancedMesh&&le.instancingColor===!0&&D.instanceColor===null||D.isInstancedMesh&&le.instancingColor===!1&&D.instanceColor!==null||le.envMap!==Yt||A.fog===!0&&le.fog!==ot||le.numClippingPlanes!==void 0&&(le.numClippingPlanes!==C.numPlanes||le.numIntersection!==C.numIntersection)||le.vertexAlphas!==Zt||le.vertexTangents!==jt||le.morphTargets!==Lt||le.morphNormals!==ne||le.morphColors!==de||le.toneMapping!==xe||dt.isWebGL2===!0&&le.morphTargetsCount!==Ee)&&(Me=!0):(Me=!0,le.__version=A.version);let Nn=le.currentProgram;Me===!0&&(Nn=It(A,q,D));let ml=!1,Ls=!1,Fo=!1;const nn=Nn.getUniforms(),vi=le.uniforms;if(gt.useProgram(Nn.program)&&(ml=!0,Ls=!0,Fo=!0),A.id!==F&&(F=A.id,Ls=!0),ml||y!==S){nn.setValue(N,"projectionMatrix",S.projectionMatrix),nn.setValue(N,"viewMatrix",S.matrixWorldInverse);const vn=nn.map.cameraPosition;vn!==void 0&&vn.setValue(N,Kt.setFromMatrixPosition(S.matrixWorld)),dt.logarithmicDepthBuffer&&nn.setValue(N,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(A.isMeshPhongMaterial||A.isMeshToonMaterial||A.isMeshLambertMaterial||A.isMeshBasicMaterial||A.isMeshStandardMaterial||A.isShaderMaterial)&&nn.setValue(N,"isOrthographic",S.isOrthographicCamera===!0),y!==S&&(y=S,Ls=!0,Fo=!0)}if(D.isSkinnedMesh){nn.setOptional(N,D,"bindMatrix"),nn.setOptional(N,D,"bindMatrixInverse");const vn=D.skeleton;vn&&(dt.floatVertexTextures?(vn.boneTexture===null&&vn.computeBoneTexture(),nn.setValue(N,"boneTexture",vn.boneTexture,R)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}D.isBatchedMesh&&(nn.setOptional(N,D,"batchingTexture"),nn.setValue(N,"batchingTexture",D._matricesTexture,R));const zo=st.morphAttributes;if((zo.position!==void 0||zo.normal!==void 0||zo.color!==void 0&&dt.isWebGL2===!0)&&rt.update(D,st,Nn),(Ls||le.receiveShadow!==D.receiveShadow)&&(le.receiveShadow=D.receiveShadow,nn.setValue(N,"receiveShadow",D.receiveShadow)),A.isMeshGouraudMaterial&&A.envMap!==null&&(vi.envMap.value=Yt,vi.flipEnvMap.value=Yt.isCubeTexture&&Yt.isRenderTargetTexture===!1?-1:1),Ls&&(nn.setValue(N,"toneMappingExposure",x.toneMappingExposure),le.needsLights&&ve(vi,Fo),ot&&A.fog===!0&&tt.refreshFogUniforms(vi,ot),tt.refreshMaterialUniforms(vi,A,vt,Y,Ot),lo.upload(N,Pt(le),vi,R)),A.isShaderMaterial&&A.uniformsNeedUpdate===!0&&(lo.upload(N,Pt(le),vi,R),A.uniformsNeedUpdate=!1),A.isSpriteMaterial&&nn.setValue(N,"center",D.center),nn.setValue(N,"modelViewMatrix",D.modelViewMatrix),nn.setValue(N,"normalMatrix",D.normalMatrix),nn.setValue(N,"modelMatrix",D.matrixWorld),A.isShaderMaterial||A.isRawShaderMaterial){const vn=A.uniformsGroups;for(let Oo=0,Vh=vn.length;Oo<Vh;Oo++)if(dt.isWebGL2){const gl=vn[Oo];at.update(gl,Nn),at.bind(gl,Nn)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Nn}function ve(S,q){S.ambientLightColor.needsUpdate=q,S.lightProbe.needsUpdate=q,S.directionalLights.needsUpdate=q,S.directionalLightShadows.needsUpdate=q,S.pointLights.needsUpdate=q,S.pointLightShadows.needsUpdate=q,S.spotLights.needsUpdate=q,S.spotLightShadows.needsUpdate=q,S.rectAreaLights.needsUpdate=q,S.hemisphereLights.needsUpdate=q}function ut(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(S,q,st){kt.get(S.texture).__webglTexture=q,kt.get(S.depthTexture).__webglTexture=st;const A=kt.get(S);A.__hasExternalTextures=!0,A.__hasExternalTextures&&(A.__autoAllocateDepthBuffer=st===void 0,A.__autoAllocateDepthBuffer||ht.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),A.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(S,q){const st=kt.get(S);st.__webglFramebuffer=q,st.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(S,q=0,st=0){P=S,O=q,T=st;let A=!0,D=null,ot=!1,Et=!1;if(S){const Yt=kt.get(S);Yt.__useDefaultFramebuffer!==void 0?(gt.bindFramebuffer(N.FRAMEBUFFER,null),A=!1):Yt.__webglFramebuffer===void 0?R.setupRenderTarget(S):Yt.__hasExternalTextures&&R.rebindTextures(S,kt.get(S.texture).__webglTexture,kt.get(S.depthTexture).__webglTexture);const Zt=S.texture;(Zt.isData3DTexture||Zt.isDataArrayTexture||Zt.isCompressedArrayTexture)&&(Et=!0);const jt=kt.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(jt[q])?D=jt[q][st]:D=jt[q],ot=!0):dt.isWebGL2&&S.samples>0&&R.useMultisampledRTT(S)===!1?D=kt.get(S).__webglMultisampledFramebuffer:Array.isArray(jt)?D=jt[st]:D=jt,E.copy(S.viewport),$.copy(S.scissor),k=S.scissorTest}else E.copy(ft).multiplyScalar(vt).floor(),$.copy(mt).multiplyScalar(vt).floor(),k=At;if(gt.bindFramebuffer(N.FRAMEBUFFER,D)&&dt.drawBuffers&&A&&gt.drawBuffers(S,D),gt.viewport(E),gt.scissor($),gt.setScissorTest(k),ot){const Yt=kt.get(S.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+q,Yt.__webglTexture,st)}else if(Et){const Yt=kt.get(S.texture),Zt=q||0;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,Yt.__webglTexture,st||0,Zt)}F=-1},this.readRenderTargetPixels=function(S,q,st,A,D,ot,Et){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Nt=kt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Et!==void 0&&(Nt=Nt[Et]),Nt){gt.bindFramebuffer(N.FRAMEBUFFER,Nt);try{const Yt=S.texture,Zt=Yt.format,jt=Yt.type;if(Zt!==1023&&K.convert(Zt)!==N.getParameter(N.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}const Lt=jt===1016&&(ht.has("EXT_color_buffer_half_float")||dt.isWebGL2&&ht.has("EXT_color_buffer_float"));if(jt!==1009&&K.convert(jt)!==N.getParameter(N.IMPLEMENTATION_COLOR_READ_TYPE)&&!(jt===1015&&(dt.isWebGL2||ht.has("OES_texture_float")||ht.has("WEBGL_color_buffer_float")))&&!Lt){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=S.width-A&&st>=0&&st<=S.height-D&&N.readPixels(q,st,A,D,K.convert(Zt),K.convert(jt),ot)}finally{const Yt=P!==null?kt.get(P).__webglFramebuffer:null;gt.bindFramebuffer(N.FRAMEBUFFER,Yt)}}},this.copyFramebufferToTexture=function(S,q,st=0){const A=Math.pow(2,-st),D=Math.floor(q.image.width*A),ot=Math.floor(q.image.height*A);R.setTexture2D(q,0),N.copyTexSubImage2D(N.TEXTURE_2D,st,0,0,S.x,S.y,D,ot),gt.unbindTexture()},this.copyTextureToTexture=function(S,q,st,A=0){const D=q.image.width,ot=q.image.height,Et=K.convert(st.format),Nt=K.convert(st.type);R.setTexture2D(st,0),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,st.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,st.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,st.unpackAlignment),q.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,A,S.x,S.y,D,ot,Et,Nt,q.image.data):q.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,A,S.x,S.y,q.mipmaps[0].width,q.mipmaps[0].height,Et,q.mipmaps[0].data):N.texSubImage2D(N.TEXTURE_2D,A,S.x,S.y,Et,Nt,q.image),A===0&&st.generateMipmaps&&N.generateMipmap(N.TEXTURE_2D),gt.unbindTexture()},this.copyTextureToTexture3D=function(S,q,st,A,D=0){if(x.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}const ot=S.max.x-S.min.x+1,Et=S.max.y-S.min.y+1,Nt=S.max.z-S.min.z+1,Yt=K.convert(A.format),Zt=K.convert(A.type);let jt;if(A.isData3DTexture)R.setTexture3D(A,0),jt=N.TEXTURE_3D;else if(A.isDataArrayTexture||A.isCompressedArrayTexture)R.setTexture2DArray(A,0),jt=N.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,A.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,A.unpackAlignment);const Lt=N.getParameter(N.UNPACK_ROW_LENGTH),ne=N.getParameter(N.UNPACK_IMAGE_HEIGHT),de=N.getParameter(N.UNPACK_SKIP_PIXELS),xe=N.getParameter(N.UNPACK_SKIP_ROWS),He=N.getParameter(N.UNPACK_SKIP_IMAGES),Ee=st.isCompressedTexture?st.mipmaps[D]:st.image;N.pixelStorei(N.UNPACK_ROW_LENGTH,Ee.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Ee.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,S.min.x),N.pixelStorei(N.UNPACK_SKIP_ROWS,S.min.y),N.pixelStorei(N.UNPACK_SKIP_IMAGES,S.min.z),st.isDataTexture||st.isData3DTexture?N.texSubImage3D(jt,D,q.x,q.y,q.z,ot,Et,Nt,Yt,Zt,Ee.data):st.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),N.compressedTexSubImage3D(jt,D,q.x,q.y,q.z,ot,Et,Nt,Yt,Ee.data)):N.texSubImage3D(jt,D,q.x,q.y,q.z,ot,Et,Nt,Yt,Zt,Ee),N.pixelStorei(N.UNPACK_ROW_LENGTH,Lt),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,ne),N.pixelStorei(N.UNPACK_SKIP_PIXELS,de),N.pixelStorei(N.UNPACK_SKIP_ROWS,xe),N.pixelStorei(N.UNPACK_SKIP_IMAGES,He),D===0&&A.generateMipmaps&&N.generateMipmap(jt),gt.unbindTexture()},this.initTexture=function(S){S.isCubeTexture?R.setTextureCube(S,0):S.isData3DTexture?R.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?R.setTexture2DArray(S,0):R.setTexture2D(S,0),gt.unbindTexture()},this.resetState=function(){O=0,T=0,P=null,gt.reset(),J.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return 2e3}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=t===Ha?"display-p3":"srgb",e.unpackColorSpace=we.workingColorSpace===To?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===Ge?3001:3e3}set outputEncoding(t){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=t===3001?Ge:Kn}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}}class J0 extends $a{}J0.prototype.isWebGL1Renderer=!0;class Fi{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new ee(t),this.near=e,this.far=n}clone(){return new Fi(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Di extends $e{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e}}class Z0{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=35044,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=Jn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Jn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Jn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const an=new z;class xo{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)an.fromBufferAttribute(this,e),an.applyMatrix4(t),this.setXYZ(e,an.x,an.y,an.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)an.fromBufferAttribute(this,e),an.applyNormalMatrix(t),this.setXYZ(e,an.x,an.y,an.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)an.fromBufferAttribute(this,e),an.transformDirection(t),this.setXYZ(e,an.x,an.y,an.z);return this}setX(t,e){return this.normalized&&(e=Ae(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Ae(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Ae(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Ae(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=qn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=qn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=qn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=qn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ae(e,this.array),n=Ae(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ae(e,this.array),n=Ae(n,this.array),i=Ae(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ae(e,this.array),n=Ae(n,this.array),i=Ae(i,this.array),r=Ae(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new Ie(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new xo(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Ya extends pi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ee(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let ts;const Fs=new z,es=new z,ns=new z,is=new Ut,zs=new Ut,oh=new _e,Hr=new z,Os=new z,Vr=new z,nc=new Ut,ca=new Ut,ic=new Ut;class ah extends $e{constructor(t=new Ya){if(super(),this.isSprite=!0,this.type="Sprite",ts===void 0){ts=new Pe;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Z0(e,5);ts.setIndex([0,1,2,0,2,3]),ts.setAttribute("position",new xo(n,3,0,!1)),ts.setAttribute("uv",new xo(n,2,3,!1))}this.geometry=ts,this.material=t,this.center=new Ut(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),es.setFromMatrixScale(this.matrixWorld),oh.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ns.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&es.multiplyScalar(-ns.z);const n=this.material.rotation;let i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));const o=this.center;Wr(Hr.set(-.5,-.5,0),ns,o,es,i,r),Wr(Os.set(.5,-.5,0),ns,o,es,i,r),Wr(Vr.set(.5,.5,0),ns,o,es,i,r),nc.set(0,0),ca.set(1,0),ic.set(1,1);let a=t.ray.intersectTriangle(Hr,Os,Vr,!1,Fs);if(a===null&&(Wr(Os.set(-.5,.5,0),ns,o,es,i,r),ca.set(0,1),a=t.ray.intersectTriangle(Hr,Vr,Os,!1,Fs),a===null))return;const l=t.ray.origin.distanceTo(Fs);l<t.near||l>t.far||e.push({distance:l,point:Fs.clone(),uv:mn.getInterpolation(Fs,Hr,Os,Vr,nc,ca,ic,new Ut),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Wr(s,t,e,n,i,r){is.subVectors(s,e).addScalar(.5).multiply(n),i!==void 0?(zs.x=r*is.x-i*is.y,zs.y=i*is.x+r*is.y):zs.copy(is),s.copy(t),s.x+=zs.x,s.y+=zs.y,s.applyMatrix4(oh)}class sc extends Ie{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const ss=new _e,rc=new _e,Xr=[],oc=new Ii,K0=new _e,Bs=new re,ks=new Ni;class rr extends re{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new sc(new Float32Array(n*16),16),this.instanceColor=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,K0)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ii),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ss),oc.copy(t.boundingBox).applyMatrix4(ss),this.boundingBox.union(oc)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ni),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ss),ks.copy(t.boundingSphere).applyMatrix4(ss),this.boundingSphere.union(ks)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}raycast(t,e){const n=this.matrixWorld,i=this.count;if(Bs.geometry=this.geometry,Bs.material=this.material,Bs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ks.copy(this.boundingSphere),ks.applyMatrix4(n),t.ray.intersectsSphere(ks)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,ss),rc.multiplyMatrices(n,ss),Bs.matrixWorld=rc,Bs.raycast(t,Xr);for(let o=0,a=Xr.length;o<a;o++){const l=Xr[o];l.instanceId=r,l.object=this,e.push(l)}Xr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new sc(new Float32Array(this.instanceMatrix.count*3),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}}class ja extends pi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ee(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const ac=new z,lc=new z,cc=new _e,ha=new Ao,qr=new Ni;class Q0 extends $e{constructor(t=new Pe,e=new ja){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)ac.fromBufferAttribute(e,i-1),lc.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=ac.distanceTo(lc);t.setAttribute("lineDistance",new ue(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),qr.copy(n.boundingSphere),qr.applyMatrix4(i),qr.radius+=r,t.ray.intersectsSphere(qr)===!1)return;cc.copy(i).invert(),ha.copy(t.ray).applyMatrix4(cc);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=new z,h=new z,u=new z,d=new z,p=this.isLineSegments?2:1,g=n.index,m=n.attributes.position;if(g!==null){const f=Math.max(0,o.start),_=Math.min(g.count,o.start+o.count);for(let x=f,b=_-1;x<b;x+=p){const O=g.getX(x),T=g.getX(x+1);if(c.fromBufferAttribute(m,O),h.fromBufferAttribute(m,T),ha.distanceSqToSegment(c,h,d,u)>l)continue;d.applyMatrix4(this.matrixWorld);const F=t.ray.origin.distanceTo(d);F<t.near||F>t.far||e.push({distance:F,point:u.clone().applyMatrix4(this.matrixWorld),index:x,face:null,faceIndex:null,object:this})}}else{const f=Math.max(0,o.start),_=Math.min(m.count,o.start+o.count);for(let x=f,b=_-1;x<b;x+=p){if(c.fromBufferAttribute(m,x),h.fromBufferAttribute(m,x+1),ha.distanceSqToSegment(c,h,d,u)>l)continue;d.applyMatrix4(this.matrixWorld);const T=t.ray.origin.distanceTo(d);T<t.near||T>t.far||e.push({distance:T,point:u.clone().applyMatrix4(this.matrixWorld),index:x,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}const hc=new z,uc=new z;class lh extends Q0{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)hc.fromBufferAttribute(e,i),uc.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+hc.distanceTo(uc);t.setAttribute("lineDistance",new ue(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Ro extends pi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ee(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const fc=new _e,Aa=new Ao,$r=new Ni,Yr=new z;class Ja extends $e{constructor(t=new Pe,e=new Ro){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),$r.copy(n.boundingSphere),$r.applyMatrix4(i),$r.radius+=r,t.ray.intersectsSphere($r)===!1)return;fc.copy(i).invert(),Aa.copy(t.ray).applyMatrix4(fc);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){const d=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let g=d,v=p;g<v;g++){const m=c.getX(g);Yr.fromBufferAttribute(u,m),dc(Yr,m,l,i,t,e,this)}}else{const d=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let g=d,v=p;g<v;g++)Yr.fromBufferAttribute(u,g),dc(Yr,g,l,i,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function dc(s,t,e,n,i,r,o){const a=Aa.distanceSqToPoint(s);if(a<e){const l=new z;Aa.closestPointToPoint(s,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,object:o})}}class Za extends fn{constructor(t,e,n,i,r,o,a,l,c){super(t,e,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class In{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let i=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);const h=n[i],d=n[i+1]-h,p=(o-h)/d;return(i+p)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);const o=this.getPoint(i),a=this.getPoint(r),l=e||(o.isVector2?new Ut:new z);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new z,i=[],r=[],o=[],a=new z,l=new _e;for(let p=0;p<=t;p++){const g=p/t;i[p]=this.getTangentAt(g,new z)}r[0]=new z,o[0]=new z;let c=Number.MAX_VALUE;const h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(i[p-1],i[p]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(tn(i[p-1].dot(i[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(a,g))}o[p].crossVectors(i[p],r[p])}if(e===!0){let p=Math.acos(tn(r[0].dot(r[t]),-1,1));p/=t,i[0].dot(a.crossVectors(r[0],r[t]))>0&&(p=-p);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(i[g],p*g)),o[g].crossVectors(i[g],r[g])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Ka extends In{constructor(t=0,e=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e){const n=e||new Ut,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);const a=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*h-p*u+this.aX,c=d*u+p*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class tm extends Ka{constructor(t,e,n,i,r,o){super(t,e,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Qa(){let s=0,t=0,e=0,n=0;function i(r,o,a,l){s=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){i(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,p=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,p*=h,i(o,a,d,p)},calc:function(r){const o=r*r,a=o*r;return s+t*r+e*o+n*a}}}const jr=new z,ua=new Qa,fa=new Qa,da=new Qa;class Ca extends In{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new z){const n=e,i=this.points,r=i.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%r]:(jr.subVectors(i[0],i[1]).add(i[0]),c=jr);const u=i[a%r],d=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(jr.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=jr),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(u),p),v=Math.pow(u.distanceToSquared(d),p),m=Math.pow(d.distanceToSquared(h),p);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),ua.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,v,m),fa.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,v,m),da.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,v,m)}else this.curveType==="catmullrom"&&(ua.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),fa.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),da.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(ua.calc(l),fa.calc(l),da.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new z().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function pc(s,t,e,n,i){const r=(n-t)*.5,o=(i-e)*.5,a=s*s,l=s*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*s+e}function em(s,t){const e=1-s;return e*e*t}function nm(s,t){return 2*(1-s)*s*t}function im(s,t){return s*s*t}function Ks(s,t,e,n){return em(s,t)+nm(s,e)+im(s,n)}function sm(s,t){const e=1-s;return e*e*e*t}function rm(s,t){const e=1-s;return 3*e*e*s*t}function om(s,t){return 3*(1-s)*s*s*t}function am(s,t){return s*s*s*t}function Qs(s,t,e,n,i){return sm(s,t)+rm(s,e)+om(s,n)+am(s,i)}class ch extends In{constructor(t=new Ut,e=new Ut,n=new Ut,i=new Ut){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new Ut){const n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Qs(t,i.x,r.x,o.x,a.x),Qs(t,i.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class lm extends In{constructor(t=new z,e=new z,n=new z,i=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new z){const n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Qs(t,i.x,r.x,o.x,a.x),Qs(t,i.y,r.y,o.y,a.y),Qs(t,i.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class hh extends In{constructor(t=new Ut,e=new Ut){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Ut){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Ut){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class cm extends In{constructor(t=new z,e=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new z){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new z){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class uh extends In{constructor(t=new Ut,e=new Ut,n=new Ut){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Ut){const n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(Ks(t,i.x,r.x,o.x),Ks(t,i.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class hm extends In{constructor(t=new z,e=new z,n=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new z){const n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(Ks(t,i.x,r.x,o.x),Ks(t,i.y,r.y,o.y),Ks(t,i.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class fh extends In{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Ut){const n=e,i=this.points,r=(i.length-1)*t,o=Math.floor(r),a=r-o,l=i[o===0?o:o-1],c=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(pc(a,l.x,c.x,h.x,u.x),pc(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new Ut().fromArray(i))}return this}}var Ra=Object.freeze({__proto__:null,ArcCurve:tm,CatmullRomCurve3:Ca,CubicBezierCurve:ch,CubicBezierCurve3:lm,EllipseCurve:Ka,LineCurve:hh,LineCurve3:cm,QuadraticBezierCurve:uh,QuadraticBezierCurve3:hm,SplineCurve:fh});class um extends In{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ra[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),i=this.getCurveLengths();let r=0;for(;r<i.length;){if(i[r]>=n){const o=i[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let i=0,r=this.curves;i<r.length;i++){const o=r[i],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(new Ra[i.type]().fromJSON(i))}return this}}class _o extends um{constructor(t){super(),this.type="Path",this.currentPoint=new Ut,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new hh(this.currentPoint.clone(),new Ut(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){const r=new uh(this.currentPoint.clone(),new Ut(t,e),new Ut(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,o){const a=new ch(this.currentPoint.clone(),new Ut(t,e),new Ut(n,i),new Ut(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new fh(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,i,r,o),this}absarc(t,e,n,i,r,o){return this.absellipse(t,e,n,n,i,r,o),this}ellipse(t,e,n,i,r,o,a,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,r,o,a,l),this}absellipse(t,e,n,i,r,o,a,l){const c=new Ka(t,e,n,i,r,o,a,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class tl extends Pe{constructor(t=[new Ut(0,-.5),new Ut(.5,0),new Ut(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=tn(i,0,Math.PI*2);const r=[],o=[],a=[],l=[],c=[],h=1/e,u=new z,d=new Ut,p=new z,g=new z,v=new z;let m=0,f=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:m=t[_+1].x-t[_].x,f=t[_+1].y-t[_].y,p.x=f*1,p.y=-m,p.z=f*0,v.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case t.length-1:l.push(v.x,v.y,v.z);break;default:m=t[_+1].x-t[_].x,f=t[_+1].y-t[_].y,p.x=f*1,p.y=-m,p.z=f*0,g.copy(p),p.x+=v.x,p.y+=v.y,p.z+=v.z,p.normalize(),l.push(p.x,p.y,p.z),v.copy(g)}for(let _=0;_<=e;_++){const x=n+_*h*i,b=Math.sin(x),O=Math.cos(x);for(let T=0;T<=t.length-1;T++){u.x=t[T].x*b,u.y=t[T].y,u.z=t[T].x*O,o.push(u.x,u.y,u.z),d.x=_/e,d.y=T/(t.length-1),a.push(d.x,d.y);const P=l[3*T+0]*b,F=l[3*T+1],y=l[3*T+0]*O;c.push(P,F,y)}}for(let _=0;_<e;_++)for(let x=0;x<t.length-1;x++){const b=x+_*t.length,O=b,T=b+t.length,P=b+t.length+1,F=b+1;r.push(O,T,F),r.push(P,F,T)}this.setIndex(r),this.setAttribute("position",new ue(o,3)),this.setAttribute("uv",new ue(a,2)),this.setAttribute("normal",new ue(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new tl(t.points,t.segments,t.phiStart,t.phiLength)}}class el extends tl{constructor(t=1,e=1,n=4,i=8){const r=new _o;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:i}}static fromJSON(t){return new el(t.radius,t.length,t.capSegments,t.radialSegments)}}class on extends Pe{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);const r=[],o=[],a=[],l=[],c=new z,h=new Ut;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){const p=n+u/e*i;c.x=t*Math.cos(p),c.y=t*Math.sin(p),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ue(o,3)),this.setAttribute("normal",new ue(a,3)),this.setAttribute("uv",new ue(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new on(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class zi extends Pe{constructor(t=1,e=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;i=Math.floor(i),r=Math.floor(r);const h=[],u=[],d=[],p=[];let g=0;const v=[],m=n/2;let f=0;_(),o===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new ue(u,3)),this.setAttribute("normal",new ue(d,3)),this.setAttribute("uv",new ue(p,2));function _(){const b=new z,O=new z;let T=0;const P=(e-t)/n;for(let F=0;F<=r;F++){const y=[],E=F/r,$=E*(e-t)+t;for(let k=0;k<=i;k++){const it=k/i,I=it*l+a,B=Math.sin(I),Y=Math.cos(I);O.x=$*B,O.y=-E*n+m,O.z=$*Y,u.push(O.x,O.y,O.z),b.set(B,P,Y).normalize(),d.push(b.x,b.y,b.z),p.push(it,1-E),y.push(g++)}v.push(y)}for(let F=0;F<i;F++)for(let y=0;y<r;y++){const E=v[y][F],$=v[y+1][F],k=v[y+1][F+1],it=v[y][F+1];h.push(E,$,it),h.push($,k,it),T+=6}c.addGroup(f,T,0),f+=T}function x(b){const O=g,T=new Ut,P=new z;let F=0;const y=b===!0?t:e,E=b===!0?1:-1;for(let k=1;k<=i;k++)u.push(0,m*E,0),d.push(0,E,0),p.push(.5,.5),g++;const $=g;for(let k=0;k<=i;k++){const I=k/i*l+a,B=Math.cos(I),Y=Math.sin(I);P.x=y*Y,P.y=m*E,P.z=y*B,u.push(P.x,P.y,P.z),d.push(0,E,0),T.x=B*.5+.5,T.y=Y*.5*E+.5,p.push(T.x,T.y),g++}for(let k=0;k<i;k++){const it=O+k,I=$+k;b===!0?h.push(I,I+1,it):h.push(I+1,I,it),F+=3}c.addGroup(f,F,b===!0?1:2),f+=F}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new zi(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class pr extends zi{constructor(t=1,e=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new pr(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Po extends Pe{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const r=[],o=[];a(i),c(n),h(),this.setAttribute("position",new ue(r,3)),this.setAttribute("normal",new ue(r.slice(),3)),this.setAttribute("uv",new ue(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(_){const x=new z,b=new z,O=new z;for(let T=0;T<e.length;T+=3)p(e[T+0],x),p(e[T+1],b),p(e[T+2],O),l(x,b,O,_)}function l(_,x,b,O){const T=O+1,P=[];for(let F=0;F<=T;F++){P[F]=[];const y=_.clone().lerp(b,F/T),E=x.clone().lerp(b,F/T),$=T-F;for(let k=0;k<=$;k++)k===0&&F===T?P[F][k]=y:P[F][k]=y.clone().lerp(E,k/$)}for(let F=0;F<T;F++)for(let y=0;y<2*(T-F)-1;y++){const E=Math.floor(y/2);y%2===0?(d(P[F][E+1]),d(P[F+1][E]),d(P[F][E])):(d(P[F][E+1]),d(P[F+1][E+1]),d(P[F+1][E]))}}function c(_){const x=new z;for(let b=0;b<r.length;b+=3)x.x=r[b+0],x.y=r[b+1],x.z=r[b+2],x.normalize().multiplyScalar(_),r[b+0]=x.x,r[b+1]=x.y,r[b+2]=x.z}function h(){const _=new z;for(let x=0;x<r.length;x+=3){_.x=r[x+0],_.y=r[x+1],_.z=r[x+2];const b=m(_)/2/Math.PI+.5,O=f(_)/Math.PI+.5;o.push(b,1-O)}g(),u()}function u(){for(let _=0;_<o.length;_+=6){const x=o[_+0],b=o[_+2],O=o[_+4],T=Math.max(x,b,O),P=Math.min(x,b,O);T>.9&&P<.1&&(x<.2&&(o[_+0]+=1),b<.2&&(o[_+2]+=1),O<.2&&(o[_+4]+=1))}}function d(_){r.push(_.x,_.y,_.z)}function p(_,x){const b=_*3;x.x=t[b+0],x.y=t[b+1],x.z=t[b+2]}function g(){const _=new z,x=new z,b=new z,O=new z,T=new Ut,P=new Ut,F=new Ut;for(let y=0,E=0;y<r.length;y+=9,E+=6){_.set(r[y+0],r[y+1],r[y+2]),x.set(r[y+3],r[y+4],r[y+5]),b.set(r[y+6],r[y+7],r[y+8]),T.set(o[E+0],o[E+1]),P.set(o[E+2],o[E+3]),F.set(o[E+4],o[E+5]),O.copy(_).add(x).add(b).divideScalar(3);const $=m(O);v(T,E+0,_,$),v(P,E+2,x,$),v(F,E+4,b,$)}}function v(_,x,b,O){O<0&&_.x===1&&(o[x]=_.x-1),b.x===0&&b.z===0&&(o[x]=O/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function f(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Po(t.vertices,t.indices,t.radius,t.details)}}const Jr=new z,Zr=new z,pa=new z,Kr=new mn;class fm extends Pe{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){const i=Math.pow(10,4),r=Math.cos(ao*e),o=t.getIndex(),a=t.getAttribute("position"),l=o?o.count:a.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),d={},p=[];for(let g=0;g<l;g+=3){o?(c[0]=o.getX(g),c[1]=o.getX(g+1),c[2]=o.getX(g+2)):(c[0]=g,c[1]=g+1,c[2]=g+2);const{a:v,b:m,c:f}=Kr;if(v.fromBufferAttribute(a,c[0]),m.fromBufferAttribute(a,c[1]),f.fromBufferAttribute(a,c[2]),Kr.getNormal(pa),u[0]=`${Math.round(v.x*i)},${Math.round(v.y*i)},${Math.round(v.z*i)}`,u[1]=`${Math.round(m.x*i)},${Math.round(m.y*i)},${Math.round(m.z*i)}`,u[2]=`${Math.round(f.x*i)},${Math.round(f.y*i)},${Math.round(f.z*i)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let _=0;_<3;_++){const x=(_+1)%3,b=u[_],O=u[x],T=Kr[h[_]],P=Kr[h[x]],F=`${b}_${O}`,y=`${O}_${b}`;y in d&&d[y]?(pa.dot(d[y].normal)<=r&&(p.push(T.x,T.y,T.z),p.push(P.x,P.y,P.z)),d[y]=null):F in d||(d[F]={index0:c[_],index1:c[x],normal:pa.clone()})}}for(const g in d)if(d[g]){const{index0:v,index1:m}=d[g];Jr.fromBufferAttribute(a,v),Zr.fromBufferAttribute(a,m),p.push(Jr.x,Jr.y,Jr.z),p.push(Zr.x,Zr.y,Zr.z)}this.setAttribute("position",new ue(p,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}}class hi extends _o{constructor(t){super(t),this.uuid=Jn(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(new _o().fromJSON(i))}return this}}const dm={triangulate:function(s,t,e=2){const n=t&&t.length,i=n?t[0]*e:s.length;let r=dh(s,0,i,e,!0);const o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,u,d,p;if(n&&(r=xm(s,t,r,e)),s.length>80*e){a=c=s[0],l=h=s[1];for(let g=e;g<i;g+=e)u=s[g],d=s[g+1],u<a&&(a=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);p=Math.max(c-a,h-l),p=p!==0?32767/p:0}return or(r,o,e,a,l,p,0),o}};function dh(s,t,e,n,i){let r,o;if(i===Rm(s,t,e,n)>0)for(r=t;r<e;r+=n)o=mc(r,s[r],s[r+1],o);else for(r=e-n;r>=t;r-=n)o=mc(r,s[r],s[r+1],o);return o&&Lo(o,o.next)&&(lr(o),o=o.next),o}function Ui(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(Lo(e,e.next)||ze(e.prev,e,e.next)===0)){if(lr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function or(s,t,e,n,i,r,o){if(!s)return;!o&&r&&Sm(s,n,i,r);let a=s,l,c;for(;s.prev!==s.next;){if(l=s.prev,c=s.next,r?mm(s,n,i,r):pm(s)){t.push(l.i/e|0),t.push(s.i/e|0),t.push(c.i/e|0),lr(s),s=c.next,a=c.next;continue}if(s=c,s===a){o?o===1?(s=gm(Ui(s),t,e),or(s,t,e,n,i,r,2)):o===2&&vm(s,t,e,n,i,r):or(Ui(s),t,e,n,i,r,1);break}}}function pm(s){const t=s.prev,e=s,n=s.next;if(ze(t,e,n)>=0)return!1;const i=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=i<r?i<o?i:o:r<o?r:o,u=a<l?a<c?a:c:l<c?l:c,d=i>r?i>o?i:o:r>o?r:o,p=a>l?a>c?a:c:l>c?l:c;let g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=p&&us(i,a,r,l,o,c,g.x,g.y)&&ze(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function mm(s,t,e,n){const i=s.prev,r=s,o=s.next;if(ze(i,r,o)>=0)return!1;const a=i.x,l=r.x,c=o.x,h=i.y,u=r.y,d=o.y,p=a<l?a<c?a:c:l<c?l:c,g=h<u?h<d?h:d:u<d?u:d,v=a>l?a>c?a:c:l>c?l:c,m=h>u?h>d?h:d:u>d?u:d,f=Pa(p,g,t,e,n),_=Pa(v,m,t,e,n);let x=s.prevZ,b=s.nextZ;for(;x&&x.z>=f&&b&&b.z<=_;){if(x.x>=p&&x.x<=v&&x.y>=g&&x.y<=m&&x!==i&&x!==o&&us(a,h,l,u,c,d,x.x,x.y)&&ze(x.prev,x,x.next)>=0||(x=x.prevZ,b.x>=p&&b.x<=v&&b.y>=g&&b.y<=m&&b!==i&&b!==o&&us(a,h,l,u,c,d,b.x,b.y)&&ze(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;x&&x.z>=f;){if(x.x>=p&&x.x<=v&&x.y>=g&&x.y<=m&&x!==i&&x!==o&&us(a,h,l,u,c,d,x.x,x.y)&&ze(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;b&&b.z<=_;){if(b.x>=p&&b.x<=v&&b.y>=g&&b.y<=m&&b!==i&&b!==o&&us(a,h,l,u,c,d,b.x,b.y)&&ze(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function gm(s,t,e){let n=s;do{const i=n.prev,r=n.next.next;!Lo(i,r)&&ph(i,n,n.next,r)&&ar(i,r)&&ar(r,i)&&(t.push(i.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),lr(n),lr(n.next),n=s=r),n=n.next}while(n!==s);return Ui(n)}function vm(s,t,e,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Tm(o,a)){let l=mh(o,a);o=Ui(o,o.next),l=Ui(l,l.next),or(o,t,e,n,i,r,0),or(l,t,e,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function xm(s,t,e,n){const i=[];let r,o,a,l,c;for(r=0,o=t.length;r<o;r++)a=t[r]*n,l=r<o-1?t[r+1]*n:s.length,c=dh(s,a,l,n,!1),c===c.next&&(c.steiner=!0),i.push(Em(c));for(i.sort(_m),r=0;r<i.length;r++)e=ym(i[r],e);return e}function _m(s,t){return s.x-t.x}function ym(s,t){const e=Mm(s,t);if(!e)return t;const n=mh(e,s);return Ui(n,n.next),Ui(e,e.next)}function Mm(s,t){let e=t,n=-1/0,i;const r=s.x,o=s.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){const d=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=r&&d>n&&(n=d,i=e.x<e.next.x?e:e.next,d===r))return i}e=e.next}while(e!==t);if(!i)return null;const a=i,l=i.x,c=i.y;let h=1/0,u;e=i;do r>=e.x&&e.x>=l&&r!==e.x&&us(o<c?r:n,o,l,c,o<c?n:r,o,e.x,e.y)&&(u=Math.abs(o-e.y)/(r-e.x),ar(e,s)&&(u<h||u===h&&(e.x>i.x||e.x===i.x&&bm(i,e)))&&(i=e,h=u)),e=e.next;while(e!==a);return i}function bm(s,t){return ze(s.prev,s,t.prev)<0&&ze(t.next,s,s.next)<0}function Sm(s,t,e,n){let i=s;do i.z===0&&(i.z=Pa(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,wm(i)}function wm(s){let t,e,n,i,r,o,a,l,c=1;do{for(e=s,s=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<c&&(a++,n=n.nextZ,!!n);t++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||e.z<=n.z)?(i=e,e=e.nextZ,a--):(i=n,n=n.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;e=n}r.nextZ=null,c*=2}while(o>1);return s}function Pa(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function Em(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function us(s,t,e,n,i,r,o,a){return(i-o)*(t-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(i-o)*(n-a)}function Tm(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!Am(s,t)&&(ar(s,t)&&ar(t,s)&&Cm(s,t)&&(ze(s.prev,s,t.prev)||ze(s,t.prev,t))||Lo(s,t)&&ze(s.prev,s,s.next)>0&&ze(t.prev,t,t.next)>0)}function ze(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function Lo(s,t){return s.x===t.x&&s.y===t.y}function ph(s,t,e,n){const i=to(ze(s,t,e)),r=to(ze(s,t,n)),o=to(ze(e,n,s)),a=to(ze(e,n,t));return!!(i!==r&&o!==a||i===0&&Qr(s,e,t)||r===0&&Qr(s,n,t)||o===0&&Qr(e,s,n)||a===0&&Qr(e,t,n))}function Qr(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function to(s){return s>0?1:s<0?-1:0}function Am(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&ph(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function ar(s,t){return ze(s.prev,s,s.next)<0?ze(s,t,s.next)>=0&&ze(s,s.prev,t)>=0:ze(s,t,s.prev)<0||ze(s,s.next,t)<0}function Cm(s,t){let e=s,n=!1;const i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function mh(s,t){const e=new La(s.i,s.x,s.y),n=new La(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function mc(s,t,e,n){const i=new La(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function lr(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function La(s,t,e){this.i=s,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Rm(s,t,e,n){let i=0;for(let r=t,o=e-n;r<e;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}class tr{static area(t){const e=t.length;let n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return tr.area(t)<0}static triangulateShape(t,e){const n=[],i=[],r=[];gc(t),vc(n,t);let o=t.length;e.forEach(gc);for(let l=0;l<e.length;l++)i.push(o),o+=e[l].length,vc(n,e[l]);const a=dm.triangulate(n,i);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}}function gc(s){const t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function vc(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}class ui extends Pe{constructor(t=new hi([new Ut(.5,.5),new Ut(-.5,.5),new Ut(-.5,-.5),new Ut(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,i=[],r=[];for(let a=0,l=t.length;a<l;a++){const c=t[a];o(c)}this.setAttribute("position",new ue(i,3)),this.setAttribute("uv",new ue(r,2)),this.computeVertexNormals();function o(a){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:p-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const f=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:Pm;let x,b=!1,O,T,P,F;f&&(x=f.getSpacedPoints(h),b=!0,d=!1,O=f.computeFrenetFrames(h,!1),T=new z,P=new z,F=new z),d||(m=0,p=0,g=0,v=0);const y=a.extractPoints(c);let E=y.shape;const $=y.holes;if(!tr.isClockWise(E)){E=E.reverse();for(let N=0,Ct=$.length;N<Ct;N++){const ht=$[N];tr.isClockWise(ht)&&($[N]=ht.reverse())}}const it=tr.triangulateShape(E,$),I=E;for(let N=0,Ct=$.length;N<Ct;N++){const ht=$[N];E=E.concat(ht)}function B(N,Ct,ht){return Ct||console.error("THREE.ExtrudeGeometry: vec does not exist"),N.clone().addScaledVector(Ct,ht)}const Y=E.length,vt=it.length;function pt(N,Ct,ht){let dt,gt,Xt;const kt=N.x-Ct.x,R=N.y-Ct.y,w=ht.x-N.x,Z=ht.y-N.y,_t=kt*kt+R*R,Tt=kt*Z-R*w;if(Math.abs(Tt)>Number.EPSILON){const G=Math.sqrt(_t),j=Math.sqrt(w*w+Z*Z),tt=Ct.x-R/G,et=Ct.y+kt/G,M=ht.x-Z/j,C=ht.y+w/j,L=((M-tt)*Z-(C-et)*w)/(kt*Z-R*w);dt=tt+kt*L-N.x,gt=et+R*L-N.y;const nt=dt*dt+gt*gt;if(nt<=2)return new Ut(dt,gt);Xt=Math.sqrt(nt/2)}else{let G=!1;kt>Number.EPSILON?w>Number.EPSILON&&(G=!0):kt<-Number.EPSILON?w<-Number.EPSILON&&(G=!0):Math.sign(R)===Math.sign(Z)&&(G=!0),G?(dt=-R,gt=kt,Xt=Math.sqrt(_t)):(dt=kt,gt=R,Xt=Math.sqrt(_t/2))}return new Ut(dt/Xt,gt/Xt)}const Mt=[];for(let N=0,Ct=I.length,ht=Ct-1,dt=N+1;N<Ct;N++,ht++,dt++)ht===Ct&&(ht=0),dt===Ct&&(dt=0),Mt[N]=pt(I[N],I[ht],I[dt]);const ft=[];let mt,At=Mt.concat();for(let N=0,Ct=$.length;N<Ct;N++){const ht=$[N];mt=[];for(let dt=0,gt=ht.length,Xt=gt-1,kt=dt+1;dt<gt;dt++,Xt++,kt++)Xt===gt&&(Xt=0),kt===gt&&(kt=0),mt[dt]=pt(ht[dt],ht[Xt],ht[kt]);ft.push(mt),At=At.concat(mt)}for(let N=0;N<m;N++){const Ct=N/m,ht=p*Math.cos(Ct*Math.PI/2),dt=g*Math.sin(Ct*Math.PI/2)+v;for(let gt=0,Xt=I.length;gt<Xt;gt++){const kt=B(I[gt],Mt[gt],dt);Gt(kt.x,kt.y,-ht)}for(let gt=0,Xt=$.length;gt<Xt;gt++){const kt=$[gt];mt=ft[gt];for(let R=0,w=kt.length;R<w;R++){const Z=B(kt[R],mt[R],dt);Gt(Z.x,Z.y,-ht)}}}const lt=g+v;for(let N=0;N<Y;N++){const Ct=d?B(E[N],At[N],lt):E[N];b?(P.copy(O.normals[0]).multiplyScalar(Ct.x),T.copy(O.binormals[0]).multiplyScalar(Ct.y),F.copy(x[0]).add(P).add(T),Gt(F.x,F.y,F.z)):Gt(Ct.x,Ct.y,0)}for(let N=1;N<=h;N++)for(let Ct=0;Ct<Y;Ct++){const ht=d?B(E[Ct],At[Ct],lt):E[Ct];b?(P.copy(O.normals[N]).multiplyScalar(ht.x),T.copy(O.binormals[N]).multiplyScalar(ht.y),F.copy(x[N]).add(P).add(T),Gt(F.x,F.y,F.z)):Gt(ht.x,ht.y,u/h*N)}for(let N=m-1;N>=0;N--){const Ct=N/m,ht=p*Math.cos(Ct*Math.PI/2),dt=g*Math.sin(Ct*Math.PI/2)+v;for(let gt=0,Xt=I.length;gt<Xt;gt++){const kt=B(I[gt],Mt[gt],dt);Gt(kt.x,kt.y,u+ht)}for(let gt=0,Xt=$.length;gt<Xt;gt++){const kt=$[gt];mt=ft[gt];for(let R=0,w=kt.length;R<w;R++){const Z=B(kt[R],mt[R],dt);b?Gt(Z.x,Z.y+x[h-1].y,x[h-1].x+ht):Gt(Z.x,Z.y,u+ht)}}}St(),Dt();function St(){const N=i.length/3;if(d){let Ct=0,ht=Y*Ct;for(let dt=0;dt<vt;dt++){const gt=it[dt];qt(gt[2]+ht,gt[1]+ht,gt[0]+ht)}Ct=h+m*2,ht=Y*Ct;for(let dt=0;dt<vt;dt++){const gt=it[dt];qt(gt[0]+ht,gt[1]+ht,gt[2]+ht)}}else{for(let Ct=0;Ct<vt;Ct++){const ht=it[Ct];qt(ht[2],ht[1],ht[0])}for(let Ct=0;Ct<vt;Ct++){const ht=it[Ct];qt(ht[0]+Y*h,ht[1]+Y*h,ht[2]+Y*h)}}n.addGroup(N,i.length/3-N,0)}function Dt(){const N=i.length/3;let Ct=0;Ot(I,Ct),Ct+=I.length;for(let ht=0,dt=$.length;ht<dt;ht++){const gt=$[ht];Ot(gt,Ct),Ct+=gt.length}n.addGroup(N,i.length/3-N,1)}function Ot(N,Ct){let ht=N.length;for(;--ht>=0;){const dt=ht;let gt=ht-1;gt<0&&(gt=N.length-1);for(let Xt=0,kt=h+m*2;Xt<kt;Xt++){const R=Y*Xt,w=Y*(Xt+1),Z=Ct+dt+R,_t=Ct+gt+R,Tt=Ct+gt+w,G=Ct+dt+w;Kt(Z,_t,Tt,G)}}}function Gt(N,Ct,ht){l.push(N),l.push(Ct),l.push(ht)}function qt(N,Ct,ht){$t(N),$t(Ct),$t(ht);const dt=i.length/3,gt=_.generateTopUV(n,i,dt-3,dt-2,dt-1);Bt(gt[0]),Bt(gt[1]),Bt(gt[2])}function Kt(N,Ct,ht,dt){$t(N),$t(Ct),$t(dt),$t(Ct),$t(ht),$t(dt);const gt=i.length/3,Xt=_.generateSideWallUV(n,i,gt-6,gt-3,gt-2,gt-1);Bt(Xt[0]),Bt(Xt[1]),Bt(Xt[3]),Bt(Xt[1]),Bt(Xt[2]),Bt(Xt[3])}function $t(N){i.push(l[N*3+0]),i.push(l[N*3+1]),i.push(l[N*3+2])}function Bt(N){r.push(N.x),r.push(N.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Lm(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,o=t.shapes.length;r<o;r++){const a=e[t.shapes[r]];n.push(a)}const i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Ra[i.type]().fromJSON(i)),new ui(n,t.options)}}const Pm={generateTopUV:function(s,t,e,n,i){const r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[i*3],h=t[i*3+1];return[new Ut(r,o),new Ut(a,l),new Ut(c,h)]},generateSideWallUV:function(s,t,e,n,i,r){const o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[i*3],p=t[i*3+1],g=t[i*3+2],v=t[r*3],m=t[r*3+1],f=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new Ut(o,1-l),new Ut(c,1-u),new Ut(d,1-g),new Ut(v,1-f)]:[new Ut(a,1-l),new Ut(h,1-u),new Ut(p,1-g),new Ut(m,1-f)]}};function Lm(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){const r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class fi extends Po{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new fi(t.radius,t.detail)}}class nl extends Po{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new nl(t.radius,t.detail)}}class xs extends Pe{constructor(t=.5,e=1,n=32,i=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);const a=[],l=[],c=[],h=[];let u=t;const d=(e-t)/i,p=new z,g=new Ut;for(let v=0;v<=i;v++){for(let m=0;m<=n;m++){const f=r+m/n*o;p.x=u*Math.cos(f),p.y=u*Math.sin(f),l.push(p.x,p.y,p.z),c.push(0,0,1),g.x=(p.x/e+1)/2,g.y=(p.y/e+1)/2,h.push(g.x,g.y)}u+=d}for(let v=0;v<i;v++){const m=v*(n+1);for(let f=0;f<n;f++){const _=f+m,x=_,b=_+n+1,O=_+n+2,T=_+1;a.push(x,b,T),a.push(b,O,T)}}this.setIndex(a),this.setAttribute("position",new ue(l,3)),this.setAttribute("normal",new ue(c,3)),this.setAttribute("uv",new ue(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new xs(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Oi extends Pe{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const h=[],u=new z,d=new z,p=[],g=[],v=[],m=[];for(let f=0;f<=n;f++){const _=[],x=f/n;let b=0;f===0&&o===0?b=.5/e:f===n&&l===Math.PI&&(b=-.5/e);for(let O=0;O<=e;O++){const T=O/e;u.x=-t*Math.cos(i+T*r)*Math.sin(o+x*a),u.y=t*Math.cos(o+x*a),u.z=t*Math.sin(i+T*r)*Math.sin(o+x*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),m.push(T+b,1-x),_.push(c++)}h.push(_)}for(let f=0;f<n;f++)for(let _=0;_<e;_++){const x=h[f][_+1],b=h[f][_],O=h[f+1][_],T=h[f+1][_+1];(f!==0||o>0)&&p.push(x,b,T),(f!==n-1||l<Math.PI)&&p.push(b,O,T)}this.setIndex(p),this.setAttribute("position",new ue(g,3)),this.setAttribute("normal",new ue(v,3)),this.setAttribute("uv",new ue(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Oi(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class il extends Pe{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);const o=[],a=[],l=[],c=[],h=new z,u=new z,d=new z;for(let p=0;p<=n;p++)for(let g=0;g<=i;g++){const v=g/i*r,m=p/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(v),u.y=(t+e*Math.cos(m))*Math.sin(v),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/i),c.push(p/n)}for(let p=1;p<=n;p++)for(let g=1;g<=i;g++){const v=(i+1)*p+g-1,m=(i+1)*(p-1)+g-1,f=(i+1)*(p-1)+g,_=(i+1)*p+g;o.push(v,m,_),o.push(m,f,_)}this.setIndex(o),this.setAttribute("position",new ue(a,3)),this.setAttribute("normal",new ue(l,3)),this.setAttribute("uv",new ue(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new il(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Dm extends qe{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Ue extends pi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new ee(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ee(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class sl extends $e{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ee(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),e}}class _s extends sl{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy($e.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ee(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const ma=new _e,xc=new z,_c=new z;class gh{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ut(512,512),this.map=null,this.mapPass=null,this.matrix=new _e,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Wa,this._frameExtents=new Ut(1,1),this._viewportCount=1,this._viewports=[new Ne(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;xc.setFromMatrixPosition(t.matrixWorld),e.position.copy(xc),_c.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(_c),e.updateMatrixWorld(),ma.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ma),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ma)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const yc=new _e,Gs=new z,ga=new z;class Um extends gh{constructor(){super(new un(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ut(4,2),this._viewportCount=6,this._viewports=[new Ne(2,1,1,1),new Ne(0,1,1,1),new Ne(3,1,1,1),new Ne(1,1,1,1),new Ne(3,0,1,1),new Ne(1,0,1,1)],this._cubeDirections=[new z(1,0,0),new z(-1,0,0),new z(0,0,1),new z(0,0,-1),new z(0,1,0),new z(0,-1,0)],this._cubeUps=[new z(0,1,0),new z(0,1,0),new z(0,1,0),new z(0,1,0),new z(0,0,1),new z(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Gs.setFromMatrixPosition(t.matrixWorld),n.position.copy(Gs),ga.copy(n.position),ga.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(ga),n.updateMatrixWorld(),i.makeTranslation(-Gs.x,-Gs.y,-Gs.z),yc.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(yc)}}class vh extends sl{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Um}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Im extends gh{constructor(){super(new Xa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class rl extends sl{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy($e.DEFAULT_UP),this.updateMatrix(),this.target=new $e,this.shadow=new Im}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Nm{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Mc(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=Mc();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function Mc(){return(typeof performance>"u"?Date:performance).now()}class Fm{constructor(t,e,n=0,i=1/0){this.ray=new Ao(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new Va,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}intersectObject(t,e=!0,n=[]){return Da(t,this,n,e),n.sort(bc),n}intersectObjects(t,e=!0,n=[]){for(let i=0,r=t.length;i<r;i++)Da(t[i],this,n,e);return n.sort(bc),n}}function bc(s,t){return s.distance-t.distance}function Da(s,t,e,n){if(s.layers.test(t.layers)&&s.raycast(t,e),n===!0){const i=s.children;for(let r=0,o=i.length;r<o;r++)Da(i[r],t,e,!0)}}class zm extends lh{constructor(t=10,e=10,n=4473924,i=8947848){n=new ee(n),i=new ee(i);const r=e/2,o=t/e,a=t/2,l=[],c=[];for(let d=0,p=0,g=-a;d<=e;d++,g+=o){l.push(-a,0,g,a,0,g),l.push(g,0,-a,g,0,a);const v=d===r?n:i;v.toArray(c,p),p+=3,v.toArray(c,p),p+=3,v.toArray(c,p),p+=3,v.toArray(c,p),p+=3}const h=new Pe;h.setAttribute("position",new ue(l,3)),h.setAttribute("color",new ue(c,3));const u=new ja({vertexColors:!0,toneMapped:!1});super(h,u),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ga}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ga);const xh={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Ps{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Om=new Xa(-1,1,1,-1,0,1);class Bm extends Pe{constructor(){super(),this.setAttribute("position",new ue([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ue([0,2,0,0,2,0],2))}}const km=new Bm;class ol{constructor(t){this._mesh=new re(km,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Om)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class Gm extends Ps{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof qe?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=vs.clone(t.uniforms),this.material=new qe({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new ol(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class Sc extends Ps{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){const i=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),r.buffers.stencil.setFunc(i.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(i.EQUAL,1,4294967295),r.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),r.buffers.stencil.setLocked(!0)}}class Hm extends Ps{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class Vm{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const n=t.getSize(new Ut);this._width=n.width,this._height=n.height,e=new bn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:1016}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Gm(xh),this.copyPass.material.blending=0,this.clock=new Nm}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let n=!1;for(let i=0,r=this.passes.length;i<r;i++){const o=this.passes[i];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Sc!==void 0&&(o instanceof Sc?n=!0:o instanceof Hm&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new Ut);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,i)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class Wm extends Ps{constructor(t,e,n=null,i=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new ee}render(t,e,n){const i=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor)),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=i}}const Xm={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new ee(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class ys extends Ps{constructor(t,e,n,i){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=i,this.resolution=t!==void 0?new Ut(t.x,t.y):new Ut(256,256),this.clearColor=new ee(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new bn(r,o,{type:1016}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const d=new bn(r,o,{type:1016});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);const p=new bn(r,o,{type:1016});p.texture.name="UnrealBloomPass.v"+u,p.texture.generateMipmaps=!1,this.renderTargetsVertical.push(p),r=Math.round(r/2),o=Math.round(o/2)}const a=Xm;this.highPassUniforms=vs.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new qe({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new Ut(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new z(1,1,1),new z(1,1,1),new z(1,1,1),new z(1,1,1),new z(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const h=xh;this.copyUniforms=vs.clone(h.uniforms),this.blendMaterial=new qe({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:2,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new ee,this.oldClearAlpha=1,this.basic=new Sn,this.fsQuad=new ol(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),i=Math.round(e/2);this.renderTargetBright.setSize(n,i);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,i),this.renderTargetsVertical[r].setSize(n,i),this.separableBlurMaterials[r].uniforms.invSize.value=new Ut(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(t,e,n,i,r){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=ys.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=ys.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),a=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=o}getSeperableBlurMaterial(t){const e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new qe({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new Ut(.5,.5)},direction:{value:new Ut(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(t){return new qe({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}ys.BlurDirectionX=new Ut(1,0);ys.BlurDirectionY=new Ut(0,1);const qm={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class $m extends Ps{constructor(){super();const t=qm;this.uniforms=vs.clone(t.uniforms),this.material=new Dm({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new ol(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},we.getTransfer(this._outputColorSpace)===Le&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===1?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===2?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===3?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===4?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===6&&(this.material.defines.AGX_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class Ym{constructor(t,e){this.ui=e,this.keys=new Set,this.mx=0,this.mz=0,this.jump=!1,this.interact=!1,this.yawD=0,this.pitchD=0,this.enabled=!0,this.touch=!1,this.joy=null,this.cam=null,this.drag=!1,this.lx=0,this.ly=0,this.zoomD=0,this.noJump=!1,addEventListener("keydown",i=>{i.target instanceof HTMLInputElement||(this.keys.add(i.code),i.code==="Space"&&(this.jump=!0,i.preventDefault()),i.code==="KeyE"&&(this.interact=!0))}),addEventListener("keyup",i=>this.keys.delete(i.code)),addEventListener("blur",()=>this.keys.clear()),t.addEventListener("pointerdown",i=>{i.pointerType==="touch"?(this.touch=!0,i.clientX<innerWidth*.45&&!this.joy?(this.joy={id:i.pointerId,ox:i.clientX,oy:i.clientY},this.showJoy(i.clientX,i.clientY)):this.cam||(this.cam={id:i.pointerId,x:i.clientX,y:i.clientY})):(this.drag=!0,this.lx=i.clientX,this.ly=i.clientY)}),addEventListener("pointermove",i=>{if(i.pointerType==="touch"){if(this.joy&&i.pointerId===this.joy.id){let r=(i.clientX-this.joy.ox)/55,o=(i.clientY-this.joy.oy)/55;const a=Math.hypot(r,o);a>1&&(r/=a,o/=a),this.mx=r,this.mz=o,this.moveJoy(r,o)}this.cam&&i.pointerId===this.cam.id&&(this.yawD-=(i.clientX-this.cam.x)*.006,this.pitchD-=(i.clientY-this.cam.y)*.005,this.cam.x=i.clientX,this.cam.y=i.clientY)}else this.drag&&(this.yawD-=(i.clientX-this.lx)*.005,this.pitchD-=(i.clientY-this.ly)*.004,this.lx=i.clientX,this.ly=i.clientY)});const n=i=>{this.drag=!1,this.joy&&i.pointerId===this.joy.id&&(this.joy=null,this.mx=this.mz=0,this.hideJoy()),this.cam&&i.pointerId===this.cam.id&&(this.cam=null)};addEventListener("pointerup",n),addEventListener("pointercancel",n),addEventListener("wheel",i=>{this.zoomD+=i.deltaY*.01},{passive:!0}),this.mkTouchUI()}mkTouchUI(){const t=document.createElement("div");t.id="touchui",t.style.cssText="display:none;position:fixed;inset:0;pointer-events:none;z-index:5",t.innerHTML='<div id="jr" style="position:absolute;width:110px;height:110px;border-radius:50%;border:2px solid rgba(255,255,255,.35);background:rgba(255,255,255,.08);display:none"><div id="jk" style="position:absolute;left:35px;top:35px;width:40px;height:40px;border-radius:50%;background:rgba(255,255,255,.5)"></div></div><button id="jb" style="position:absolute;right:22px;bottom:92px;width:84px;height:84px;border-radius:50%;background:rgba(20,34,90,.6);border:2px solid rgba(255,255,255,.6);pointer-events:auto;font-weight:900;font-size:15px;letter-spacing:0">Jump</button><button id="ib" style="position:absolute;right:118px;bottom:122px;width:66px;height:66px;border-radius:50%;background:rgba(90,70,180,.75);border:2px solid rgba(255,255,255,.6);pointer-events:auto;font-weight:900;font-size:14px;display:none">Use</button>',this.ui.appendChild(t),this.jb=t.querySelector("#jb"),this.ib=t.querySelector("#ib"),this.jr=t.querySelector("#jr"),this.jk=t.querySelector("#jk"),this.jb.addEventListener("pointerdown",e=>{e.stopPropagation(),this.jump=!0}),this.ib.addEventListener("pointerdown",e=>{e.stopPropagation(),this.interact=!0}),addEventListener("pointerdown",e=>{e.pointerType==="touch"&&(t.style.display="block")},{once:!1})}frame(){const e=!this.enabled||this.noJump?"none":"block";this.jb.style.display!==e&&(this.jb.style.display=e)}setUseVisible(t){this.ib.style.display=t&&this.touch?"block":"none"}showJoy(t,e){this.jr.style.display="block",this.jr.style.left=t-55+"px",this.jr.style.top=e-55+"px",this.jk.style.left="35px",this.jk.style.top="35px"}moveJoy(t,e){this.jk.style.left=35+t*35+"px",this.jk.style.top=35+e*35+"px"}hideJoy(){this.jr.style.display="none"}axis(){if(!this.enabled)return{x:0,z:0};const t=this.keys;let e=(t.has("KeyD")||t.has("ArrowRight")?1:0)-(t.has("KeyA")||t.has("ArrowLeft")?1:0),n=(t.has("KeyS")||t.has("ArrowDown")?1:0)-(t.has("KeyW")||t.has("ArrowUp")?1:0);e+=this.mx,n+=this.mz;const i=Math.hypot(e,n);return i>1&&(e/=i,n/=i),{x:e,z:n}}takeJump(){const t=this.jump&&this.enabled;return this.jump=!1,t}takeUse(){const t=this.interact&&this.enabled;return this.interact=!1,t}takeLook(){const t={yaw:this.yawD,pitch:this.pitchD,zoom:this.zoomD};return this.yawD=this.pitchD=this.zoomD=0,t}get holdJump(){return this.keys.has("Space")}}const bi=(s,t=[])=>s.map((e,n)=>({id:n,name:e,price:t[n]||0})),cr={hair:bi(["Bald","Short","Spiky","Bun","Long","Mohawk","Puff"],[0,0,0,0,0,150,120]),face:bi(["Smile","Happy","Cool","Wow","Wink"]),hat:bi(["None","Cap","Beanie","Crown","Headphones","Antenna","Star Halo"],[0,0,0,400,200,120,300]),back:bi(["None","Backpack","Wings","Cape"],[0,0,350,200]),topStyle:bi(["Tee","Hoodie","Jacket"],[0,0,100]),bottomStyle:bi(["Pants","Shorts"]),anim:bi(["Default","Bouncy","Cool Walk"],[0,120,120])},_h=[16175792,15251596,13208154,9394742,5978662,16768976,12120280,13482239],yh=[1447452,4860954,9067051,14200906,14211296,14697851,3111935,9067775,3133578,16742960],An=[16731501,16752412,16765503,4054148,3065014,3111935,7101671,14048689,16777215,2830154,1382438,10119999],al={skin:1,hair:1,hairColor:1,face:0,hat:0,hatColor:5,back:0,backColor:5,topStyle:0,topColor:5,bottomStyle:0,bottomColor:9,shoeColor:8,anim:0},mr="mvx.accounts.v1",gr="mvx.session.v1",Mh="mvx.settings.v1";function ll(s,t){try{const e=localStorage.getItem(s);return e?JSON.parse(e):t}catch{return t}}function di(s,t){try{localStorage.setItem(s,JSON.stringify(t))}catch{}}const bh=s=>[...new Uint8Array(s)].map(t=>t.toString(16).padStart(2,"0")).join("");async function hr(s,t){if(!crypto.subtle)throw new Error("Secure storage needs https or localhost");const e=await crypto.subtle.importKey("raw",new TextEncoder().encode(s),"PBKDF2",!1,["deriveBits"]),n=await crypto.subtle.deriveBits({name:"PBKDF2",hash:"SHA-256",salt:new TextEncoder().encode(t),iterations:15e4},e,256);return bh(n)}const yo=s=>bh(crypto.getRandomValues(new Uint8Array(s)).buffer),Ua=()=>new Date().toISOString().slice(0,10),We=Object.assign({gfx:"medium",sound:.7,sens:1,online:!0},ll(Mh,{}));function er(){di(Mh,We)}let Rn=ll(mr,{}),me=null;function Ms(s){return Math.floor(Math.sqrt(s/60))+1}function Sh(s){const t=Ms(s),e=60*(t-1)**2,n=60*t*t;return(s-e)/(n-e)}function cl(s,t,e,n,i){return{id:"P"+yo(5).toUpperCase(),username:s,display:t,salt:n,hash:i,created:Date.now(),guest:e,avatar:{...al},xp:0,credits:200,owned:[],presets:[null,null,null],obby:{best:{},runs:{},stars:0,done:0},missions:{day:Ua(),stars:0,done:0,edits:0,claimed:[],jobs:0,blocks:0},achievements:[],favorites:[],recent:[],ghosts:{},city:{found:[],jobs:0,best:0},builds:[null,null,null],hubStars:""}}function Qe(){me&&(Rn[me.username.toLowerCase()]=me,di(mr,Rn))}function jm(s){const t=cl(s.username,s.display,s.guest,"","");for(const e of Object.keys(t))s[e]===void 0&&(s[e]=t[e]);s.missions={...t.missions,...s.missions},s.avatar={...al,...s.avatar},s.guest&&s.display==="Guest"&&(s.display="Explorer "+(100+parseInt(s.id.slice(1,5),16)%900))}function wh(s){jm(s),s.missions.day!==Ua()&&(s.missions={day:Ua(),stars:0,done:0,edits:0,claimed:[],jobs:0,blocks:0})}async function Eh(s,t,e){if(s=s.trim(),t=t.trim()||s,!/^[A-Za-z0-9_]{3,16}$/.test(s))return{ok:!1,err:"Username: 3-16 letters, numbers or _"};if(e.length<6)return{ok:!1,err:"Password must be at least 6 characters"};if(Rn[s.toLowerCase()])return{ok:!1,err:"That username is taken on this device"};const n=yo(16),i=await hr(e,n),r=yo(6).toUpperCase().match(/.{4}/g).join("-"),o=cl(s,t.slice(0,20),!1,n,i);return o.rec=await hr(r,n),Rn[s.toLowerCase()]=o,me=o,di(mr,Rn),di(gr,o.username),{ok:!0,recovery:r}}async function Th(s,t){const e=Rn[s.trim().toLowerCase()];return!e||e.guest?{ok:!1,err:"Wrong username or password"}:await hr(t,e.salt)!==e.hash?{ok:!1,err:"Wrong username or password"}:(me=e,wh(e),di(gr,e.username),Qe(),{ok:!0})}async function Ah(s,t,e){const n=Rn[s.trim().toLowerCase()];return!n||!n.rec?{ok:!1,err:"No recovery data for that account"}:e.length<6?{ok:!1,err:"New password must be at least 6 characters"}:await hr(t.trim().toUpperCase(),n.salt)!==n.rec?{ok:!1,err:"Recovery code is wrong"}:(n.hash=await hr(e,n.salt),di(mr,Rn),{ok:!0})}function Ch(){const s="guest"+yo(2);return me=cl(s,"Explorer "+(100+Math.floor(Math.random()*900)),!0,"",""),Rn[s]=me,di(mr,Rn),di(gr,s),me}function Rh(){const s=ll(gr,""),t=s&&Rn[s.toLowerCase()];return t?(me=t,wh(t),t):null}function Ph(){Qe(),me=null;try{localStorage.removeItem(gr)}catch{}}function Do(s,t){return cr[s][t].price===0||!!me?.owned.includes(s+":"+t)}function hl(s,t){if(!me||Do(s,t))return!1;const e=cr[s][t].price;return me.credits<e?!1:(me.credits-=e,me.owned.push(s+":"+t),Qe(),!0)}function Li(s){return!me||me.achievements.includes(s)?!1:(me.achievements.push(s),Qe(),!0)}function bs(s,t){if(!me)return;const e=Ms(me.xp);return me.xp+=s,me.credits+=t,Qe(),Ms(me.xp)>e}const Jm=Object.freeze(Object.defineProperty({__proto__:null,achieve:Li,addReward:bs,buy:hl,guest:Ch,level:Ms,levelProgress:Sh,login:Th,logout:Ph,get me(){return me},owns:Do,persist:Qe,recover:Ah,register:Eh,resume:Rh,saveSettings:er,settings:We},Symbol.toStringTag,{value:"Module"}));let Pi=null;function Lh(){if(!Pi)try{Pi=new(window.AudioContext||window.webkitAudioContext)}catch{return null}return Pi.state==="suspended"&&Pi.resume(),Pi}function De(s,t=.12,e="sine",n=.18,i,r=0){const o=Lh();if(!o||We.sound<=0)return;const a=o.currentTime+r,l=o.createOscillator(),c=o.createGain();l.type=e,l.frequency.setValueAtTime(s,a),i&&l.frequency.exponentialRampToValueAtTime(i,a+t),c.gain.setValueAtTime(n*We.sound,a),c.gain.exponentialRampToValueAtTime(1e-4,a+t),l.connect(c),c.connect(o.destination),l.start(a),l.stop(a+t+.02)}const Se={jump:()=>De(300,.14,"square",.08,640),land:()=>De(120,.08,"sine",.12,70),star:()=>{De(880,.1,"triangle",.16),De(1320,.14,"triangle",.14,void 0,.07)},check:()=>{De(523,.12,"triangle",.16),De(784,.18,"triangle",.16,void 0,.09)},fall:()=>De(400,.4,"sawtooth",.1,70),win:()=>[523,659,784,1047].forEach((s,t)=>De(s,.22,"triangle",.17,void 0,t*.1)),click:()=>De(660,.05,"triangle",.1),intro:()=>{De(110,1.6,"sine",.12,220),De(440,1.2,"triangle",.05,880,.5)}},gn={bounce:()=>{De(240,.22,"sine",.2,760)},hit:()=>{De(160,.18,"square",.12,60)},crumble:()=>{De(190,.2,"sawtooth",.05,80)},place:()=>De(420,.06,"triangle",.16,300),erase:()=>De(260,.09,"triangle",.14,120),count:()=>De(520,.14,"triangle",.18),go:()=>De(1040,.4,"triangle",.18),door:()=>{De(180,.09,"triangle",.16),De(120,.12,"triangle",.14,void 0,.07)},cash:()=>{De(980,.08,"triangle",.14),De(1470,.2,"triangle",.12,void 0,.08)}};let Gn=null,Si=null,wi=null;function Hs(s,t=0){const e=Lh();if(e&&(s&&!Gn&&(Gn=e.createOscillator(),Si=e.createGain(),wi=e.createBiquadFilter(),Gn.type="sawtooth",wi.type="lowpass",wi.frequency.value=420,Si.gain.value=0,Gn.connect(wi),wi.connect(Si),Si.connect(e.destination),Gn.start()),!(!Gn||!Si||!wi))){if(!s){Si.gain.setTargetAtTime(0,e.currentTime,.08);const n=Gn;setTimeout(()=>n.stop(),400),Gn=null;return}Gn.frequency.setTargetAtTime(48+t*105,e.currentTime,.06),wi.frequency.setTargetAtTime(300+t*900,e.currentTime,.08),Si.gain.setTargetAtTime((.022+t*.035)*We.sound,e.currentTime,.06)}}let wc=0,eo=0,Ec=null;function Zm(s){if(s===Ec||(Ec=s,clearInterval(wc),!s))return;const t={hub:[261.6,220,174.6,196],obby:[293.7,246.9,220,329.6],city:[233.1,196,155.6,174.6],build:[261.6,196,220,174.6]}[s],e={hub:330,obby:210,city:290,build:380}[s],n=[1,1.125,1.25,1.5,1.667,2];eo=0,wc=window.setInterval(()=>{if(document.hidden||We.sound<=0||!Pi||Pi.state!=="running")return;const i=Math.floor(eo/16)%4,r=t[i],o=eo%16;o===0&&(De(r/2,e*.015,"sine",.045),De(r*.75,e*.015,"sine",.025)),o%4===0&&De(r/4,.3,"triangle",.05),([0,3,6,8,11,14].includes(o)||Math.random()<.18)&&De(r*n[(o*5+i*2+Math.floor(Math.random()*2))%6]*(o>8?2:1),.42,"triangle",.028),eo++},e)}const Eo=class Eo{constructor(t){this.u={uT:{value:0},top:{value:new ee(t.top)},mid:{value:new ee(t.mid)},bot:{value:new ee(t.bot)},sd:{value:new z(...t.sun).normalize()},sc:{value:new ee(t.sunCol)},hd:{value:Eo.hdr?1:0},cl:{value:t.cloud??.55},st:{value:t.star??0}},this.mesh=new re(new Oi(900,32,20),new qe({side:1,depthWrite:!1,fog:!1,toneMapped:!1,uniforms:this.u,vertexShader:"varying vec3 p;void main(){p=position;vec4 q=projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position,1.);gl_Position=q;}",fragmentShader:`varying vec3 p;uniform vec3 top,mid,bot,sd,sc;uniform float uT,cl,st,hd;
      float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
      float fb(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*vn(p);p=p*2.07+3.1;a*=.5;}return s;}
      void main(){vec3 d=normalize(p);float h=d.y;vec3 c=h>0.?mix(mid,top,pow(h,.55)):mix(mid,bot,pow(min(1.,-h*1.6),.6));
      float s=max(0.,dot(d,sd));c+=sc*(pow(s,900.)*2.5+pow(s,60.)*.35+pow(s,6.)*.16);
      if(st>.01&&h>0.){vec2 q=d.xz/(h+.35)*38.;vec2 id=floor(q);float r=h2(id);float k=smoothstep(.12,.0,length(fract(q)-.5))*step(.93,r);c+=k*st*(.6+.4*sin(uT*2.+r*90.));}
      if(h>.015){vec2 q=d.xz/(h+.16)*1.15+uT*.006;float n=fb(q);float n2=fb(q+sd.xz*.12);float a=smoothstep(.62-cl*.2,.86-cl*.1,n)*smoothstep(.015,.2,h);vec3 cc=mix(mix(mid,vec3(1.),.75),sc,.18)*(1.-clamp((n2-n)*-2.2+.05,-.1,.35))*(1.-st*.72);c=mix(c,cc,a*cl*1.35);}
      if(hd>.5)c=pow(c,vec3(1.3))*1.75;gl_FragColor=vec4(c,1.);
      #include <colorspace_fragment>
      }`})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=-10}};Eo.hdr=!1;let Qn=Eo;function vr(s,t,e=6978133){const n=new Di;n.add(new Qn({...t,cloud:.3}).mesh);const i=new re(new on(400,24),new Sn({color:e}));i.rotation.x=-Math.PI/2,i.position.y=-40,n.add(i);const r=new Ea(s),o=r.fromScene(n,.03,.1,2e3);return r.dispose(),o.texture}function xr(s,t,e,n,i,r=34){const o=new rl(e,n);o.position.set(...t).normalize().multiplyScalar(80),o.castShadow=i,o.shadow.mapSize.set(2048,2048);const a=o.shadow.camera;return a.left=a.bottom=-r,a.right=a.top=r,a.near=5,a.far=200,o.shadow.bias=-3e-4,o.shadow.normalBias=.04,s.add(o,o.target),o}const Km=new Ue({color:16777215,roughness:1,emissive:11451596,emissiveIntensity:.35});function Uo(s,t,e,n=1,i=1){const r=new ye;let o=i*97;const a=()=>(o=o*16807%2147483647,o/2147483647);for(let l=0;l<7;l++){const c=new re(new fi(1.6+a()*1.9-Math.abs(l-3)*.3,2),Km);c.position.set(l*1.9-5.7,a()*.9,(a()-.5)*2.4),c.scale.y=.62,r.add(c)}return r.position.set(s,t,e),r.scale.setScalar(n),r}const Vs=new z;function _n(s,t,e,n,i,r){const o=2*Math.PI*i/4,a=Math.max(r-2*i,0),l=Math.PI/4;Vs.copy(t),Vs[n]=0,Vs.normalize();const c=.5*o/(o+a),h=1-Vs.angleTo(s)/l;return Math.sign(Vs[e])===1?h*c:a/(o+a)+c+c*(1-h)}class Qm extends Un{constructor(t=1,e=1,n=1,i=2,r=.1){if(i=i*2+1,r=Math.min(t/2,e/2,n/2,r),super(1,1,1,i,i,i),i===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const a=new z,l=new z,c=new z(t,e,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,u=this.attributes.normal.array,d=this.attributes.uv.array,p=h.length/6,g=new z,v=.5/i;for(let m=0,f=0;m<h.length;m+=3,f+=2)switch(a.fromArray(h,m),l.copy(a),l.x-=Math.sign(l.x)*v,l.y-=Math.sign(l.y)*v,l.z-=Math.sign(l.z)*v,l.normalize(),h[m+0]=c.x*Math.sign(a.x)+l.x*r,h[m+1]=c.y*Math.sign(a.y)+l.y*r,h[m+2]=c.z*Math.sign(a.z)+l.z*r,u[m+0]=l.x,u[m+1]=l.y,u[m+2]=l.z,Math.floor(m/p)){case 0:g.set(1,0,0),d[f+0]=_n(g,l,"z","y",r,n),d[f+1]=1-_n(g,l,"y","z",r,e);break;case 1:g.set(-1,0,0),d[f+0]=1-_n(g,l,"z","y",r,n),d[f+1]=1-_n(g,l,"y","z",r,e);break;case 2:g.set(0,1,0),d[f+0]=1-_n(g,l,"x","z",r,t),d[f+1]=_n(g,l,"z","x",r,n);break;case 3:g.set(0,-1,0),d[f+0]=1-_n(g,l,"x","z",r,t),d[f+1]=1-_n(g,l,"z","x",r,n);break;case 4:g.set(0,0,1),d[f+0]=1-_n(g,l,"x","y",r,t),d[f+1]=1-_n(g,l,"y","x",r,e);break;case 5:g.set(0,0,-1),d[f+0]=_n(g,l,"x","y",r,t),d[f+1]=1-_n(g,l,"y","x",r,e);break}}}function Ss(s,t=!1){const e=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,l=new Pe;let c=0;for(let h=0;h<s.length;++h){const u=s[h];let d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const p in u.morphAttributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[p]===void 0&&(o[p]=[]),o[p].push(u.morphAttributes[p])}if(t){let p;if(e)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0;const u=[];for(let d=0;d<s.length;++d){const p=s[d].index;for(let g=0;g<p.count;++g)u.push(p.getX(g)+h);h+=s[d].attributes.position.count}l.setIndex(u)}for(const h in r){const u=Tc(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(const h in o){const u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){const p=[];for(let v=0;v<o[h].length;++v)p.push(o[h][v][d]);const g=Tc(p);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function Tc(s){let t,e,n,i=-1,r=0;for(let c=0;c<s.length;++c){const h=s[c];if(h.isInterleavedBufferAttribute)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. InterleavedBufferAttributes are not supported."),null;if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.array.length}const o=new t(r);let a=0;for(let c=0;c<s.length;++c)o.set(s[c].array,a),a+=s[c].array.length;const l=new Ie(o,e,n);return i!==void 0&&(l.gpuType=i),l}const Ac=new Map,mi=(s,t)=>{let e=Ac.get(s);return e||(e=t(),Ac.set(s,e)),e},Q=(s,t,e,n=.06,i=2)=>mi(`rb${s},${t},${e},${n},${i}`,()=>new Qm(s,t,e,i,Math.min(n,s/2.01,t/2.01,e/2.01))),Be=(s,t,e)=>mi(`b${s},${t},${e}`,()=>new Un(s,t,e)),Wt=(s,t,e,n=16,i=!1)=>mi(`c${s},${t},${e},${n},${i}`,()=>new zi(s,t,e,n,1,i)),Ke=(s,t,e=10)=>mi(`k${s},${t},${e}`,()=>new pr(s,t,e)),ae=(s,t=16,e=12)=>mi(`s${s},${t},${e}`,()=>new Oi(s,t,e)),ur=(s,t=20,e=8,n=Math.PI/2)=>mi(`d${s},${t},${e},${n}`,()=>new Oi(s,t,e,0,Math.PI*2,0,n)),Hn=(s,t,e=12)=>mi(`p${s},${t},${e}`,()=>new el(s,t,5,e)),Xe=(s,t,e=8,n=28,i=Math.PI*2)=>mi(`t${s},${t},${e},${n},${i}`,()=>new il(s,t,e,n,i)),ul={std:new Ue({vertexColors:!0,roughness:.72,metalness:0}),soft:new Ue({vertexColors:!0,roughness:.5,metalness:0}),metal:new Ue({vertexColors:!0,roughness:.3,metalness:.65}),rock:new Ue({vertexColors:!0,roughness:.95,metalness:0,flatShading:!0}),glow:new Sn({vertexColors:!0,toneMapped:!1})},ai=new _e,Mo=new Cs,bo=new dr,cn=new z,nr=new z,Fe=new ee,Yn=new ee;class be{constructor(){this.g={}}put(t,e,n=0,i=0,r=0,o={},a="std"){var m,f;const l=t.index?t.toNonIndexed():t.clone();for(const _ of Object.keys(l.attributes))_!=="position"&&_!=="normal"&&l.deleteAttribute(_);const c=l.attributes.position,h=c.count,u=new Float32Array(h*3),d=o.ao??.18;t.computeBoundingBox();const p=t.boundingBox,g=Math.max(1e-4,p.max.y-p.min.y);Fe.setHex(e),o.top!==void 0&&Yn.setHex(o.top);for(let _=0;_<h;_++){const x=(c.getY(_)-p.min.y)/g,b=1-d*(1-x);o.top!==void 0?(u[_*3]=(Fe.r+(Yn.r-Fe.r)*x)*b,u[_*3+1]=(Fe.g+(Yn.g-Fe.g)*x)*b,u[_*3+2]=(Fe.b+(Yn.b-Fe.b)*x)*b):(u[_*3]=Fe.r*b,u[_*3+1]=Fe.g*b,u[_*3+2]=Fe.b*b)}l.setAttribute("color",new Ie(u,3));const v=o.s??1;return typeof v=="number"?nr.set(v,v,v):nr.set(...v),bo.set(...o.r??[0,0,0]),Mo.setFromEuler(bo),ai.compose(cn.set(n,i,r),Mo,nr),o.m&&ai.premultiply(o.m),l.applyMatrix4(ai),((m=this.g)[f=o.glow?"glow":a]||(m[f]=[])).push(l),this}build(t,e=!0,n={}){const i=[];for(const r of Object.keys(this.g)){const o=new re(Ss(this.g[r],!1),n[r]??ul[r]);this.g[r].forEach(a=>a.dispose()),r!=="glow"&&(o.castShadow=e,o.receiveShadow=e),t.add(o),i.push(o)}return this.g={},i}}function en(s){let t=s%2147483647;return t<=0&&(t+=2147483646),(e=0,n=1)=>(t=t*16807%2147483647,e+t/2147483647*(n-e))}function Zn(s,t,e,n,i=!0){const r=document.createElement("canvas");r.width=s,r.height=t,e(r.getContext("2d"));const o=new Za(r);return i&&(o.colorSpace=Ge),o.anisotropy=8,n&&(o.wrapS=o.wrapT=1e3,o.repeat.set(...n)),o}const Cc=new Map;function Dh(s){let t=Cc.get(s);if(t)return t;const e=512,n=en(s.length*991+7);return t=Zn(e,e,i=>{const r=(o,a,l,c,h=0)=>{for(let u=0;u<o;u++){const d=n(0,e),p=n(0,e),g=n(l,c);i.globalAlpha=n(.15,.6),i.fillStyle=i.strokeStyle=a[Math.floor(n(0,a.length-.01))];for(const v of[0,d<20?e:d>e-20?-e:0])for(const m of[0,p<20?e:p>e-20?-e:0])h?(i.lineWidth=g,i.beginPath(),i.moveTo(d+v,p+m),i.lineTo(d+v+n(-3,3),p+m-n(h*.5,h)),i.stroke()):(i.beginPath(),i.arc(d+v,p+m,g,0,7),i.fill())}i.globalAlpha=1};if(s==="grass"&&(i.fillStyle="#c9d6b4",i.fillRect(0,0,e,e),r(160,["#b4c79a","#dbe6c2","#a9bd92"],14,44),r(5200,["#9fb884","#e6efcf","#8fab78","#d2dfb6"],1,2.2,13)),s==="sand"&&(i.fillStyle="#efe6d2",i.fillRect(0,0,e,e),r(3800,["#d9cbb0","#fff8e8","#cbb996"],.6,1.7)),s==="asphalt"&&(i.fillStyle="#b9bcc2",i.fillRect(0,0,e,e),r(7e3,["#9da1a8","#d2d5da","#8f939a"],.6,1.6)),s==="pave"){i.fillStyle="#a9a294",i.fillRect(0,0,e,e);const o=8,a=e/o;for(let l=0;l<o;l++)for(let c=-1;c<o;c++){const h=Math.floor(n(222,250));i.fillStyle=`rgb(${h},${h-5},${h-14})`,i.beginPath(),i.roundRect(c*a+(l%2?a/2:0)+2,l*a+2,a-4,a-4,6),i.fill(),l%2&&c===o-1&&(i.beginPath(),i.roundRect(-a/2+2,l*a+2,a-4,a-4,6),i.fill())}r(1500,["#c8c0b0","#ffffff"],.5,1.4)}if(s==="stone"&&(i.fillStyle="#dcd8d0",i.fillRect(0,0,e,e),r(90,["#c8c3b9","#ece9e2","#bdb8ae"],16,52),r(2600,["#b5b0a6","#f7f4ee"],.6,1.8)),s==="wood"){for(let o=0;o<8;o++){const a=Math.floor(n(205,240));i.fillStyle=`rgb(${a},${a-18},${a-40})`,i.fillRect(0,o*64,e,62),i.fillStyle="#7a6548",i.fillRect(0,o*64+62,e,2);const l=n(0,e);i.fillRect(l,o*64,2,62)}r(500,["#a98c62","#f2e2c2"],.5,1.4,0)}if(s==="ice"){i.fillStyle="#e6f3fa",i.fillRect(0,0,e,e),r(50,["#cfe6f3","#ffffff"],20,60),i.strokeStyle="#ffffff",i.globalAlpha=.8;for(let o=0;o<26;o++){i.lineWidth=n(1,2.5),i.beginPath();let a=n(0,e),l=n(0,e);i.moveTo(a,l);for(let c=0;c<4;c++)a+=n(-60,60),l+=n(-60,60),i.lineTo(a,l);i.stroke()}i.globalAlpha=1}},[1,1]),Cc.set(s,t),t}function Uh(s,t,e=.22,n=.95){const i=new Ue({map:Dh(s),color:t,roughness:n});return i.userData.sc=e,i}function Ih(s,t){const e=s.attributes.position,n=new Float32Array(e.count*2);for(let i=0;i<e.count;i++)n[i*2]=e.getX(i)*t,n[i*2+1]=e.getZ(i)*t;return s.setAttribute("uv",new Ie(n,2)),s}function hn(s,t,e,n,i=0,r=.22){const o=new re(Ih(t,r),Uh(e,n));return o.position.y=i,o.receiveShadow=!0,s.add(o),o}const ke=s=>s.rotateX(-Math.PI/2),Nh={uT:{value:0}};function _r(s){Nh.uT.value=s}function Fh(s,t,e=!1){const n=new Ue({vertexColors:!0,roughness:s,side:e?2:0});return n.onBeforeCompile=i=>{i.uniforms.uT=Nh.uT,i.vertexShader=`uniform float uT;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
  #ifdef USE_INSTANCING
  vec4 wp=instanceMatrix*vec4(0.,0.,0.,1.); float ww=sin(uT*1.6+wp.x*.35+wp.z*.27+position.y*.6)*${t.toFixed(3)}*max(0.,position.y); transformed.x+=ww; transformed.z+=ww*.6;
  #endif`),e&&(i.fragmentShader=i.fragmentShader.replace("#include <normal_fragment_begin>",ce.normal_fragment_begin.replace("gl_FrontFacing ? 1.0 : - 1.0","1.0")))},n}const tg=Fh(.85,.012),eg=Fh(.95,.35,!0);function Ia(s,t,e){const n=s.attributes.position,i=new Float32Array(n.count*3);s.computeBoundingBox();const r=s.boundingBox;Fe.setHex(t),Yn.setHex(e);for(let o=0;o<n.count;o++){const a=Math.pow((n.getY(o)-r.min.y)/(r.max.y-r.min.y),.9);i[o*3]=Fe.r+(Yn.r-Fe.r)*a,i[o*3+1]=Fe.g+(Yn.g-Fe.g)*a,i[o*3+2]=Fe.b+(Yn.b-Fe.b)*a}return s.setAttribute("color",new Ie(i,3)),s}function Vn(s,t,e,n,i,r,o,a){const l=new fi(s,2),c=l.attributes.position;for(let h=0;h<c.count;h++){cn.fromBufferAttribute(c,h);const u=Math.sin(cn.x*5.1+a)*Math.cos(cn.y*4.7+a*2)*Math.sin(cn.z*5.3+a*3);cn.multiplyScalar(1+u*.16),c.setXYZ(h,cn.x*t+i,cn.y*e+r,cn.z*n+o)}return l.deleteAttribute("uv"),l}function ng(s){const t=(n,i,r)=>{const o=Ss(n.map(a=>{const l=a.index?a.toNonIndexed():a;l.deleteAttribute("normal"),l.attributes.uv&&l.deleteAttribute("uv");const c=l.attributes.position,h=new Float32Array(c.count*3);a.computeBoundingSphere();const u=a.boundingSphere.center;for(let d=0;d<c.count;d++)cn.fromBufferAttribute(c,d).sub(u).normalize(),h.set([cn.x,cn.y,cn.z],d*3);return l.setAttribute("normal",new Ie(h,3)),l}));return Ia(o,i,r)},e=(n,i,r)=>{const o=new zi(i,r,n,8,4),a=o.attributes.position;for(let l=0;l<a.count;l++){const c=a.getY(l)/n+.5;a.setX(l,a.getX(l)*(1+Math.pow(1-c,4)*.9)+Math.sin(c*3)*.08),a.setZ(l,a.getZ(l)*(1+Math.pow(1-c,4)*.9))}return o.translate(0,n/2,0),o.computeVertexNormals(),o.deleteAttribute("uv"),Ia(o,5914672,9071180)};if(s==="oak"||s==="blossom"){const n=[Vn(1.15,1.1,.95,1.1,0,3.3,0,1),Vn(.85,1,.9,1,.85,2.75,.3,2),Vn(.8,1,.9,1,-.8,2.85,-.25,3),Vn(.75,1,.9,1,.1,2.7,-.85,4),Vn(.72,1,.9,1,-.2,2.75,.85,5),Vn(.7,1,.85,1,.25,4.1,.1,6)];return{leaf:s==="oak"?t(n,3103276,9287248):t(n,12083836,16765916),trunk:e(2.6,.14,.24)}}if(s==="pine"){const n=[];for(let i=0;i<4;i++){const r=new pr(1.25-i*.27,1.5,14,3),o=r.attributes.position;for(let a=0;a<o.count;a++){const l=Math.atan2(o.getZ(a),o.getX(a));o.getY(a)<0&&o.setY(a,o.getY(a)+Math.sin(l*7)*.1)}r.translate(0,1.6+i*.85,0),n.push(r)}return{leaf:t(n,2049588,7314534),trunk:e(1.4,.13,.2)}}if(s==="palm"){const n=[];for(let i=0;i<9;i++){const r=new Re(.5,2.1,2,6);r.translate(0,1.05,0);const o=r.attributes.position;for(let h=0;h<o.count;h++){const u=o.getY(h)/2.1,d=o.getX(h)*Math.sin(Math.min(1,u*1.15+.12)*3.1);o.setXYZ(h,d,.55*u-1.5*u*u-Math.abs(d)*.5,u*1.9)}r.rotateY(i/9*6.283),r.translate(.08,4.35,0);const a=r.toNonIndexed(),l=a.clone(),c=l.attributes.position;for(let h=0;h<c.count;h+=3){const u=[c.getX(h),c.getY(h),c.getZ(h)];c.setXYZ(h,c.getX(h+1),c.getY(h+1),c.getZ(h+1)),c.setXYZ(h+1,u[0],u[1],u[2])}n.push(a,l)}return{leaf:t(n,4156980,10273370),trunk:e(4.4,.1,.18)}}return{leaf:t([Vn(.55,1.2,.8,1.1,0,.35,0,7),Vn(.4,1,.8,1,.5,.26,.15,8),Vn(.42,1,.8,1,-.45,.28,-.1,9)],3366959,8826196),trunk:null}}const Rc=new Map,ig=new Ue({vertexColors:!0,roughness:.95});function Cn(s,t,e=!0){const n=en(77);["oak","pine","blossom","palm","bush"].forEach(i=>{const r=t.filter(c=>c.k===i);if(!r.length)return;let o=Rc.get(i);o||(o=ng(i),Rc.set(i,o));const a=new rr(o.leaf,tg,r.length),l=o.trunk&&new rr(o.trunk,ig,r.length);r.forEach((c,h)=>{ai.compose(cn.set(c.x,c.y,c.z),Mo.setFromEuler(bo.set(0,n(0,6.28),0)),nr.set(c.s,c.s*n(.92,1.12),c.s)),a.setMatrixAt(h,ai),l?.setMatrixAt(h,ai),a.setColorAt(h,Fe.setHSL(0,0,n(.82,1)).multiply(Yn.setRGB(n(.92,1.08),1,n(.88,1))))}),a.castShadow=e,a.receiveShadow=e,a.computeBoundingSphere(),s.add(a),l&&(l.castShadow=e,l.receiveShadow=e,l.computeBoundingSphere(),s.add(l))})}function ir(s,t,e,n=6261308,i=11126630){if(!t)return;const r=[];for(let h=0;h<4;h++){const u=new Pe,d=h*1.7,p=.028,g=.13+h*.035,v=Math.cos(d),m=Math.sin(d),f=v*.05,_=m*.05;u.setAttribute("position",new Ie(new Float32Array([f-m*p,0,_+v*p,f+m*p,0,_-v*p,f*2.4,g,_*2.4]),3)),u.setAttribute("normal",new Ie(new Float32Array([0,1,0,0,1,0,0,1,0]),3)),r.push(u)}const o=Ia(Ss(r),n,i),a=new rr(o,eg,t),l=en(4242);let c=0;for(let h=0;h<t*2&&c<t;h++){const u=e(l);u&&(ai.compose(cn.set(...u),Mo.setFromEuler(bo.set(0,l(0,6.28),0)),nr.setScalar(l(.7,1.5))),a.setMatrixAt(c,ai),a.setColorAt(c,Fe.setHSL(0,0,l(.8,1))),c++)}return a.count=c,a.receiveShadow=!0,a.computeBoundingSphere(),s.add(a),a}const fl="float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}";function fr(s,t,e=.92,n=.6){return new qe({transparent:!0,fog:!0,uniforms:vs.merge([Vt.fog,{uT:{value:0},a:{value:new ee(s)},b:{value:new ee(t)},op:{value:e},sc:{value:n},day:{value:1}}]),vertexShader:`varying vec3 w;varying vec3 v;
#include <fog_pars_vertex>
void main(){vec4 q=modelMatrix*vec4(position,1.);w=q.xyz;v=cameraPosition-q.xyz;vec4 mvPosition=viewMatrix*q;gl_Position=projectionMatrix*mvPosition;
#include <fog_vertex>
}`,fragmentShader:`uniform float uT,op,sc,day;uniform vec3 a,b;varying vec3 w;varying vec3 v;${fl}
#include <fog_pars_fragment>
void main(){vec2 p=w.xz*sc;float n=vn(p+uT*.35)+vn(p*2.1-uT*.5)*.5;float n2=vn(p+vec2(.08,0.)+uT*.35)+vn((p+vec2(.08,0.))*2.1-uT*.5)*.5;vec3 N=normalize(vec3((n-n2)*3.,1.,(n2-n)*2.));float f=pow(1.-max(0.,dot(normalize(v),N)),3.);vec3 c=mix(a,b,smoothstep(.5,1.3,n));c=mix(c,vec3(.86,.94,1.),f*.65);float s=smoothstep(1.24,1.34,n);c+=s*.35;gl_FragColor=vec4(c*day,op);
#include <tonemapping_fragment>
#include <colorspace_fragment>
#include <fog_fragment>
}`})}function sg(){return new qe({transparent:!0,side:2,depthWrite:!1,uniforms:{uT:{value:0}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform float uT;varying vec2 u;${fl}void main(){float n=vn(vec2(u.x*16.,u.y*7.+uT*3.2))*.6+vn(vec2(u.x*34.,u.y*15.+uT*5.))*.4;float e=smoothstep(0.,.12,u.x)*smoothstep(1.,.88,u.x);float a=e*(.35+n*.65)*smoothstep(0.,.55,u.y);gl_FragColor=vec4(mix(vec3(.45,.72,.86),vec3(1.),smoothstep(.35,.75,n)),a);
#include <colorspace_fragment>
}`})}function dl(s,t,e){return new qe({transparent:!0,side:2,depthWrite:!1,uniforms:{uT:{value:0},a:{value:new ee(s)},b:{value:new ee(t)},on:{value:e}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform float uT,on;uniform vec3 a,b;varying vec2 u;${fl}void main(){vec2 p=(u-.5)*2.;float r=length(p),t=atan(p.y,p.x);float n=vn(vec2(t*1.6+r*5.-uT*1.2,r*4.-uT*.8))*.6+vn(vec2(-t*2.+r*9.+uT,r*7.))*.4;vec3 c=mix(a,b,n);c+=smoothstep(.62,.9,n)*.5;c+=smoothstep(.55,0.,r)*.35*b;float al=(.55+n*.4)*smoothstep(1.02,.9,r);gl_FragColor=vec4(c,al*on);
#include <colorspace_fragment>
}`})}let Pc=null;function jn(s,t,e=.7){Pc||(Pc=Zn(128,128,i=>{const r=i.createRadialGradient(64,64,0,64,64,64);r.addColorStop(0,"rgba(255,255,255,1)"),r.addColorStop(.3,"rgba(255,255,255,.35)"),r.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=r,i.fillRect(0,0,128,128)}));const n=new ah(new Ya({map:Pc,color:s,transparent:!0,opacity:e,blending:2,depthWrite:!1,fog:!1}));return n.scale.setScalar(t),n}function Lc(s,t,e="#fff",n=512,i=128){return Zn(n,i,r=>{r.fillStyle=t,r.fillRect(0,0,n,i),r.strokeStyle="rgba(255,255,255,.55)",r.lineWidth=5,r.strokeRect(9,9,n-18,i-18),r.fillStyle=e,r.font=`800 ${Math.floor(i*.5)}px "Trebuchet MS",sans-serif`,r.textAlign="center",r.textBaseline="middle",r.fillText(s,n/2,i/2+4,n-50)})}function co(s,t,e,n,i="#fff"){return new re(new Re(e,n),new Ue({map:Lc(s,t,i,512,Math.round(512*n/e)),roughness:.6,emissive:16777215,emissiveMap:Lc(s,t,i,512,Math.round(512*n/e)),emissiveIntensity:.25}))}function Dn(s,t,e,n,i=9417564,r=9075304){const o=en(n),a=Math.max(20,Math.round(t*3)),l=[];for(let f=0;f<=a;f++){const _=f/a*6.283;l.push(1+Math.sin(_*3+n)*.035+Math.sin(_*7+n*2)*.02)}l[a]=l[0];const c=new on(t,a);{const f=c.attributes.position;for(let _=1;_<f.count;_++)f.setXY(_,f.getX(_)*l[_-1],f.getY(_)*l[_-1])}ke(c);const h=new ye;hn(h,c,"grass",i);const u=9,d=[],p=[],g=[];for(let f=0;f<=u;f++){const _=f/u,x=f===0?0:-.5-Math.pow(_,1.25)*e,b=f===0?1:f===1?1.012:Math.pow(1-_,.72)*(.98+o(-.03,.03));for(let O=0;O<=a;O++){const T=O/a*6.283,P=f>1&&f<u?1+Math.sin(T*11+f*2.3+n)*.07+Math.sin(T*5-f*1.7)*.06:1;d.push(Math.cos(T)*t*l[O]*b*P,x,-Math.sin(T)*t*l[O]*b*P),Fe.setHex(f===0?7311172:f===1?8019006:r).multiplyScalar(f>1?.78+.25*Math.sin(f*2.1+Math.sin(T*4))*.5+.12:1),p.push(Fe.r,Fe.g,Fe.b)}}for(let f=0;f<u;f++)for(let _=0;_<a;_++){const x=f*(a+1)+_,b=x+a+1;g.push(x,b,x+1,b,b+1,x+1)}const v=new Pe;v.setAttribute("position",new ue(d,3)),v.setAttribute("color",new ue(p,3)),v.setIndex(g),v.computeVertexNormals();const m=new re(v,ul.rock);return m.receiveShadow=!0,m.castShadow=!1,h.add(m),s.add(h),h}function ws(s,t,e,n,i=3.4){s.put(Wt(.16,.22,.3,12),3817544,t,e+.15,n,{},"metal").put(Wt(.05,.07,i,10),4146510,t,e+i/2,n,{},"metal").put(Wt(.2,.12,.14,12),3817544,t,e+i,n,{},"metal").put(ae(.19,14,10),16771517,t,e+i+.22,n,{glow:!0,ao:0}).put(Ke(.24,.16,12),3817544,t,e+i+.44,n,{},"metal")}function ho(s,t,e,n,i){const r=new _e().makeRotationY(i).setPosition(t,e,n);for(let o=0;o<3;o++)s.put(Q(1.8,.06,.14,.02),11105866,0,.46,-.16+o*.17,{m:r});for(let o=0;o<2;o++)s.put(Q(1.8,.14,.05,.02),11105866,0,.68+o*.19,-.29,{m:r,r:[-.15,0,0]});for(const o of[-.75,.75])s.put(Be(.07,.46,.42),3817544,o,.23,0,{m:r}),s.put(Be(.07,.5,.06),3817544,o,.7,-.27,{m:r})}function Es(s,t,e,n,i,r,o,a=[15246138,16050652,13194602]){const l=en(o);for(let c=0;c<r;c++){const h=l(0,6.28),u=Math.sqrt(l())*i,d=t+Math.cos(h)*u,p=n+Math.sin(h)*u,g=l(.16,.34);s.put(Wt(.012,.016,g,4),5933626,d,e+g/2,p,{ao:0}),s.put(ae(.065,6,4),a[c%a.length],d,e+g,p,{s:[1,.6,1],ao:.1})}}const Dc=["idle","walk","run","jump","fall","land","wave","dance","sit","cheer","drive"],Uc=new Map;function rg(s){const t=String(s);let e=Uc.get(t);if(e)return e;const n=document.createElement("canvas");n.width=1024,n.height=512;const i=n.getContext("2d");i.lineCap=i.lineJoin="round";for(let r=0;r<2;r++){i.save(),i.beginPath(),i.rect(r*512,0,512,512),i.clip(),i.translate(r*512,0);const o="#231a24",a=(p,g,v=1)=>{if(r){i.strokeStyle=o,i.lineWidth=13,i.beginPath(),i.arc(p,g-14,34*v,.35,Math.PI-.35),i.stroke();return}i.fillStyle="#fffdfa",i.beginPath(),i.ellipse(p,g,41*v,51*v,0,0,7),i.fill();const m=i.createLinearGradient(0,g-45,0,g+45);m.addColorStop(0,"#2a1c17"),m.addColorStop(.55,"#5b3b27"),m.addColorStop(1,"#a8764a"),i.fillStyle=m,i.beginPath(),i.ellipse(p,g+3,31*v,41*v,0,0,7),i.fill(),i.fillStyle="#140d10",i.beginPath(),i.ellipse(p,g+2,17*v,23*v,0,0,7),i.fill(),i.fillStyle="#fff",i.beginPath(),i.ellipse(p-11*v,g-17*v,11*v,14*v,0,0,7),i.fill(),i.beginPath(),i.arc(p+12*v,g+18*v,6*v,0,7),i.fill(),i.strokeStyle=o,i.lineWidth=11,i.beginPath(),i.ellipse(p,g,42*v,53*v,0,Math.PI*1.08,Math.PI*1.92),i.stroke()},l=(p,g,v)=>{i.strokeStyle="rgba(45,30,28,.85)",i.lineWidth=13,i.beginPath(),i.moveTo(p-34,g+v),i.quadraticCurveTo(p,g-14,p+34,g-v),i.stroke()},c=(p,g)=>{i.strokeStyle=o,i.lineWidth=15,i.beginPath(),i.arc(p,g+24,36,Math.PI*1.1,Math.PI*1.9),i.stroke()},h=()=>{for(const p of[92,420]){const g=i.createRadialGradient(p,330,4,p,330,46);g.addColorStop(0,"rgba(232,96,96,.38)"),g.addColorStop(1,"rgba(232,96,96,0)"),i.fillStyle=g,i.beginPath(),i.arc(p,330,46,0,7),i.fill()}},u=p=>{i.strokeStyle="#7a3a34",i.lineWidth=12,i.beginPath(),i.moveTo(256-p,366),i.quadraticCurveTo(256,366+p*.75,256+p,366),i.stroke()},d=p=>{i.fillStyle="#7a2a2c",i.beginPath(),i.moveTo(256-p,356),i.quadraticCurveTo(256,356+p*2,256+p,356),i.closePath(),i.fill(),i.fillStyle="#fff",i.beginPath(),i.moveTo(256-p+8,358),i.lineTo(256+p-8,358),i.lineTo(256+p-18,374),i.lineTo(256-p+18,374),i.fill()};if(h(),s===0)a(150,240),a(362,240),l(150,158,4),l(362,158,-4),u(44);else if(s===1)c(150,230),c(362,230),l(150,150,0),l(362,150,0),d(56);else if(s===2){i.fillStyle="#17191f",i.beginPath(),i.roundRect(66,186,380,104,40),i.fill();const p=i.createLinearGradient(66,186,446,290);p.addColorStop(0,"rgba(120,190,220,.75)"),p.addColorStop(.5,"rgba(120,190,220,.05)"),p.addColorStop(1,"rgba(255,190,120,.55)"),i.fillStyle=p,i.beginPath(),i.roundRect(78,198,356,80,30),i.fill(),i.strokeStyle="#7a3a34",i.lineWidth=12,i.beginPath(),i.moveTo(212,374),i.quadraticCurveTo(266,388,304,360),i.stroke()}else s===3?(a(150,236,1.14),a(362,236,1.14),l(150,142,0),l(362,142,0),i.fillStyle="#7a2a2c",i.beginPath(),i.ellipse(256,388,24,32,0,0,7),i.fill()):(a(150,240),c(362,226),l(150,156,6),l(362,168,0),d(44));i.restore()}return e=new Za(n),e.colorSpace=Ge,e.anisotropy=8,e.repeat.set(.5,1),Uc.set(t,e),e}function Na(s,t="#e8c27a"){const e=document.createElement("canvas");e.width=512,e.height=96;const n=e.getContext("2d");n.font='800 42px "Trebuchet MS",sans-serif';const i=Math.min(490,n.measureText(s).width+52);n.fillStyle="rgba(16,20,30,.72)",n.beginPath(),n.roundRect(256-i/2,14,i,64,32),n.fill(),n.strokeStyle=t,n.lineWidth=3,n.stroke(),n.fillStyle="#fff",n.textAlign="center",n.textBaseline="middle",n.fillText(s,256,48,440);const r=new Za(e);r.colorSpace=Ge;const o=new ah(new Ya({map:r,depthWrite:!1,transparent:!0,toneMapped:!1}));return o.scale.set(1.5,.28,1),o}const Ic=(s,t)=>{const e=new ee(s),n={h:0,s:0,l:0};return e.getHSL(n,Ge),e.setHSL(n.h,n.s,Math.min(.96,n.l*t+(t>1?.025:0)),Ge).getHex()},no=(s,t,e,n=.12)=>{const i=new hi,r=s/2,o=e/2;i.moveTo(-r+n,-o),i.lineTo(r-n,-o),i.quadraticCurveTo(r,-o,r,-o+n),i.lineTo(r,o-n),i.quadraticCurveTo(r,o,r-n,o),i.lineTo(-r+n,o),i.quadraticCurveTo(-r,o,-r,o-n),i.lineTo(-r,-o+n),i.quadraticCurveTo(-r,-o,-r+n,-o);const a=new ui(i,{depth:t,bevelEnabled:!0,bevelSize:.008,bevelThickness:.008,bevelSegments:2,curveSegments:8});return a.translate(0,0,-t/2),a.rotateX(-Math.PI/2),a},ri=(s,t,e)=>new ee(s).lerp(new ee(t),e).getHex();class li{constructor(t,e="",n=!1){this.root=new ye,this.body=new ye,this.name="",this.state="idle",this.t=Math.random()*6,this.j={},this.wings=[],this.blink=2,this.land=0,this.prev="idle",this.cfg={...t},this.name=e,n&&(this.ghost=new Sn({color:16777215,transparent:!0,opacity:.28,depthWrite:!1})),this.root.add(this.body),this.build()}setCfg(t){this.cfg={...t},this.build()}dispose(){this.body.traverse(t=>{const e=t;e.isMesh&&e.geometry.dispose()}),this.ft?.dispose(),this.root.removeFromParent()}build(){const t=this.cfg;this.body.traverse(P=>{const F=P;F.isMesh&&F.geometry.dispose()}),this.body.clear(),this.wings=[],this.cape=void 0,this.halo=void 0;const e=this.j={},n=(P,F,y,E,$)=>{const k=new ye;return k.position.set(y,E,$),F.add(k),e[P]=k,k},i=_h[t.skin],r=ri(i,9058858,.12),o=An[t.topColor],a=ri(o,1053208,.35),l=ri(o,16777215,.75),c=An[t.bottomColor],h=ri(c,0,.35),u=An[t.shoeColor],d=ri(u,1382172,.6),p=this.ghost?{std:this.ghost,soft:this.ghost,metal:this.ghost,glow:this.ghost,rock:this.ghost}:{},g=!this.ghost,v="soft",m=n("hips",this.body,0,.66,0),f=n("torso",m,0,.02,0),_=(P,F,y,E,$)=>{const k=Q(P,F,y,E,4).clone(),it=k.attributes.position;for(let I=0;I<it.count;I++){const B=it.getY(I)/F+.5,Y=1-$*(1-B);it.setX(I,it.getX(I)*Y),it.setZ(I,it.getZ(I)*(1-$*.5*(1-B)))}return k.computeVertexNormals(),k},x=new be;if(x.put(Q(.42,.2,.28,.09,4),c,0,0,0,{},v),x.put(_(.54,.54,.33,.13,.16),o,0,.33,0,{},v),x.put(no(.456,.04,.304),h,0,.09,0,{},v).put(Q(.09,.075,.04,.015),14267242,0,.09,.15,{},"metal"),x.put(Wt(.085,.1,.12,14),r,0,.62,0,{},v),t.topStyle===0&&(x.put(Xe(.105,.026,8,22),a,0,.595,.005,{r:[Math.PI/2,0,0],s:[1.1,1,1]},v),x.put(no(.502,.06,.322,.13),l,0,.35,0,{},v),x.put(Q(.1,.1,.02,.008),a,.13,.45,.158,{},v)),t.topStyle===1){x.put(Xe(.15,.062,10,22),o,0,.6,-.03,{r:[Math.PI/2-.25,0,0],s:[1.1,1.05,1]},v),x.put(ae(.17,14,10),a,0,.55,-.15,{s:[1.05,.8,.55]},v),x.put(Q(.3,.15,.05,.04,3),a,0,.2,.145,{},v);for(const P of[-1,1])x.put(Hn(.011,.14,6),l,P*.05,.48,.17,{},v),x.put(ae(.016,6,5),14267242,P*.05,.4,.172,{},"metal");x.put(no(.468,.045,.308),a,0,.13,0,{},v)}if(t.topStyle===2){x.put(Q(.17,.47,.03,.012),15854818,0,.35,.153,{r:[.03,0,0]},v);for(const P of[-1,1])x.put(Q(.05,.49,.035,.015),a,P*.1,.35,.156,{},v),x.put(Q(.14,.09,.06,.025),a,P*.1,.585,.1,{r:[.35,P*.55,P*.3]},v),x.put(Q(.11,.025,.02,.008),14267242,P*.18,.25,.158,{r:[0,0,P*.35]},"metal"),x.put(Q(.1,.05,.3,.02),l,P*.215,.565,0,{r:[0,0,P*-.2]},v);x.put(Q(.2,.09,.05,.025),a,0,.6,-.12,{},v),x.put(no(.468,.05,.308),a,0,.13,0,{},v)}const b=t.topStyle!==0;for(const[P,F]of[["L",-1],["R",1]]){const y=n("a"+P,f,F*.3,.51,0),E=n("e"+P,y,F*.012,-.225,0),$=new be,k=new be,it=b?o:i;$.put(ae(.1,14,12),o,0,-.005,0,{},v),$.put(Hn(.083,b?.15:.1,14),o,0,b?-.11:-.08,0,{},v),b||($.put(Hn(.066,.12,14),i,0,-.15,0,{},v),$.put(Xe(.074,.013,6,18),l,0,-.165,0,{r:[Math.PI/2,0,0]},v)),k.put(ae(b?.078:.066,12,10),it,0,0,0,{},v),k.put(Hn(b?.076:.062,.13,14),it,0,-.09,0,{},v),b&&k.put(Wt(.078,.074,.05,16),a,0,-.185,0,{},v),k.put(Q(.12,.13,.13,.055,4),i,0,-.255,.004,{},v),k.put(Hn(.027,.045,8),i,-F*.05,-.235,.06,{r:[.5,0,F*.4]},v),$.build(y,g,p),k.build(E,g,p)}for(const[P,F]of[["L",-1],["R",1]]){const y=n("l"+P,m,F*.115,-.04,0),E=n("k"+P,y,0,-.255,0),$=new be,k=new be,it=t.bottomStyle===1;$.put(Hn(.108,.13,14),c,0,-.1,0,{},v),it&&($.put(Wt(.118,.122,.12,16),c,0,-.19,0,{},v),$.put(Xe(.12,.012,6,18),h,0,-.245,0,{r:[Math.PI/2,0,0]},v));const I=it?i:c;k.put(ae(it?.075:.096,12,10),I,0,0,0,{},v),k.put(Hn(it?.07:.092,.13,14),I,0,-.1,0,{},v),it?k.put(Wt(.08,.08,.08,14),15854818,0,-.2,0,{},v):k.put(Wt(.1,.098,.045,16),h,0,-.205,0,{},v),k.put(Q(.19,.14,.3,.065,4),u,0,-.285,.045,{},v),k.put(Q(.195,.045,.31,.02,3),15986662,0,-.343,.045,{},v),k.put(Q(.17,.07,.1,.035,3),d,0,-.305,.155,{},v),k.put(Wt(.088,.09,.07,14),d,0,-.225,-.01,{},v);for(let B=0;B<3;B++)k.put(Q(.1,.014,.02,.006,1),15986662,0,-.232-B*.012,.085+B*.036,{},v);$.build(y,g,p),k.build(E,g,p)}const O=n("head",f,0,.67,0),T=new be;T.put(Q(.56,.5,.5,.2,6),i,0,.25,0,{ao:.08},v);for(const P of[-1,1])T.put(ae(.07,12,10),i,P*.285,.22,-.01,{s:[.55,1,.85]},v),T.put(ae(.04,8,6),r,P*.31,.22,.005,{s:[.4,1,.8]},v);T.put(ae(.034,10,8),r,0,.195,.255,{s:[1,.85,.8]},v),this.hair(t,T),this.hat(t,T,O),T.build(O,g,p),this.ghost||(this.ft?.dispose(),this.ft=rg(t.face).clone(),this.ft.needsUpdate=!0,this.face=new re(new Re(.4,.4),new Ue({map:this.ft,transparent:!0,depthWrite:!1,roughness:.45,polygonOffset:!0,polygonOffsetFactor:-3})),this.face.position.set(0,.235,.2525),O.add(this.face)),this.back(t,x,f),x.build(f,g,p),this.setName(this.name)}setName(t){this.name=t,this.tag&&(this.tag.material.map?.dispose(),this.tag.material.dispose(),this.tag.removeFromParent(),this.tag=void 0),t&&(this.tag=Na(t),this.tag.position.y=2.18,this.root.add(this.tag))}showName(t){this.tag&&(this.tag.visible=t)}hair(t,e){const n=t.hair;if(!n)return;const i=yh[t.hairColor],r=Ic(i,1.16),o=Ic(i,.82),a=t.hat===1||t.hat===2,l="soft",c=(d=.25)=>({ao:d}),h=(d,p,g,v,m,f,_,x,b=i)=>e.put(ae(1,10,8),b,d,p,g,{s:[m,v,m*.6],r:[f,_,x],ao:.3},l);if(n!==5){e.put(Q(a?.5:.57,a?.22:.3,a?.17:.2,.08,4),o,0,a?.24:.26,-.185,c(),l);for(const d of[-1,1])e.put(Q(.07,.19,.24,.03,3),i,d*.268,a?.27:.33,-.05,c(),l),h(d*.272,.27,.07,.085,.036,.1,Math.PI/2,0)}!a&&n!==5&&e.put(Q(.6,.24,.55,.12,5),i,0,.44,-.012,{ao:.12,top:r},l);const u=(d,p,g)=>{for(let v=0;v<d;v++){const m=v/(d-1)-.5;h(m*.45,(a?.345:.435)-Math.abs(m)*.03,.245-Math.abs(m)*.05,g+v%2*.018,.062,-.16,0,p+m*.7,v%2?i:r)}};if(n===1&&(a?u(5,.35,.06):u(7,.45,.09),!a))for(let d=0;d<5;d++)h(-.18+d*.09,.565,.05-d%2*.09,.15,.06,1.25,.2,.3,d%2?r:i);if(n===2&&(u(5,.1,a?.05:.07),!a))for(let d=0;d<16;d++){const p=d*2.4,g=.05+d/16*.2,v=Math.cos(p)*g*1.1,m=Math.sin(p)*g-.02;e.put(Ke(.075,.27,7),d%3?i:r,v,.62-g*.35,m,{r:[m*2.6,0,-v*2.8],ao:.35},l)}if(n===3&&(u(6,-.3,a?.055:.08),a||(e.put(ae(.145,16,12),i,0,.66,-.1,{top:r},l),e.put(Xe(.085,.022,8,18),An[t.topColor],0,.565,-.09,{r:[Math.PI/2,0,0]},l),h(.05,.72,-.05,.1,.05,.8,0,.6,r))),n===4){u(6,.25,a?.055:.085),e.put(Q(.6,.62,.17,.08,4),i,0,.04,-.2,{ao:.35},l);for(const d of[-1,1])e.put(Q(.1,.5,.2,.045,4),i,d*.29,.1,-.07,{ao:.35},l),h(d*.27,.05,.1,.24,.05,0,0,d*.06,r);for(let d=0;d<6;d++)h(-.24+d*.096,-.24,-.2,.12,.065,0,0,(d-2.5)*.06,d%2?i:o)}if(n===5&&(e.put(Q(.57,.12,.5,.06,4),o,0,.42,-.01,{s:[1,1,1],ao:.1},l),!a))for(let d=0;d<9;d++){const p=d/8,g=p*2.5-.7;e.put(Ke(.085,.36-Math.abs(p-.4)*.2,8),d%2?r:i,0,.3+Math.cos(g)*.32,-.03-Math.sin(g)*.3,{r:[-g,0,0],s:[.65,1,1],ao:.3},l)}if(n===6)if(u(5,0,.055),a)for(const d of[-1,1])for(let p=0;p<4;p++)e.put(ae(.1,9,7),i,d*(.29+p%2*.05),.2+p*.05,-.12+p*.05,{},l);else for(let d=0;d<22;d++){const p=d*2.4,g=.36+d/22*.36,v=.3*Math.sqrt(Math.max(.05,1-Math.pow((g-.42)/.34,2)));e.put(ae(.125,9,7),d%3?i:r,Math.cos(p)*v,g,Math.sin(p)*v*.85-.06,{ao:.25},l)}}hat(t,e,n){const i=t.hat,r=An[t.hatColor],o=t.brim??ri(r,0,.3),a="soft";if(!i)return;if(i===1&&(e.put(ur(.322,28,12),r,0,.37,-.02,{s:[1.02,.88,1],ao:.1},a),e.put(Wt(.325,.322,.06,30),o,0,.375,-.02,{s:[1.02,1,1]},a),e.put(Q(.42,.035,.27,.016,3),o,0,.385,.37,{r:[.12,0,0]},a),e.put(ae(.026,8,6),o,0,.652,-.02,{},a),e.put(Q(.12,.09,.03,.012),15854818,0,.47,.288,{r:[-.32,0,0]},a)),i===2){e.put(ur(.325,24,10),r,0,.36,-.02,{s:[1.02,1.02,1],ao:.12},a),e.put(Xe(.3,.052,10,30),o,0,.375,-.02,{r:[Math.PI/2,0,0],s:[1.03,1,1.1]},a),e.put(ae(.085,12,10),15854818,0,.72,-.02,{},a);for(let c=0;c<10;c++){const h=c/10*6.28;e.put(Hn(.012,.16,5),o,Math.cos(h)*.295,.51,Math.sin(h)*.29-.02,{r:[Math.sin(h)*-.45,0,Math.cos(h)*.45]},a)}}const l=t.hair&&t.hair!==5?.6:.52;if(i===3){e.put(Wt(.2,.185,.09,24),14921802,0,l+.03,-.02,{},"metal");for(let c=0;c<6;c++){const h=c/6*6.283;e.put(Ke(.055,.15,5),14921802,Math.sin(h)*.17,l+.13,Math.cos(h)*.17-.02,{},"metal"),e.put(ae(.026,8,6),c%2?12075343:4161439,Math.sin(h)*.2,l+.03,Math.cos(h)*.2-.02,{},a)}}if(i===4){e.put(Xe(.33,.026,8,28,Math.PI),2830136,0,.27,-.01,{s:[.98,1.08,1]},"metal");for(const c of[-1,1])e.put(Wt(.105,.105,.09,20),2830136,c*.335,.23,-.01,{r:[0,0,Math.PI/2]},a),e.put(Wt(.085,.085,.1,20),r,c*.35,.23,-.01,{r:[0,0,Math.PI/2]},a)}if(i===5&&e.put(Wt(.07,.09,.05,14),3817544,.1,l,0,{},"metal").put(Wt(.012,.012,.26,6),10134188,.1,l+.15,0,{},"metal").put(ae(.045,12,10),16757850,.1,l+.3,0,{glow:!0,ao:0}),i===6){const c=new ye;c.position.set(0,l+.18,-.02);const h=new be;h.put(Xe(.2,.018,8,34),16769952,0,0,0,{r:[Math.PI/2,0,0],glow:!0,ao:0});for(let u=0;u<5;u++){const d=u/5*6.28;h.put(Ke(.03,.07,4),16774095,Math.cos(d)*.2,.02,Math.sin(d)*.2,{glow:!0,ao:0})}h.build(c,!1),n.add(c),this.halo=c}}back(t,e,n){const i=t.back,r=An[t.backColor],o=ri(r,1053208,.35),a="soft";if(i){if(i===1){e.put(Q(.36,.4,.19,.085,4),r,0,.35,-.255,{},a),e.put(Q(.27,.17,.09,.04,3),o,0,.25,-.35,{},a),e.put(Q(.34,.12,.17,.05,3),o,0,.51,-.26,{},a),e.put(Q(.05,.04,.03,.01),14267242,0,.45,-.352,{},"metal"),e.put(Hn(.055,.28,10),13218442,0,.6,-.27,{r:[0,0,Math.PI/2]},a);for(const l of[-1,1])e.put(Q(.055,.42,.025,.012),o,l*.17,.4,.172,{r:[.02,0,0]},a)}if(i===2)for(const l of[-1,1]){const c=new ye;c.position.set(l*.08,.45,-.17),c.userData.s=l;const h=new be;for(let u=0;u<3;u++)for(let d=0;d<6-u;d++){const p=.95-d*.24-u*.05,g=.33-d*.022-u*.07;h.put(ae(1,8,6),u?ri(16052714,r,.22*u):16052714,l*Math.cos(p)*(g+.06),Math.sin(p)*g*1.35+.02,-.03-u*.014,{s:[g,.055,.014],r:[0,0,l>0?p:Math.PI-p],ao:.12},a)}h.build(c,!this.ghost,this.ghost?{soft:this.ghost}:{}),n.add(c),this.wings.push(c)}if(i===3){e.put(Xe(.17,.035,8,20),o,0,.585,-.02,{r:[Math.PI/2,0,0],s:[1.3,1.05,1]},a);const l=new Re(.5,.85,6,8);l.translate(0,-.425,0);const c=new re(l,this.ghost??new Ue({color:r,roughness:.75,side:2}));c.position.set(0,.58,-.17),c.castShadow=!this.ghost,n.add(c),this.cape=c,c.userData.base=l.attributes.position.array.slice()}}}update(t,e,n=0){this.t+=t,this.state!==e&&((this.state==="fall"||this.state==="jump")&&e!=="fall"&&e!=="jump"&&(this.land=.16),this.prev=this.state,this.state=e),this.land=Math.max(0,this.land-t),this.body.position.set(e==="drive"?.38:0,e==="drive"?.42:0,e==="drive"?-.28:0);const i=this.cfg.anim,r=this.t,o=this.j;let a=0,l=0,c=-.18,h=-.18,u=0,d=0,p=.04,g=.04,v=-.1,m=.1,f=0,_=0,x=0,b=0,O=0,T=0,P=0;if(e==="walk"||e==="run"){const k=e==="run",it=r*(k?9.6:7.4)*Math.min(1.25,Math.max(.55,n/(k?7:4.2)))*(i===1?1.12:1),I=Math.sin(it),B=Math.cos(it),Y=k?.95:.6;u=-I*Y,d=I*Y,p=Math.max(0,B)*(k?1.5:.85)+.08,g=Math.max(0,-B)*(k?1.5:.85)+.08,a=I*Y*.9,l=-I*Y*.9,c=h=k?-1.35:-.42,f=Math.abs(B)*(k?.055:.028)*(i===1?2:1),_=k?.2:.06,x=I*.13,b=-x,T=I*.03,i===2&&(_-=.1,a*=.6,l*=.6,T=I*.09,O=.05,v-=.1,m+=.1)}else if(e==="jump")a=-.6,l=-2.6,v=-.9,c=-.4,h=-.3,u=-.95,p=1.3,d=.25,g=.5,_=.05,O=-.15;else if(e==="fall"){const k=Math.sin(r*13)*.16;v=-1.7+k,m=1.7-k,c=h=-.35,u=-.35,d=.3,p=.7,g=.55,_=.12,O=.18}else if(e==="wave")m=2.55+Math.sin(r*9)*.1,h=0,l=0,o.eR.rotation.z=Math.sin(r*9)*.5,b=.12,T=-.04,f=Math.sin(r*2.2)*.008;else if(e==="dance"){const k=r*7.2,it=Math.sin(k),I=Math.floor(k/12.566)%2;f=-Math.abs(it)*.05,x=Math.sin(k/2)*.45,b=-x*.6,T=it*.08,I?(v=-2.3+it*.35,m=2.3+it*.35,c=h=-.5):(a=-1.1+it*.7,l=-1.1-it*.7,c=h=-1.4),u=it*.28,d=-it*.28,p=g=.3+Math.abs(it)*.25}else if(e==="cheer"){const k=Math.abs(Math.sin(r*6));f=k*.16,v=-2.6,m=2.6,c=h=-.3-k*.3,p=g=(1-k)*.4,O=-.15}else if(e==="sit"||e==="drive")P=-.27,u=d=-1.5,p=g=e==="drive"?1.1:1.45,a=l=e==="drive"?-1.15:-.35,c=h=e==="drive"?-.5:-.75,v=e==="drive"?.1:-.08,m=-v,b=e==="sit"?Math.sin(r*.7)*.25:0;else{const k=Math.sin(r*1.9);f=k*.007,a=k*.04,l=-k*.03,b=Math.sin(r*.63)*.22,O=Math.sin(r*.41)*.05,T=Math.sin(r*.5)*.015,i===2&&(h=-1,l=.1,m=.45)}this.land>0&&(P-=.09*Math.sin(this.land/.16*Math.PI),p+=.4,g+=.4,u-=.25,d-=.25);const F=1-Math.exp(-t*(e==="walk"||e==="run"?22:13)),y=(k,it,I)=>{k[it]+=(I-k[it])*F};y(o.aL.rotation,"x",a),y(o.aR.rotation,"x",l),y(o.aL.rotation,"z",v),y(o.aR.rotation,"z",m),y(o.eL.rotation,"x",c),y(o.eR.rotation,"x",h),e!=="wave"&&y(o.eR.rotation,"z",0),y(o.lL.rotation,"x",u),y(o.lR.rotation,"x",d),y(o.kL.rotation,"x",p),y(o.kR.rotation,"x",g),o.hips.position.y+=(.66+f+P-o.hips.position.y)*F,y(o.torso.rotation,"x",_),y(o.torso.rotation,"y",x),y(o.torso.rotation,"z",T),y(o.head.rotation,"y",b),y(o.head.rotation,"x",O-_*.6),this.blink-=t,this.face&&(this.ft.offset.x=this.blink<.13?.5:0,this.blink<0&&(this.blink=1.6+Math.random()*3.6));const E=e==="jump"||e==="fall",$=Math.sin(r*(E?16:2.2))*(E?.55:.12);for(const k of this.wings)k.rotation.y=k.userData.s*(.35+$);if(this.halo&&(this.halo.rotation.y+=t*1.4),this.cape){const k=this.cape.geometry.attributes.position,it=this.cape.userData.base,I=e==="run"?.85:e==="walk"?.4:E?1.1:.12;for(let B=0;B<k.count;B++){const Y=-it[B*3+1]/.85,vt=it[B*3];k.setXYZ(B,vt*(1+Y*.35),it[B*3+1]*(1-I*.22*Y),-Y*Y*I*.55-.03-Y*.05+Math.sin(r*5-Y*4+vt*5)*.03*Y)}k.needsUpdate=!0,this.cape.geometry.computeVertexNormals()}}}const zh=["skin","hair","hairColor","face","hat","hatColor","back","backColor","topStyle","topColor","bottomStyle","bottomColor","shoeColor","anim"],Nc=s=>zh.map(t=>s[t]),Fc=s=>Object.fromEntries(zh.map((t,e)=>[t,s[e]]));class og{constructor(t){this.url=t,this.status="off",this.reason="",this.id=0,this.remotes=new Map,this.counts={},this.room="",this.offset=0,this.on={},this.makeVehicle=null,this.ws=null,this.scene=null,this.delay=1200,this.acc=0,this.last="",this.keep=0,this.want="",this.tm=0,this.idleAt=performance.now(),this.blocked=new Set,this.hideAt=0,this.fails=0,this.force=!1;try{JSON.parse(localStorage.getItem("mvx.hidden.v1")||"[]").forEach(e=>this.blocked.add(e))}catch{}for(const e of["pointerdown","keydown","touchstart"])addEventListener(e,()=>{this.idleAt=performance.now(),this.want&&this.status==="off"&&this.reason==="idle"&&this.open()},{passive:!0});document.addEventListener("visibilitychange",()=>{document.hidden?this.hideAt=window.setTimeout(()=>this.drop("idle"),3e4):(clearTimeout(this.hideAt),this.want&&this.status==="off"&&this.open())})}now(){return Date.now()+this.offset}enter(t,e){if(this.clear(),this.scene=e,this.want=t,this.room="",this.last="",!this.url||!We.online){this.status="off",this.reason=We.online?"nourl":"disabled",this.on.change?.();return}this.ws&&this.ws.readyState===1?this.join():this.open()}leave(){this.clear(),this.scene=null,this.want="",this.room="",this.close(),this.status="off",this.reason="",this.on={}}close(){clearTimeout(this.tm);const t=this.ws;if(this.ws=null,t){t.onclose=t.onmessage=t.onerror=t.onopen=null;try{t.close()}catch{}}}drop(t){this.close(),this.clear(),this.status="off",this.reason=t,this.on.change?.()}toggle(t){We.online=t,er(),t?this.want&&this.open():this.drop("disabled")}open(){this.close(),this.status="connecting",this.on.change?.();let t;try{t=new WebSocket(this.url)}catch{this.status="off",this.reason="error";return}this.ws=t;const e=window.setTimeout(()=>{t.readyState===0&&t.close()},9e3);t.onopen=()=>{clearTimeout(e),this.delay=1200,this.fails=0,this.join()},t.onmessage=n=>{try{this.msg(JSON.parse(n.data))}catch{}},t.onclose=()=>{clearTimeout(e),this.ws=null,this.clear(),this.room="",this.fails++,this.status="off",this.reason="unreachable",this.on.change?.(),this.want&&!document.hidden&&this.fails<6&&(this.tm=window.setTimeout(()=>this.open(),this.delay),this.delay=Math.min(3e4,this.delay*2))}}tx(t){this.ws?.readyState===1&&this.ws.send(JSON.stringify(t))}join(){this.want&&me&&this.tx({t:"join",room:this.want,n:me.display,av:Nc(me.avatar)})}sendAvatar(){me&&this.tx({t:"av",av:Nc(me.avatar)})}race(){this.tx({t:"race"})}go(){this.tx({t:"go"})}fin(){this.tx({t:"fin"})}add(t){if(!this.scene||t.id===this.id||this.remotes.has(t.id))return;const e=Fc(t.av),n=new li(e,t.n),i={id:t.id,name:t.n,av:n,buf:[],hidden:this.blocked.has(t.n),vid:0,cfg:e,gap:100};n.root.visible=!1,this.scene.add(n.root),this.remotes.set(t.id,i),t.s&&this.push(i,t.s)}push(t,e){const n=t.buf[t.buf.length-1]?.t;if(n){const i=performance.now()-n;i<700&&(t.gap+=(i-t.gap)*.15)}t.buf.push({t:performance.now(),x:e[0],y:e[1],z:e[2],f:e[3],a:e[4],v:e[5]}),t.buf.length>20&&t.buf.shift()}rm(t){const e=this.remotes.get(t);e&&(e.av.dispose(),e.veh?.removeFromParent(),this.remotes.delete(t))}clear(){[...this.remotes.keys()].forEach(t=>this.rm(t))}hide(t){const e=this.remotes.get(t);if(e){e.hidden=!e.hidden,e.hidden?this.blocked.add(e.name):this.blocked.delete(e.name);try{localStorage.setItem("mvx.hidden.v1",JSON.stringify([...this.blocked]))}catch{}}}msg(t){if(t.t==="hi")this.clear(),this.id=t.id,this.offset=t.now-Date.now(),this.room=t.room,this.counts=t.n,this.counts[t.room]=(this.counts[t.room]||0)+1,this.status="online",this.reason="",t.list.forEach(e=>this.add(e)),this.last="",this.on.change?.();else if(t.t==="in")this.add(t),this.on.change?.();else if(t.t==="out")this.rm(t.id),this.on.change?.();else if(t.t==="w")for(const e of t.w){const n=this.remotes.get(e[0]);n&&this.push(n,e.slice(1))}else if(t.t==="av"){const e=this.remotes.get(t.id);e&&(e.cfg=Fc(t.av),e.av.setCfg(e.cfg))}else t.t==="fix"?(this.force=!0,this.last=""):t.t==="race"?this.on.race?.(t.at-this.offset,t.by):t.t==="fin"?this.on.fin?.(t.id,t.n,t.ms):t.t==="pong"&&(this.counts=t.n,this.on.change?.())}tick(t,e){if(this.status==="online"&&e){if(this.acc+=t,this.keep+=t,this.acc>.1||e.tp){this.acc=0,this.force&&(e.tp=!0,this.force=!1);const n=[+e.x.toFixed(2),+e.y.toFixed(2),+e.z.toFixed(2),+e.f.toFixed(2),Dc.indexOf(e.a),e.v,e.tp?1:0],i=n.join();i!==this.last&&(this.last=i,this.keep=0,this.tx({t:"s",s:n}))}this.keep>12&&(this.keep=0,this.tx({t:"ping"})),performance.now()-this.idleAt>24e4&&this.drop("idle")}for(const n of this.remotes.values()){const i=performance.now()-Math.min(560,Math.max(160,n.gap*1.6)),r=n.buf;if(!r.length||n.hidden){n.av.root.visible=!1,n.veh&&(n.veh.visible=!1);continue}let o=r.length-1;for(;o>0&&r[o].t>i;)o--;const a=r[o],l=r[Math.min(o+1,r.length-1)];let c=l.t>a.t?Math.min(1,Math.max(0,(i-a.t)/(l.t-a.t))):1;const h=Math.hypot(l.x-a.x,l.z-a.z)>9;h&&(c=1);const u=n.av.root;u.visible=!0,u.position.set(a.x+(l.x-a.x)*c,a.y+(l.y-a.y)*c,a.z+(l.z-a.z)*c);let d=l.f-a.f;d=Math.atan2(Math.sin(d),Math.cos(d)),u.rotation.y=a.f+d*c;const p=l.t>a.t&&!h?Math.hypot(l.x-a.x,l.z-a.z)/Math.max(.08,(l.t-a.t)/1e3):0;n.av.update(t,Dc[l.a]||"idle",Math.min(8,p)),l.v!==n.vid&&(n.veh?.removeFromParent(),n.veh=void 0,n.vid=l.v,l.v&&this.makeVehicle&&this.scene&&(n.veh=this.makeVehicle(l.v),this.scene.add(n.veh))),n.veh&&(n.veh.visible=!0,n.veh.position.copy(u.position),n.veh.rotation.y=u.rotation.y)}}}const Oh=`<svg viewBox="0 0 120 120" width="100%" height="100%"><defs><linearGradient id="mg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".45" stop-color="#aeb6c8"/><stop offset=".6" stop-color="#f4f6fb"/><stop offset="1" stop-color="#7d869b"/></linearGradient></defs>
<path d="M60 6 L108 34 V86 L60 114 L12 86 V34 Z" fill="none" stroke="url(#mg)" stroke-width="3.2" stroke-linejoin="round"/>
<path d="M60 22 L94 42 V78 L60 98 L26 78 V42 Z" fill="none" stroke="url(#mg)" stroke-width="1.6" opacity=".7"/>
<path d="M30 78 L60 28 L90 78 Z" fill="url(#mg)" opacity=".95"/><path d="M60 28 L60 78 L30 78 Z" fill="#fff" opacity=".35"/><path d="M44 78 L60 52 L76 78" fill="none" stroke="#000" stroke-width="3" stroke-linejoin="round"/><path d="M18 90 H102" stroke="url(#mg)" stroke-width="2.4"/></svg>`;function ag(s){return new Promise(t=>{const e=document.createElement("div");e.className="layer",e.style.cssText="background:#000;z-index:100;display:flex;flex-direction:column;align-items:center;justify-content:center;cursor:pointer",e.innerHTML=`<style>
    @keyframes ei{0%{opacity:0;transform:scale(.88)}100%{opacity:1;transform:scale(1)}}@keyframes ti{0%{opacity:0;letter-spacing:.9em}100%{opacity:1;letter-spacing:.55em}}
    @keyframes sh{0%{transform:translateX(-160%) skewX(-20deg)}100%{transform:translateX(260%) skewX(-20deg)}}@keyframes fo{to{opacity:0}}
    #iw{position:relative;width:min(34vw,190px);aspect-ratio:1;opacity:0;animation:ei 1.3s ease .5s forwards;filter:drop-shadow(0 0 22px rgba(190,205,255,.25));overflow:hidden}
    #iw i{position:absolute;top:0;bottom:0;width:36%;background:linear-gradient(90deg,transparent,rgba(255,255,255,.85),transparent);mix-blend-mode:overlay;animation:sh 1.5s ease 1.5s forwards;transform:translateX(-160%)}
    #it{margin-top:26px;font-weight:300;font-size:min(5.4vw,26px);color:#d9deea;opacity:0;animation:ti 1.4s ease 2.0s forwards;padding-left:.55em}</style>
    <div id="iw">${Oh}<i></i></div><div id="it">DUSKWAY</div>`,s.appendChild(e);let n=!1;const i=()=>{n||(n=!0,e.style.animation="fo .7s forwards",setTimeout(()=>{e.remove(),t()},720))};try{Se.intro()}catch{}setTimeout(i,4800),e.addEventListener("pointerdown",i)})}const Fa=[12077114,4161423,14262858,6258510,15327956,3095378,9067130,13204042];function uo(s,t=!0,e=!1){const n=new ye,i=new be,r=Fa[s%Fa.length],o=2303533,a="soft",l="metal";i.put(Q(1.78,.5,4,.2,4),r,0,.55,0,{ao:.3},a).put(Q(1.66,.2,1.25,.1,3),r,0,.8,1.28,{r:[.07,0,0]},a).put(Q(1.66,.22,.85,.1,3),r,0,.82,-1.5,{},a).put(Q(1.84,.16,3.7,.07,2),o,0,.32,0,{},a);for(const h of[-1,1]){i.put(Q(.16,.34,1.9,.08,3),r,h*.8,.88,-.15,{},a).put(Q(.05,.05,1.7,.02),14211806,h*.9,.62,-.1,{},l).put(Q(.1,.1,.16,.04),r,h*1.02,1.12,.62,{},a);for(const u of[-1.28,1.28])i.put(Xe(.4,.07,8,18,Math.PI),r,h*.87,.36,u,{r:[0,Math.PI/2,0]},a);i.put(ae(.15,14,10),16773839,h*.6,.66,1.94,{s:[1,.85,.5],glow:!0,ao:0}).put(Q(.32,.11,.06,.03),13778990,h*.6,.7,-1.98,{glow:!0,ao:0})}if(i.put(Q(.8,.14,.05,.03),o,0,.55,2,{},a).put(Q(1.7,.12,.14,.05),14211806,0,.36,2.02,{},l).put(Q(1.7,.12,.14,.05),14211806,0,.36,-2.02,{},l),e)i.put(Q(1.5,.56,2,.22,4),3359310,0,1.16,-.25,{top:5599359},l).put(Q(1.42,.1,1.6,.05,3),r,0,1.45,-.25,{},a);else{i.put(Q(1.42,.1,1.9,.04),5914674,0,.72,-.2,{},a);for(const h of[-.38,.38])i.put(Q(.6,.16,.6,.07,3),10120008,h,.72,-.3,{},a).put(Q(.58,.62,.17,.08,3),10120008,h,1,-.64,{r:[-.18,0,0]},a);i.put(Q(1.5,.2,.3,.08,3),o,0,.94,.62,{},a).put(Xe(.17,.025,8,20),o,.38,1.02,.4,{r:[-.45,0,0]},a).put(Q(1.46,.05,.06,.02),14211806,0,1.42,.62,{},l);for(const h of[-1,1])i.put(Q(.05,.5,.06,.02),14211806,h*.72,1.18,.7,{r:[-.3,0,0]},l)}if(i.build(n,t),!e){const h=new re(new Re(1.42,.46),new Ue({color:13625070,transparent:!0,opacity:.3,roughness:.05,side:2}));h.position.set(0,1.18,.7),h.rotation.x=-.3,n.add(h)}const c=[];for(const[h,u]of[[-.8,1.28],[.8,1.28],[-.8,-1.28],[.8,-1.28]]){const d=new ye,p=new be;p.put(Wt(.35,.35,.24,22),1908516,0,0,0,{r:[0,0,Math.PI/2],ao:0},a).put(Wt(.2,.2,.26,16),14211806,0,0,0,{r:[0,0,Math.PI/2],ao:0},l);for(let v=0;v<5;v++)p.put(Be(.27,.05,.3),9080728,0,0,0,{r:[v*1.257,0,0],ao:0},l);const g=new ye;p.build(g,t),d.add(g),d.position.set(h,.35,u),n.add(d),c.push(d)}return n.userData.wheels=c,n}function za(s,t,e,n=0){s.userData.wheels.forEach((i,r)=>{i.children[0].rotation.x+=t*e/.35,r<2&&(i.rotation.y=n*.5)})}const rs=9.4,Te=(s,t,e)=>new z(s,t,e),zc=Te(-15.5,1.6,-7),Oc=Te(16,.4,-7),lg=Te(13,10,-29),va=[[0,"Skybound Obby","Race across islands in the sky"],[2.5,"Nova City","Drive, explore and deliver"],[4.9,"Buildverse","Build a place of your own"],[7.1,"",""]],os=[[0,Te(-25,7.6,5.5),Te(-15.5,4.2,-7)],[1.2,Te(-20.5,7,6.8),Te(-15.4,4.3,-7)],[2.2,Te(-13,6.6,8),Te(-13.5,3.8,-7)],[3.3,Te(8.2,5.6,5),Te(15.4,2,-7)],[4.5,Te(17,5.4,6),Te(16,2,-7)],[5.7,Te(21.5,13.6,-17.5),Te(13.4,11.4,-29)],[6.7,Te(12.5,13.8,-15.5),Te(12.8,11.4,-29)],[8.4,Te(0,5.8,22),Te(0,5.7,-3)],[9.4,Te(0,5.2,20),Te(0,5.7,-3)]];function xa(s,t){const e=new hi,n=(i,r)=>[Math.sin(r*Math.PI/3)*i,Math.cos(r*Math.PI/3)*i];for(let i=0;i<6;i++){const[r,o]=n(s,i);i?e.lineTo(r,o):e.moveTo(r,o)}if(e.closePath(),t){const i=new _o;for(let r=5;r>=0;r--){const[o,a]=n(t,r);r===5?i.moveTo(o,a):i.lineTo(o,a)}i.closePath(),e.holes.push(i)}return e}const _a=s=>{const t=new hi;return s.forEach(([e,n],i)=>i?t.lineTo(e,n):t.moveTo(e,n)),t.closePath(),t},as=(s,t,e=.06)=>new ui(s,{depth:t,bevelEnabled:!0,bevelThickness:e,bevelSize:e,bevelSegments:3,curveSegments:1});function cg(s,t){const e=document.createElement("div");e.className="layer",e.style.cssText="z-index:90;cursor:default;overflow:hidden;touch-action:none",e.innerHTML=`<style>
  .mv-v{position:absolute;inset:0;pointer-events:none;background:radial-gradient(120% 90% at 50% 42%,transparent 55%,rgba(18,6,48,.62)),linear-gradient(0deg,rgba(18,7,50,.9),rgba(18,7,50,0) 30%)}
  .mv-logo{position:absolute;top:max(3.6vh,12px);left:0;right:0;text-align:center;opacity:0;pointer-events:none}.mv-logo.on{opacity:1}
  .mv-w{display:inline-block;position:relative;font-size:min(12.6vw,13.5vh,100px);line-height:1.05;font-weight:900;letter-spacing:.09em;padding-left:.09em;filter:drop-shadow(0 3px 0 #4a2f9e) drop-shadow(0 12px 26px rgba(20,4,60,.75))}
  .mv-w span{display:inline-block;background:linear-gradient(180deg,#fff 8%,#f3ecff 42%,#c3aef5 58%,#fff 92%);-webkit-background-clip:text;background-clip:text;color:transparent;opacity:0}
  .mv-logo.on .mv-w span{animation:mvU .8s cubic-bezier(.2,1.4,.35,1) forwards}
  .mv-w::after{content:"MIVOXERA";position:absolute;inset:0;padding-left:.09em;background:linear-gradient(105deg,transparent 42%,rgba(255,255,255,.95) 50%,transparent 58%) no-repeat;background-size:260% 100%;background-position:130% 0;-webkit-background-clip:text;background-clip:text;color:transparent}
  .mv-logo.on .mv-w::after{animation:mvS 2.6s ease 1.1s infinite}
  .mv-logo p{margin:.5em 0 0;font-size:min(4vw,19px);font-weight:700;color:#fff;letter-spacing:.04em;text-shadow:0 2px 12px rgba(20,4,60,.9);opacity:0}.mv-logo.on p{animation:mvF .7s ease .75s forwards}
  @keyframes mvU{from{opacity:0;transform:translateY(.55em) scale(.8)}to{opacity:1;transform:none}}@keyframes mvS{from{background-position:130% 0}55%,to{background-position:-40% 0}}@keyframes mvF{to{opacity:1}}
  .mv-b{position:absolute;left:0;right:0;bottom:0;padding:0 max(22px,6vw) max(22px,env(safe-area-inset-bottom));color:#fff}
  .mv-c{min-height:78px;transition:opacity .35s,transform .35s;opacity:0;transform:translateY(14px)}.mv-c.on{opacity:1;transform:none}
  .mv-c b{display:block;font-size:clamp(26px,5.6vw,46px);font-weight:900;line-height:1.1;text-shadow:0 3px 18px rgba(20,4,60,.85)}.mv-c i{display:block;font-style:normal;font-weight:600;font-size:clamp(14px,2.6vw,18px);margin-top:4px;opacity:.94;text-shadow:0 2px 10px rgba(20,4,60,.9)}
  .mv-t{position:relative;height:6px;border-radius:6px;background:rgba(255,255,255,.2);margin:20px 14px 16px}.mv-t>i{position:absolute;left:0;top:0;bottom:0;width:0;border-radius:6px;background:linear-gradient(90deg,#8a5cff,#d58cff 55%,#ffd2a6);box-shadow:0 0 18px rgba(200,140,255,.75)}
  .mv-h{position:absolute;top:50%;left:0;width:34px;height:34px;margin:-17px 0 0 -17px;border-radius:50%;background:#3b1c86;padding:5px;box-shadow:0 0 0 2px rgba(255,255,255,.55),0 0 22px rgba(200,140,255,.95)}
  .mv-s{display:flex;justify-content:space-between;gap:14px;font-size:14px;font-weight:700}.mv-s span:last-child{opacity:.85;font-weight:600;text-align:right}
  .mv-k{position:absolute;right:max(18px,3vw);top:max(18px,env(safe-area-inset-top));border:0;border-radius:99px;min-height:44px;padding:0 20px;font:700 14px/1 inherit;font-family:inherit;color:#fff;background:rgba(32,12,84,.6);opacity:0;transition:opacity .4s;pointer-events:none;cursor:pointer}.mv-k.on{opacity:1;pointer-events:auto}
  .mv-f{position:absolute;inset:0;background:radial-gradient(circle at 50% 46%,#fff 0,#e6ceff 26%,#7a42e0 70%,#3b1c86);opacity:0;pointer-events:none}
  @media (max-height:430px){.mv-c{min-height:52px}.mv-t{margin:12px 14px 10px}.mv-c b{font-size:24px}}
  @media (max-aspect-ratio:3/4){.mv-logo{top:11vh}.mv-w{font-size:14.2vw;letter-spacing:.04em;padding-left:.04em}.mv-w::after{padding-left:.04em}}</style>
  <div class="mv-v"></div><div class="mv-logo"><div class="mv-w" aria-label="MIVOXERA">${"MIVOXERA".split("").map((A,D)=>`<span style="animation-delay:${D*.06}s">${A}</span>`).join("")}</div><p>One avatar. Every world.</p></div>
  <div class="mv-b"><div class="mv-c"><b></b><i></i></div><div class="mv-t"><i></i><div class="mv-h">${Oh.replace('id="mg"','id="mgl"').replace(/url\(#mg\)/g,"url(#mgl)").replace('stroke="#000"','stroke="#3b1c86"').replace(/<path d="M18 90[^>]*>/,"")}</div></div><div class="mv-s"><span data-l>Starting</span><span>Game server: <b data-s>checking</b></span></div></div>
  <button class="mv-k">Skip</button><div class="mv-f"></div>`,s.appendChild(e);const n=A=>e.querySelector(A),i=n(".mv-c"),r=n(".mv-logo"),o=n(".mv-t>i"),a=n(".mv-h"),l=n(".mv-k"),c=n(".mv-f"),h=new Di,u=16755128,d={top:4465592,mid:16753574,bot:12024772,sun:[.02,.1,-1],sunCol:16762250,cloud:.62,star:.45},p=new Qn(d);h.add(p.mesh),h.environment=vr(t,{...d,top:6970040,sun:[-.5,.5,.7]},9071280),h.fog=new Fi(u,40,190),h.add(new _s(13154559,9067128,.75)),t.shadowMap.enabled=!0;const g=xr(h,[-.55,.62,.62],16768180,2.7,!0,27);g.position.add(Te(3,0,-9)),g.target.position.set(3,0,-9);const v=new rl(16751210,1.5);v.position.set(6,9,-30),h.add(v);const m={uT:{value:0},hz:{value:new ee(u)}},f=new re(new Re(1400,1400,1,1),new qe({uniforms:m,toneMapped:!1,vertexShader:"varying vec3 w;void main(){vec4 q=modelMatrix*vec4(position,1.);w=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}",fragmentShader:`uniform float uT;uniform vec3 hz;varying vec3 w;float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
    float fb(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*abs(vn(p)*2.-1.);p=mat2(1.6,1.2,-1.2,1.6)*p+4.1;a*=.5;}return 1.-s;}
    void main(){vec2 p=w.xz*.028+vec2(uT*.012,uT*.02);float n=fb(p),e=.05;float dz=n-fb(p+vec2(0.,-e)),dx=n-fb(p+vec2(e*.8,0.));float l=clamp(.5+dz*3.2+dx*1.6,0.,1.);float h=smoothstep(.3,.95,n);
    vec3 c=mix(vec3(.31,.17,.52),vec3(.72,.42,.72),h);c=mix(c,vec3(1.,.76,.66),l*h*.95);float dist=length(w.xz-cameraPosition.xz);c=mix(c,hz,smoothstep(50.,330.,dist));gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
}`}));f.rotation.x=-Math.PI/2,f.position.y=-11,h.add(f);const _=en(99),x=[],b=(A,D,ot,Et,Nt,Yt=0,Zt=1)=>{const jt=new li({...al,...A});return jt.root.position.set(ot,Et,Nt),jt.root.rotation.y=Yt,jt.root.scale.setScalar(Zt),D.add(jt.root),x.push(jt),jt},O=(A,D,ot,Et,Nt,Yt=.6,Zt=1)=>{const jt=[];for(let Lt=0;Lt<A*4&&jt.length<A;Lt++){const ne=_(0,6.283),de=_(D,ot),xe=Math.sin(ne)*de,He=Math.cos(ne)*de;Nt(xe,He)&&jt.push({k:Et[jt.length%Et.length],x:xe,y:0,z:He,s:_(Yt,Zt)})}return jt},T=Dn(h,8.4,9,5,8824928,9270928),P=new be;Cn(T,O(15,5.2,7.6,["blossom","pine","blossom","bush"],(A,D)=>!(Math.abs(A)<3&&D>0)&&D<3.4,.7,1.05)),ir(T,3600,A=>{const D=A(0,6.283),ot=Math.sqrt(A())*8,Et=Math.sin(D)*ot,Nt=Math.cos(D)*ot;return Math.abs(Et)<1.35&&Nt>-2?null:[Et,0,Nt]},5732936,11124848);for(let A=0;A<9;A++)for(let D=-1;D<=1;D++)P.put(Q(.82,.14,.78,.05),[15194598,14206684,15853290][(A*2+D+3)%3],D*.86+_(-.03,.03),.03,7.4-A*.82);for(let A=0;A<3;A++)P.put(Q(7.2-A*.9,.34,2.8-A*.6,.08,3),[12166607,13285596,14471144][A],0,.15+A*.32,-3.2);Es(P,-3.2,0,4.4,1.5,24,3,[16761558,16769704,14268671]),Es(P,3.3,0,4.2,1.5,24,8,[16769704,16761558,14268671]);for(const A of[-1,1])for(const D of[5.4,1.4])ws(P,A*2.1,0,D,2.1);P.build(T);for(const A of[-1,1])for(const D of[5.4,1.4]){const ot=jn(16764810,2.6,.5);ot.position.set(A*2.1,2.3,D),T.add(ot)}const F=new ye;F.position.set(0,5.2,-3.2),T.add(F);const y=new Ue({color:16183807,metalness:.85,roughness:.24,emissive:6965936,emissiveIntensity:.28}),E=new Ue({color:4859048,metalness:.4,roughness:.35,emissive:5909200,emissiveIntensity:.55}),$=(A,D,ot=0,Et=F)=>{const Nt=new re(A,D);return Nt.position.z=ot,Nt.castShadow=!0,Et.add(Nt),Nt};$(as(xa(4.7,4.15),.7,.1),y,-.35),$(as(xa(4.12,3.86),.5,.02),E,-.25);const k=$(as(xa(3.25,3.05),.22,.05),y,.1),it=dl(3477684,11030015,1),I=$(new on(3.98,6,Math.PI/6),it,-.05);I.castShadow=!1;{const A=I.geometry.attributes.uv,D=I.geometry.attributes.position;for(let ot=0;ot<A.count;ot++)A.setXY(ot,D.getX(ot)/8.9+.5,D.getY(ot)/8.9+.5)}const B=$(new on(3.98,6,Math.PI/6),new Sn({color:3281546,toneMapped:!1}),-.2);B.castShadow=!1;const Y=new ye;Y.position.set(0,-.15,.45),F.add(Y),$(as(_a([[-1.95,-1.2],[0,1.95],[1.95,-1.2],[1.02,-1.2],[0,.42],[-1.02,-1.2]]),.36,.08),y,0,Y),$(as(_a([[-.62,-1.2],[0,-.22],[.62,-1.2]]),.36,.08),y,0,Y);const vt=jn(11565823,19,.55);vt.position.set(0,5.4,-4.6),T.add(vt);const pt=new vh(12159743,60,16,1.8);pt.position.set(0,4.6,.6),T.add(pt);const Mt=[b({skin:1,hair:1,hairColor:1,topStyle:1,topColor:5,bottomColor:9,back:1,backColor:11},T,0,.1,4.9,0,1.12),b({skin:3,hair:6,hairColor:0,topStyle:0,topColor:1,bottomStyle:1,bottomColor:9,face:1,shoeColor:8},T,-1.75,.1,4,.18),b({skin:0,hair:4,hairColor:2,topStyle:2,topColor:4,bottomColor:10,face:4},T,1.75,.1,4,-.18),b({skin:4,hair:2,hairColor:0,topStyle:1,topColor:11,bottomColor:9,hat:2,hatColor:0,face:1},T,-3.4,0,3,.3),b({skin:2,hair:3,hairColor:1,topStyle:0,topColor:8,bottomColor:5,hat:4,hatColor:7},T,3.4,0,3,-.3)],ft=["wave","cheer","wave","dance","dance"],mt=new ye;mt.position.copy(zc),h.add(mt);const At=Dn(mt,3.6,6,21,9680741,9270928);Cn(At,O(7,2.1,3.1,["pine","blossom","bush"],(A,D)=>D<1.2,.5,.75)),ir(At,700,A=>{const D=A(0,6.283),ot=Math.sqrt(A())*3.4;return[Math.sin(D)*ot,0,Math.cos(D)*ot]});const lt=[16740221,16752717,16765775,7328650,5227744,7310847,11565823,16744388,16740221,16752717],St=lt.map((A,D)=>{const ot=.35+D*.52,Et=4.9-D*.12;return Te(Math.sin(ot-1.2)*Et,.5+D*.62,Math.cos(ot-1.2)*Et)}),Dt=new be;St.forEach((A,D)=>{Dt.put(Q(1.5,.34,1.5,.12,4),lt[D],A.x,A.y-.17,A.z,{r:[0,.3+D*.5,0],ao:.25},"soft").put(Q(1.22,.05,1.22,.02),16777215,A.x,A.y+.005,A.z,{r:[0,.3+D*.5,0],ao:0},"soft").put(Ke(.5,.7,6),9270928,A.x,A.y-.68,A.z,{r:[Math.PI,0,0]},"rock")});{const A=St[9];Dt.put(Wt(.05,.05,2.2,10),15920383,A.x+.45,A.y+1.1,A.z,{},"metal").put(ae(.11,12,8),16765775,A.x+.45,A.y+2.24,A.z,{glow:!0,ao:0})}Dt.build(mt);const Ot=new Re(1.2,.7,10,4);Ot.translate(.6,0,0);const Gt=new re(Ot,new Ue({color:9063935,roughness:.6,side:2,emissive:4856496,emissiveIntensity:.35}));Gt.position.set(St[9].x+.48,St[9].y+1.82,St[9].z),mt.add(Gt);const qt=Ot.attributes.position.array.slice(),Kt=new ye,$t=new be;$t.put(Wt(.34,.46,.7,18),15920383,0,.35,0,{},"soft");for(const A of[-1,1])for(let D=0;D<4;D++)$t.put(Wt(.15,.15,.62,14),D%2?16777215:16732004,A*(.6+D*.6),.62,0,{r:[0,0,Math.PI/2],ao:.1},"soft");$t.build(Kt),mt.add(Kt);const Bt=as(_a([...Array(10)].map((A,D)=>{const ot=D*Math.PI/5,Et=D%2?.14:.32;return[Math.sin(ot)*Et,Math.cos(ot)*Et]})),.08,.03),N=new Ue({color:16763194,metalness:.5,roughness:.25,emissive:16751120,emissiveIntensity:.5}),Ct=[2,4,6,8].map(A=>{const D=new re(Bt,N);return D.position.copy(St[A]).add(Te(0,1.9,0)),mt.add(D),D}),ht=b({skin:2,hair:2,hairColor:0,topStyle:1,topColor:0,bottomColor:9,hat:0,shoeColor:8},mt,0,0,0,0,.82),dt=new ye;dt.position.copy(Oc),h.add(dt);const gt=Dn(dt,6.2,7,31,9416294,9270928),Xt=new xs(3.35,4.95,72);hn(gt,ke(Xt),"asphalt",5919848,.03),hn(gt,ke(new on(3.35,48)),"pave",13287380,.05);const kt=A=>Zn(128,256,D=>{const ot=en(A);D.fillStyle="#000",D.fillRect(0,0,128,256);for(let Et=0;Et<10;Et++)for(let Nt=0;Nt<5;Nt++)ot()<.28||(D.fillStyle=["#ffd58a","#ffe8bd","#ffb877","#c9d8ff"][Math.floor(ot(0,3.99))],D.fillRect(8+Nt*24,10+Et*25,15,15))}),R=[kt(5),kt(9),kt(14)],w=new be;[[0,0,1.7,6.2,8022200],[-1.55,.7,1.35,4.1,13203594],[1.6,.5,1.4,4.7,6129336],[-.5,1.85,1.3,2.4,14262384],[1.1,1.95,1.1,3,9400240],[-1.3,-1.4,1.4,5,7307200],[1.35,-1.4,1.4,3.6,13208218]].forEach(([A,D,ot,Et,Nt],Yt)=>{const Zt=new re(Q(ot,Et,ot,.07,3),new Ue({color:Nt,roughness:.6}));Zt.position.set(A,Et/2,D),Zt.castShadow=Zt.receiveShadow=!0,dt.add(Zt);for(let jt=0;jt<4;jt++){const Lt=new re(new Re(ot*.86,Et*.88),new Ue({map:R[Yt%3],color:2892880,emissive:16777215,emissiveMap:R[(Yt+jt)%3],emissiveIntensity:.62,roughness:.2,metalness:.4,transparent:!0,alphaMap:null}));Lt.material.blending=2;const ne=jt*Math.PI/2;Lt.position.set(A+Math.sin(ne)*(ot/2+.012),Et/2,D+Math.cos(ne)*(ot/2+.012)),Lt.rotation.y=ne,dt.add(Lt)}w.put(Q(ot+.14,.16,ot+.14,.05),15787766,A,Et+.04,D,{},"soft").put(Q(ot*.4,.34,ot*.4,.05),11115712,A+.15,Et+.26,D,{},"soft")}),w.put(Wt(.03,.05,1.7,8),15787766,0,7.2,0,{},"metal").put(ae(.12,12,8),16736122,0,8.1,0,{glow:!0,ao:0});for(let A=0;A<28;A++){const D=A/28*6.283;w.put(Q(.46,.02,.07,.01),16773848,Math.sin(D)*4.15,.055,Math.cos(D)*4.15,{r:[0,D,0],ao:0})}const Z=[...Array(7)].map((A,D)=>D/7*6.283+.3);Z.forEach(A=>ws(w,Math.sin(A)*5.3,0,Math.cos(A)*5.3,1.5)),w.build(dt),Z.forEach(A=>{const D=jn(16764810,1.9,.5);D.position.set(Math.sin(A)*5.3,1.75,Math.cos(A)*5.3),dt.add(D)}),Cn(gt,O(9,5.45,5.9,["bush","blossom","oak"],()=>!0,.32,.5));const _t=[2,1,4].map((A,D)=>{const ot=uo(A,!0,D===1);ot.scale.setScalar(.46),dt.add(ot);for(const Et of[-.6,.6]){const Nt=jn(16773320,1.1,.75);Nt.position.set(Et,.66,2.1),ot.add(Nt)}return ot}),Tt=b({skin:1,hair:3,hairColor:2,topStyle:0,topColor:5,bottomColor:9},_t[0],.38,.32,-.3,0,.86),G=new ye;G.position.copy(lg),h.add(G);const j=Dn(G,5,7,44,9680741,9270928);Cn(j,O(11,3.3,4.5,["blossom","pine","oak","bush"],(A,D)=>D<2,.6,.95)),ir(j,1500,A=>{const D=A(0,6.283),ot=Math.sqrt(A())*4.7;return[Math.sin(D)*ot,0,Math.cos(D)*ot]});const tt=[],et=(A,D,ot,Et,Nt,Yt=0,Zt=0,jt=0)=>{const Lt=new re(A,new Ue({color:D,roughness:.62,emissive:Yt?D:0,emissiveIntensity:Yt}));Lt.position.set(ot,Et,Nt),Lt.rotation.set(jt,Zt,0),Lt.castShadow=Lt.receiveShadow=!0,G.add(Lt),tt.push({m:Lt,y:Et,at:0})};et(Q(4.2,.24,3.4,.06),12166607,0,.1,0);const M=[16774114,16180434];for(let A=0;A<5;A++){const D=.44+A*.42,ot=M[A%2];for(const Et of[-1,1])A<3?et(Q(1.3,.42,.28,.04),ot,Et*1.25,D,1.45):et(Q(1.9,.42,.28,.04),ot,Et*.95,D,1.45),et(Q(1.9,.42,.28,.04),ot,Et*.95,D,-1.45),et(Q(2.62,.42,.28,.04),ot,Et*1.76,D,0,0,Math.PI/2)}et(Q(1.1,1.24,.16,.05),9063935,0,.86,1.5),et(ae(.07,10,8),16765775,.36,.86,1.62,.4);for(const A of[-1,1])et(Q(.7,.62,.1,.04),16766346,A*1.25,1.12,1.58,.85),et(Q(.86,.1,.24,.03),16777215,A*1.25,.76,1.64);for(let A=0;A<5;A++)for(const D of[-1,1])for(const ot of[1,-1])et(Q(2.4,.15,.74,.05,3),[14702202,16091804][(A+(D>0?1:0))%2],D*1.19,2.62+A*.36,ot*(1.78-A*.4),0,0,ot*.73);for(let A=0;A<4;A++)for(const D of[-1,1])et(Q(2.75-A*.72,.36,.24,.04),M[A%2],D*1.76,2.62+A*.34,0,0,Math.PI/2);et(Q(4.86,.2,.42,.07),16765120,0,4.3,0),et(Q(.52,1.3,.52,.05),13203594,1.25,3.9,-.7),et(Q(.66,.16,.66,.04),15787766,1.25,4.6,-.7),tt.forEach((A,D)=>A.at=4.7+D/tt.length*1.75);const C=b({skin:3,hair:4,hairColor:0,topStyle:1,topColor:4,bottomColor:9},G,2.7,0,2.5,-.35),L=[...Array(5)].map((A,D)=>{const ot=new re(Q(.5,.5,.5,.07,3),new Ue({color:lt[D*2],roughness:.4,emissive:lt[D*2],emissiveIntensity:.25}));return ot.castShadow=!0,G.add(ot),ot}),nt=[];for(let A=0;A<7;A++){const D=Dn(h,_(2.5,5.5),7,A+60,8824928,9270928),ot=A%2?1:-1;D.position.set(ot*_(20,58),_(-4,13),_(-80,-38)),Cn(D,[...Array(6)].map((Et,Nt)=>({k:["pine","blossom","oak"][Nt%3],x:_(-1.7,1.7),y:0,z:_(-1.7,1.7),s:_(.8,1.2)})),!1),nt.push({g:D,y:D.position.y})}const rt=new ye,xt=new be;for(let A=0;A<12;A++)xt.put(new Oi(1.9,5,18,A/12*6.283,6.283/12),A%2?16773346:10116351,0,3.6,0,{s:[1,1.14,1],ao:.25},"soft");xt.put(Wt(.9,.36,.9,20,!0),16747114,0,1.5,0,{},"soft").put(Q(.8,.62,.8,.1,3),11105866,0,0,0).put(Xe(.42,.06,8,20),8016432,0,.32,0,{r:[Math.PI/2,0,0]});for(const[A,D]of[[-1,-1],[1,-1],[-1,1],[1,1]])xt.put(Wt(.02,.02,1,5),6969978,A*.35,.75,D*.35,{ao:0});xt.build(rt),rt.position.set(-15,9.4,-20),h.add(rt),nt.push({g:rt,y:9.4});const ct=420,K=new Float32Array(ct*3),J=[...Array(ct)].map(()=>[_(0,6.283),_(0,1),_(4,15),_(.05,.14)]),at=new Pe;at.setAttribute("position",new Ie(K,3));const Rt=Zn(64,64,A=>{const D=A.createRadialGradient(32,32,0,32,32,32);D.addColorStop(0,"#fff"),D.addColorStop(.35,"rgba(255,225,255,.7)"),D.addColorStop(1,"rgba(255,200,255,0)"),A.fillStyle=D,A.fillRect(0,0,64,64)}),Ft=new Ja(at,new Ro({map:Rt,color:16767487,size:.24,transparent:!0,depthWrite:!1,blending:2,fog:!1}));Ft.frustumCulled=!1,h.add(Ft);const bt=new re(new Re(16,.22),new Sn({map:Zn(256,16,A=>{const D=A.createLinearGradient(0,0,256,0);D.addColorStop(0,"rgba(255,255,255,0)"),D.addColorStop(1,"#fff"),A.fillStyle=D,A.fillRect(0,5,256,6)}),transparent:!0,blending:2,depthWrite:!1,fog:!1}));h.add(bt);const V=new Ca(os.map(A=>A[1]),!1,"centripetal"),zt=new Ca(os.map(A=>A[2]),!1,"centripetal"),Ht=os.length-1,se=Te(0,0,0),Jt=new un(46,1,.1,1800),ge=A=>{let D=0;for(;D<Ht-1&&A>=os[D+1][0];)D++;const ot=os[D][0],Et=os[D+1][0];return Math.min(1,(D+Math.min(1,Math.max(0,(A-ot)/(Et-ot))))/Ht)};let ie=0,fe=performance.now(),Qt=0,he=0,U=0,H=-1,X=!1,W=0,yt=0,wt=0,It=0,Pt=!1;const te=[],oe=A=>{if(A!==H){if(H=A,i.classList.remove("on"),A===3){r.classList.add("on");return}setTimeout(()=>{i.children[0].textContent=va[A][1],i.children[1].textContent=va[A][2],i.classList.add("on")},A?330:60)}},ve=A=>{Qt+=A,_r(Qt),p.u.uT.value=Qt,m.uT.value=Qt,it.uniforms.uT.value=Qt*.8;let D=0;for(let Lt=0;Lt<4;Lt++)Qt>=va[Lt][0]&&(D=Lt);Pt&&(D=3),oe(D);const ot=innerWidth/innerHeight,Et=Pt?rs+1:Qt;if(Et<=rs){const Lt=ge(Et);V.getPoint(Lt,Jt.position),zt.getPoint(Lt,se)}else{const Lt=Math.sin((Qt-rs)*.22);Jt.position.set(Lt*2.6,5.2+Math.sin(Qt*.3)*.15,20),se.set(0,5.7,-3)}Jt.aspect=ot;const Nt=ot<1?Math.min(74,46+(1-ot)*52):46;if(Jt.fov=Nt,W>0){W=Math.min(1,W+A/.85);const Lt=W*W*W;Jt.position.lerp(Te(0,5.3,-1.6),Lt),se.lerp(Te(0,5.3,-6),Lt),c.style.opacity=String(Math.min(1,Math.max(0,(W-.45)/.5))),W===1&&(W=0,te.splice(0).forEach(ne=>ne()))}Jt.updateProjectionMatrix(),Jt.lookAt(se);const Yt=D===3||Qt>7||W>0;if(Yt&&Mt.forEach((Lt,ne)=>Lt.update(A,ft[ne])),T.position.y=Math.sin(Qt*.7)*.1,k.rotation.z=Math.sin(Qt*.5)*.12,Y.position.y=-.15+Math.sin(Qt*1.4)*.12,Y.rotation.y=Math.sin(Qt*.9)*.16,vt.material.opacity=.5+Math.sin(Qt*2)*.08+W*.4,Qt<4.5||Yt){const Lt=Qt*1.55%9,ne=Math.floor(Lt),de=Lt-ne,xe=Math.min(1,de/.72),He=St[ne],Ee=St[ne+1],le=ht.root;le.position.lerpVectors(He,Ee,xe),le.position.y+=Math.sin(xe*Math.PI)*.95,le.rotation.y=Math.atan2(Ee.x-He.x,Ee.z-He.z),ht.update(A,xe>=1?"land":xe<.55?"jump":"fall",4),Kt.rotation.y=Qt*1.7,Ct.forEach((Me,Nn)=>{Me.rotation.y=Qt*2+Nn});const gi=Ot.attributes.position;for(let Me=0;Me<gi.count;Me++)gi.setZ(Me,Math.sin(qt[Me*3]*4-Qt*6)*.14*qt[Me*3]);gi.needsUpdate=!0}_t.forEach((Lt,ne)=>{const de=Qt*.72+ne*2.1+5.2,xe=4.5;Lt.position.set(Math.sin(de)*xe,.06,Math.cos(de)*xe),Lt.rotation.y=de+Math.PI/2,za(Lt,3.4,A,-.35)}),Tt.update(A,"drive");const Zt=Pt?99:Qt;for(const Lt of tt){const ne=Math.min(1,Math.max(0,(Zt-Lt.at)/.42)),de=ne<1?1-Math.pow(1-ne,3)*Math.cos(ne*7):1;Lt.m.visible=ne>0,Lt.m.position.y=Lt.y+(1-de)*2.6,Lt.m.scale.setScalar(Math.max(.001,Math.min(1,ne*2.2)))}C.update(A,Zt>6.5?"cheer":"wave"),L.forEach((Lt,ne)=>{const de=Qt*.8+ne*1.257;Lt.position.set(Math.sin(de)*4,3.4+Math.sin(Qt*1.6+ne*2)*.5,Math.cos(de)*4),Lt.rotation.set(Qt+ne,Qt*.7,0)}),mt.position.y=zc.y+Math.sin(Qt*.8)*.15,dt.position.y=Oc.y+Math.sin(Qt*.6+1)*.12,nt.forEach((Lt,ne)=>{Lt.g.position.y=Lt.y+Math.sin(Qt*.5+ne)*.5}),rt.position.x=-15+Qt*.3;for(let Lt=0;Lt<ct;Lt++){const ne=J[Lt],de=(ne[1]+Qt*ne[3])%1,xe=(1-de)*(1-de)*ne[2]+.3,He=ne[0]+de*5+Qt*.1;K[Lt*3]=Math.cos(He)*xe,K[Lt*3+1]=5.4+Math.sin(He)*xe*.72,K[Lt*3+2]=-2.7+(1-de)*(1-de)*9*Math.sin(ne[0]*3)}at.attributes.position.needsUpdate=!0;{const Lt=(Qt*.28+.35)%1,ne=Math.min(1,Lt/.3);bt.position.set(-70+ne*150,78-ne*34,-200),bt.rotation.z=-.22,bt.material.opacity=Lt<.3?Math.sin(Lt/.3*Math.PI):0}const jt=Math.min(he,Pt?100:Qt/rs*100);It+=(jt-It)*Math.min(1,A*5),U=he>=100&&(Pt||Qt>=rs)?100:It,o.style.width=a.style.left=U.toFixed(1)+"%",t.render(h,Jt)},ut=()=>{ie=requestAnimationFrame(ut);const A=performance.now(),D=(A-fe)/1e3;fe=A,ve(Math.min(.12,D)),D<.5&&Qt>.6&&(yt+=D,++wt===45&&(45/yt<32&&t.getPixelRatio()>.7&&t.setPixelRatio(Math.max(.7,t.getPixelRatio()*.78)),yt=wt=0))};t.compile(h,Jt),window.__ld={frame:ve,pause:()=>cancelAnimationFrame(ie),get t(){return Qt},set t(A){Qt=A}},fe=performance.now(),ut();const S=/[?&]fast=1/.test(location.search)&&!/[?&]film=1/.test(location.search),q=()=>{X&&Qt>.4&&(Pt=!0)};return l.onclick=q,addEventListener("keydown",q),{step(A,D,ot){n("[data-l]").textContent=A,he=D,ot&&(n("[data-s]").textContent=ot),D>=100&&(X=!0,l.classList.add("on"))},stop:()=>{cancelAnimationFrame(ie),removeEventListener("keydown",q),x.forEach(A=>A.dispose()),h.traverse(A=>{const D=A;(D.isMesh||A.isPoints)&&D.geometry?.dispose()}),R.forEach(A=>A.dispose()),Rt.dispose(),g.shadow.map?.dispose(),h.environment?.dispose()},done:()=>new Promise(A=>{const D=performance.now(),ot=()=>{if(performance.now()-D>15e3&&(Pt=!0),!(S||Pt||Qt>=rs+.9)){setTimeout(ot,60);return}l.classList.remove("on"),setTimeout(()=>{te.push(()=>{Pt=!0,e.style.pointerEvents="none",[".mv-v",".mv-b",".mv-logo"].forEach(Nt=>n(Nt).style.display="none"),A(),c.style.transition="opacity .7s",requestAnimationFrame(()=>{c.style.opacity="0"}),setTimeout(()=>e.remove(),760)}),W=.001,setTimeout(()=>te.splice(0).forEach(Nt=>Nt()),4e3)},Pt&&!S?900:0)};ot()})}}function hg(s){return new Promise(t=>{const e=document.createElement("div");e.className="layer",e.style.cssText="z-index:60;display:flex;align-items:center;justify-content:center;background:radial-gradient(ellipse at 50% 30%,rgba(20,30,80,.25),rgba(5,8,28,.7))",e.innerHTML=`<style>.af{width:min(92vw,400px);padding:26px 26px 22px}.af input{width:100%;padding:12px 14px;margin:6px 0 10px;border-radius:12px;border:1px solid var(--line);background:rgba(5,10,40,.8);color:#fff;font:inherit;font-size:15px;user-select:text}
    .af label{font-size:13px;opacity:.85;font-weight:600}.tabs{display:flex;gap:6px;margin:14px 0 8px}.tabs button{flex:1;padding:9px;border-radius:10px;background:rgba(255,255,255,.07);font-weight:800;font-size:13px}.tabs button.on{background:linear-gradient(135deg,var(--blue),var(--violet))}
    .err{color:#ff8a9d;font-size:13px;min-height:18px;font-weight:700}.note{font-size:12.5px;opacity:.75;line-height:1.5;margin-top:12px}</style>
    <div class="glass af" style="background:rgba(12,19,56,.92)"><div style="font-size:30px;font-weight:900;letter-spacing:.22em;background:linear-gradient(90deg,#5fe8ff,#8a5cff);-webkit-background-clip:text;color:transparent">MIVOXERA</div>
    <div style="font-size:11px;letter-spacing:.3em;opacity:.7;margin-top:2px">IMAGINE. CREATE. PLAY. EXPLORE.</div>
    <div class="tabs"><button data-t="login" class="on">Login</button><button data-t="reg">Register</button><button data-t="rec">Recover</button></div>
    <div id="form"></div><div class="err" id="err"></div>
    <button class="btn ghost" id="guest" style="width:100%;margin-top:6px">Play as guest</button>
    <div class="note">Accounts are stored on this device only (passwords are hashed with PBKDF2, never saved as text). They do not follow you to another device yet.</div></div>`,s.appendChild(e);const n=e.querySelector("#form"),i=e.querySelector("#err");let r="login";const o=()=>{const h=(u,d,p="text")=>`<label>${d}</label><input id="${u}" type="${p}" autocomplete="off" maxlength="40">`;n.innerHTML=(r==="reg"?h("u","Username")+h("n","Display name (other players see this)")+h("p","Password","password"):r==="rec"?h("u","Username")+h("c","Recovery code")+h("p","New password","password"):h("u","Username")+h("p","Password","password"))+`<button class="btn" id="go" style="width:100%">${r==="reg"?"Create account":r==="rec"?"Reset password":"Enter MIVOXERA"}</button>`,i.textContent="",n.querySelector("#go").onclick=c,n.querySelectorAll("input").forEach(u=>u.addEventListener("keydown",d=>{d.key==="Enter"&&c()}))},a=h=>n.querySelector("#"+h)?.value??"",l=()=>{e.remove(),t()},c=async()=>{Se.click(),i.textContent="";const h=n.querySelector("#go");h.disabled=!0;try{if(r==="login"){const u=await Th(a("u"),a("p"));u.ok?l():i.textContent=u.err}else if(r==="reg"){const u=await Eh(a("u"),a("n"),a("p"));u.ok?(n.innerHTML=`<div style="margin:14px 0;font-size:14px">Account created. Save this recovery code. It is the only way to reset your password on this device and is shown once:</div><div style="font-size:24px;font-weight:900;letter-spacing:.12em;text-align:center;padding:14px;border-radius:12px;background:rgba(95,232,255,.12);border:1px dashed var(--cyan);user-select:text">${u.recovery}</div><button class="btn" id="ok" style="width:100%;margin-top:14px">I saved it</button>`,n.querySelector("#ok").onclick=l):i.textContent=u.err}else{const u=await Ah(a("u"),a("c"),a("p"));u.ok?(r="login",o(),i.style.color="#7dffb5",i.textContent="Password changed. Log in now."):i.textContent=u.err}}catch(u){i.textContent=u.message}h.disabled=!1};e.querySelectorAll(".tabs button").forEach(h=>h.onclick=()=>{r=h.dataset.t,e.querySelectorAll(".tabs button").forEach(u=>u.classList.toggle("on",u===h)),i.style.color="",o()}),e.querySelector("#guest").onclick=()=>{Ch(),l()},o()})}const fs=(s,t,e,n,i,r,o)=>({min:new z(s-n/2,t,e-r/2),max:new z(s+n/2,t+i,e+r/2),delta:new z,id:o});class Io{constructor(t){this.avatar=t,this.pos=new z,this.vel=new z,this.knock=new z,this.grounded=!1,this.face=0,this.standing=null,this.coyote=0,this.buffer=0,this.hs=0,this.locked=!1,this.emote=null,this.state="idle",this.teleported=!1,this.quiet=!1,this.R=.3,this.H=1.75,this.speed=7,this.jumpV=9.6,this.grav=27}teleport(t){this.pos.copy(t),this.vel.set(0,0,0),this.knock.set(0,0,0),this.standing=null,this.grounded=!1,this.teleported=!0}step(t,e,n,i,r,o,a){t=Math.min(t,.1),this.locked&&(e=n=0,r=!1),r&&(this.buffer=.14),this.standing&&this.pos.add(this.standing.delta);const l=Math.max(1,Math.ceil(t*60-.01)),c=t/l;for(let d=0;d<l;d++)this.sub(c,e,n,i,o,a);const h=this.hs,u=h>.8&&(e!==0||n!==0);(u||!this.grounded)&&(this.emote=null),this.state=!this.grounded&&this.coyote<=0?this.vel.y>.5?"jump":"fall":u?h>4.6?"run":"walk":this.emote??"idle",this.avatar&&(this.avatar.root.position.copy(this.pos),this.avatar.root.rotation.y=this.face,this.avatar.update(t,this.state,h))}sub(t,e,n,i,r,o){const a=-Math.sin(i),l=-Math.cos(i),c=Math.cos(i),h=-Math.sin(i),u=(c*e-a*n)*this.speed,d=(h*e-l*n)*this.speed,p=this.grounded?14:6.5;if(this.vel.x+=(u-this.vel.x)*Math.min(1,p*t),this.vel.z+=(d-this.vel.z)*Math.min(1,p*t),(this.hs=Math.hypot(this.vel.x,this.vel.z))>.6&&(e||n)){let _=Math.atan2(u,d)-this.face;_=Math.atan2(Math.sin(_),Math.cos(_)),this.face+=_*Math.min(1,14*t)}this.buffer-=t,this.coyote-=t,this.grounded&&(this.coyote=.12),this.buffer>0&&this.coyote>0&&(this.vel.y=this.jumpV,this.grounded=!1,this.standing=null,this.buffer=0,this.coyote=0,this.avatar&&!this.quiet&&Se.jump()),this.vel.y=Math.max(-42,this.vel.y-this.grav*t),this.knock.multiplyScalar(Math.max(0,1-3.2*t));const v=this.grounded,m=this.vel.y;this.grounded=!1,this.standing=null,this.pos.x+=(this.vel.x+this.knock.x)*t,this.hit(r,0),this.pos.z+=(this.vel.z+this.knock.z)*t,this.hit(r,2);const f=this.pos.y;if(this.pos.y+=this.vel.y*t,this.hit(r,1),o){const _=o(this.pos.x,this.pos.z);_!==null&&this.vel.y<=0&&f>=_-.35&&this.pos.y<=_+(v?.12:0)&&(this.pos.y=_,this.vel.y=0,this.grounded=!0)}this.grounded&&!v&&m<-4&&this.avatar&&!this.quiet&&Se.land()}bounce(t){this.vel.y=t,this.grounded=!1,this.standing=null,this.coyote=0}hit(t,e){const n=this.pos,i=this.R,r=this.H;for(const o of t)if(!(o.off||n.x+i<=o.min.x||n.x-i>=o.max.x||n.z+i<=o.min.z||n.z-i>=o.max.z||n.y+r<=o.min.y||n.y>=o.max.y))if(e===1)this.vel.y<=0?(n.y=o.max.y,this.vel.y=0,this.grounded=!0,this.standing=o):(n.y=o.min.y-r,this.vel.y=0);else if(o.max.y-n.y<=.34&&this.vel.y<=0)n.y=o.max.y,this.grounded=!0,this.standing=o;else{const a=e===0?(o.min.x+o.max.x)/2:(o.min.z+o.max.z)/2,l=e===0?"x":"z";n[l]=n[l]<a?o.min[l]-i:o.max[l]+i,this.vel[l]=0}}}class No{constructor(t=58){this.yaw=0,this.pitch=.28,this.dist=6.5,this.cur=new z,this.look=new z,this.d=6.5,this.first=!0,this.idle=0,this.near=!1,this.cam=new un(t,innerWidth/innerHeight,.15,1800)}snap(){this.first=!0}resize(){const t=innerWidth/innerHeight;Math.abs(t-this.cam.aspect)>1e-4&&(this.cam.aspect=t,this.cam.updateProjectionMatrix())}update(t,e,n,i,r,o=[],a=3,l=13){const c=e.takeLook(),h=We.sens;this.yaw+=c.yaw*h,this.pitch=Math.max(-.35,Math.min(1.35,this.pitch-c.pitch*h)),this.dist=Math.max(a,Math.min(l,this.dist+c.zoom)),this.idle=c.yaw||c.pitch?0:this.idle+t;const u=this.first?1:1-Math.exp(-t*16);this.look.x+=(n-this.look.x)*u,this.look.z+=(r-this.look.z)*u,this.look.y+=(i-this.look.y)*(this.first?1:1-Math.exp(-t*9));const d=Math.cos(this.pitch),p=Math.sin(this.yaw)*d,g=Math.sin(this.pitch),v=Math.cos(this.yaw)*d;let m=this.dist;if(o.length)for(let f=.8;f<this.dist;f+=.3){const _=this.look.x+p*f,x=this.look.y+g*f,b=this.look.z+v*f;let O=!1;for(const T of o)if(!T.off&&_>T.min.x-.2&&_<T.max.x+.2&&x>T.min.y-.1&&x<T.max.y+.2&&b>T.min.z-.2&&b<T.max.z+.2){O=!0;break}if(O){m=Math.max(.9,f-.35);break}}this.d=this.first||m<this.d?m:this.d+(m-this.d)*(1-Math.exp(-t*4)),this.cur.set(this.look.x+p*this.d,this.look.y+g*this.d,this.look.z+v*this.d),this.cam.position.copy(this.cur),this.cam.lookAt(this.look),this.first=!1,this.resize(),this.near=this.d<1.5}}const sr=[{id:"petopia",name:"Petopia",cat:"Pet Games",desc:"Original companions to collect and habitats to explore.",live:!1,c:["#5f8f5a","#a9c98a","#e8c27a"]},{id:"star",name:"Starquest",cat:"Adventure",desc:"Fantasy islands, quests and co-op puzzles.",live:!1,c:["#4a4f86","#8f8fc8","#e8c27a"]},{id:"city",name:"Nova City Life",cat:"Roleplay",desc:"A seaside city with day and night. Drive cars, deliver parcels and find every landmark.",live:!0,c:["#c46a4a","#f2b98c","#7fb0c0"]},{id:"obby",name:"Skybound Obby",cat:"Obby",desc:"Leap across sky islands, dodge spinning bars, ride lifts and race the clock or other players.",live:!0,c:["#2f6fae","#9fd8ee","#e8c27a"]},{id:"build",name:"Buildverse",cat:"Creative",desc:"Place, rotate and paint blocks, then walk around inside what you made.",live:!0,c:["#4f7a52","#b9dba0","#e8c27a"]},{id:"vel",name:"Velocity Island",cat:"Racing",desc:"Original vehicles, time trials and racing tracks.",live:!1,c:["#8a4438","#d9a07a","#e8c27a"]}];function ug(s){if(s.live)return`./thumbs/${s.id}.jpg`;const t=document.createElement("canvas");t.width=320,t.height=180;const e=t.getContext("2d"),n=e.createLinearGradient(0,0,0,180);n.addColorStop(0,s.c[0]),n.addColorStop(1,"#0b1240"),e.fillStyle=n,e.fillRect(0,0,320,180);let i=s.id.length*97+13;const r=()=>(i=i*16807%2147483647,i/2147483647);for(let o=0;o<26;o++)e.fillStyle="rgba(255,255,255,"+(.1+r()*.5)+")",e.beginPath(),e.arc(r()*320,r()*100,r()*1.8+.3,0,7),e.fill();for(let o=0;o<7;o++){const a=20+r()*260,l=70+r()*80,c=40+r()*70;e.fillStyle=s.c[1+o%2],e.beginPath(),e.roundRect(a,l,c,14,7),e.fill(),e.fillStyle="rgba(0,0,0,.28)",e.beginPath(),e.roundRect(a+4,l+11,c-8,9,5),e.fill()}return e.fillStyle="rgba(255,255,255,.95)",e.font='900 24px "Trebuchet MS",sans-serif',e.textAlign="left",e.shadowColor="rgba(0,0,0,.5)",e.shadowBlur=8,e.fillText(s.name.toUpperCase(),14,36,292),t.toDataURL("image/jpeg",.85)}const fg={discover:'<circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/>',avatar:'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7"/>',inventory:'<rect x="4" y="8" width="16" height="12" rx="3"/><path d="M8 8V6a4 4 0 018 0v2"/>',market:'<path d="M4 9l2-5h12l2 5"/><path d="M5 9v11h14V9"/><path d="M9 20v-6h6v6"/>',friends:'<circle cx="9" cy="8" r="3.5"/><circle cx="17" cy="9" r="2.6"/><path d="M2.5 20c0-3.6 2.8-6 6.5-6s6.5 2.4 6.5 6M16 14c3 0 5.5 1.8 5.5 5"/>',msg:'<path d="M4 5h16v11H9l-5 4z"/>',missions:'<path d="M6 3v18"/><path d="M6 4h12l-3 4 3 4H6"/>',settings:'<circle cx="12" cy="12" r="3.2"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/>',star:'<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',coin:'<circle cx="12" cy="12" r="8.5"/><path d="M12 7v10M9.5 9.5h4a1.6 1.6 0 010 3.2h-3a1.6 1.6 0 000 3.2h4"/>',bell:'<path d="M6 17V11a6 6 0 0112 0v6l1.5 2h-15z"/><path d="M10 21h4"/>',smile:'<circle cx="12" cy="12" r="9"/><path d="M8 14c1 2 2.4 3 4 3s3-1 4-3"/><path d="M9 9.5v.5M15 9.5v.5"/>',eye:'<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="2.8"/>',undo:'<path d="M8 5L4 9l4 4"/><path d="M4 9h10a6 6 0 010 12h-3"/>',redo:'<path d="M16 5l4 4-4 4"/><path d="M20 9H10a6 6 0 000 12h3"/>',erase:'<path d="M14 5l6 6-9 9H6l-3-3z"/><path d="M9 10l6 6"/>',paint:'<path d="M12 3s7 7.2 7 12a7 7 0 01-14 0c0-4.8 7-12 7-12z"/>',rotate:'<path d="M20 12a8 8 0 11-2.5-5.8"/><path d="M20 3v5h-5"/>',save:'<path d="M5 4h11l3 3v13H5z"/><path d="M8 4v5h7V4M8 20v-6h8v6"/>',cube:'<path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z"/><path d="M4 7.5l8 4.5 8-4.5M12 12v9"/>',walk:'<circle cx="13" cy="4.5" r="2"/><path d="M9 21l3-6-2-3 1-4 4 3 3 1M10 12l-3 1-1 3M12 15l3 6"/>',box:'<path d="M4 8l8-4 8 4v9l-8 4-8-4z"/><path d="M4 8l8 4 8-4M12 12v9M8 6l8 4"/>',car:'<path d="M4 16v-4l2-5h12l2 5v4z"/><path d="M4 12h16"/><circle cx="7.5" cy="16.5" r="1.8"/><circle cx="16.5" cy="16.5" r="1.8"/>',trophy:'<path d="M7 4h10v5a5 5 0 01-10 0z"/><path d="M7 6H4c0 3 1 5 3.5 5M17 6h3c0 3-1 5-3.5 5M12 14v4M8 20h8"/>',lock:'<rect x="5" y="11" width="14" height="9" rx="2.5"/><path d="M8 11V8a4 4 0 018 0v3"/>',close:'<path d="M6 6l12 12M18 6L6 18"/>',home:'<path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/>',play:'<path d="M8 5l11 7-11 7z"/>',heart:'<path d="M12 20s-8-5-8-11a4.5 4.5 0 018-2.5A4.5 4.5 0 0120 9c0 6-8 11-8 11z"/>',flag:'<path d="M6 3v18M6 4h11l-3 4 3 4H6"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',menu:'<path d="M4 7h16M4 12h16M4 17h16"/>',check:'<path d="M5 12l5 5 9-10"/>'};function Ce(s,t=20,e="currentColor",n=!1){return`<svg width="${t}" height="${t}" viewBox="0 0 24 24" fill="${n?e:"none"}" stroke="${e}" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:middle">${fg[s]||""}</svg>`}const io=s=>s.replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]);function dg(s,t){const e=me,n=document.createElement("div");n.className="layer",n.style.pointerEvents="none",n.innerHTML=`<style>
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
  <div class="rg"><div class="glass pill" style="color:#ffd98a">${Ce("coin",18,"#ffd98a")}<span id="hc"></span></div><button class="glass pill" id="onl"><span class="dot" id="hd"></span><span id="ho"></span></button></div></div>
  <div class="glass nv" id="nv"></div><div class="glass bn" id="bn"></div><div class="em"><div class="glass eml" id="eml"><button data-e="wave">Wave</button><button data-e="dance">Dance</button><button data-e="cheer">Cheer</button><button data-e="sit">Sit</button></div><button class="glass" id="eb" aria-label="Emotes">${Ce("smile",26)}</button></div><div id="pp"></div>`,s.ui.appendChild(n);const i=F=>n.querySelector("#"+F),r=[["discover","Discover","discover"],["avatar","Avatar","avatar"],["inventory","Inventory","inventory"],["market","Marketplace","market"],["friends","Players","friends"],["missions","Missions","missions"],["profile","Profile","trophy"],["settings","Settings","settings"]];i("nv").innerHTML=r.map(([F,y,E])=>`<button data-k="${F}" aria-label="${y}">${Ce(E,21)}<span>${y}</span></button>`).join(""),i("bn").innerHTML=[["Home",""],["Worlds","discover"],["Create","create"],["Community","friends"]].map(([F,y])=>`<button data-k="${y}" class="${y?"":"on"}">${F}</button>`).join(""),i("eb").onclick=()=>i("eml").classList.toggle("on"),n.querySelectorAll("[data-e]").forEach(F=>F.onclick=()=>{t.emote(F.dataset.e),i("eml").classList.remove("on")});const o=i("pp");let a="";const l=()=>{o.innerHTML="",a="",s.input.enabled=!0},c=(F,y)=>{s.input.enabled=!1;const E=o.querySelector(".pb")?.scrollTop||0,$=a===F;a=F,o.innerHTML=`<div class="pnl"><div class="glass pb"><h2><span>${F}</span><button class="btn ghost sm" id="xc" aria-label="Close">${Ce("close",16)}</button></h2><div id="pbd"></div></div></div>`;const k=o.querySelector("#pbd");return typeof y=="string"?k.innerHTML=y:k.appendChild(y),$&&(o.querySelector(".pb").scrollTop=E),o.querySelector("#xc").onclick=l,o.querySelector(".pnl").onclick=it=>{it.target===it.currentTarget&&l()},k},h=F=>Object.entries(s.net.counts).filter(([y])=>y===F.id||y.startsWith(F.id+"-")).reduce((y,[,E])=>y+E,0),u=F=>{if(!F.live)return;if(e.recent=[F.id,...e.recent.filter(E=>E!==F.id)].slice(0,6),Qe(),F.id!=="obby"){l(),s.go(F.id);return}const y=document.createElement("div");y.className="df",[["easy","Easy","3 stages, slow bars"],["medium","Medium","4 stages, longer gaps"],["hard","Hard","5 stages, thin beams"]].forEach(([E,$,k])=>{const it=document.createElement("button"),I=e.obby.best[E];it.innerHTML=`${$}<span>${k}</span><span>${I?"Best "+Math.floor(I/60)+":"+(I%60).toFixed(1).padStart(4,"0"):"Not finished yet"}</span>`,it.onclick=()=>{l(),s.go("obby",E)},y.appendChild(it)}),c("Skybound Obby",y)};function d(){const F=document.createElement("div");F.innerHTML=`<div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:13px"><input class="inp" id="sq" placeholder="Search worlds" style="flex:1;min-width:150px"><select class="inp" id="sc"><option>All</option><option>Favorites</option><option>Recently played</option>${[...new Set(sr.map(E=>E.cat))].map(E=>`<option>${E}</option>`).join("")}</select></div><div class="wg" id="wg"></div><div class="nt">Player counts are live numbers from the game server. ${s.net.status==="online"?"":"You are not connected right now, so no counts are shown."}</div>`;const y=()=>{const E=F.querySelector("#sq").value.toLowerCase(),$=F.querySelector("#sc").value,k=F.querySelector("#wg");k.innerHTML="";const it=sr.filter(I=>($==="All"||I.cat===$||$==="Favorites"&&e.favorites.includes(I.id)||$==="Recently played"&&e.recent.includes(I.id))&&I.name.toLowerCase().includes(E)).sort((I,B)=>+B.live-+I.live);it.length||(k.innerHTML='<div style="opacity:.8;padding:10px">No worlds match.</div>'),it.forEach(I=>{const B=e.favorites.includes(I.id),Y=document.createElement("div"),vt=h(I);Y.className="wc",Y.innerHTML=`<img src="${ug(I)}" alt=""><div class="wb"><h3>${I.name}</h3><div style="margin-bottom:7px"><span class="tag ${I.live?"live":"soon"}">${I.live?"Playable":"Not built yet"}</span><span class="tag">${I.cat}</span></div><p>${I.desc}</p><div class="wm">MIVOXERA Studio${I.live?I.id==="build"?" / solo":s.net.status==="online"?` / ${vt} playing now`:"":""}</div><div class="wr"></div></div>`;const pt=Y.querySelector(".wr"),Mt=document.createElement("button");Mt.className="btn sm",Mt.disabled=!I.live,Mt.innerHTML=I.live?Ce("play",15,"#fff",!0)+" Play":"Coming later",Mt.onclick=()=>u(I),pt.appendChild(Mt);const ft=document.createElement("button");ft.className="btn ghost sm",ft.style.marginLeft="auto",ft.setAttribute("aria-label","Favorite"),ft.innerHTML=Ce("heart",16,B?"#ff8fa3":"currentColor",B),ft.onclick=()=>{const mt=e.favorites.indexOf(I.id);mt>=0?e.favorites.splice(mt,1):e.favorites.push(I.id),Qe(),y()},pt.appendChild(ft),k.appendChild(Y)})};F.querySelector("#sq").oninput=y,F.querySelector("#sc").onchange=y,c("Discover worlds",F),y()}const p={hair:"Hair",face:"Face",hat:"Hat",back:"Back",topStyle:"Top",bottomStyle:"Bottom",anim:"Walk style"};function g(F){const y=document.createElement("div");let E=0;return Object.keys(cr).forEach($=>cr[$].forEach(k=>{const it=Do($,k.id);if(k.price===0||it!==F)return;E++;const I=document.createElement("div");I.className="rw";const B=e.avatar[$]===k.id;I.innerHTML=`<span><b>${k.name}</b> &nbsp;<span class="tag">${p[$]}</span><span class="tag soon">${k.price>=300?"Rare":k.price>=150?"Uncommon":"Common"}</span></span>`;const Y=document.createElement("button");if(Y.className="btn sm"+(F&&B?" ghost":""),F)Y.textContent=B?"Take off":"Wear",Y.onclick=()=>{e.avatar[$]=B?$==="hair"?1:0:k.id,e.missions.edits++,Qe(),s.net.sendAvatar(),window.dispatchEvent(new Event("mvx-avatar")),c("Inventory",g(!0))};else{Y.innerHTML=Ce("coin",15,"#ffd98a")+" "+k.price;let vt=!1;Y.onclick=()=>{if(e.credits<k.price){s.toast(`You need ${k.price-e.credits} more credits`);return}if(!vt){vt=!0,Y.textContent="Buy for "+k.price+"?",setTimeout(()=>{Y.isConnected&&vt&&(vt=!1,Y.innerHTML=Ce("coin",15,"#ffd98a")+" "+k.price)},3500);return}hl($,k.id)&&(Se.star(),s.toast(k.name+" is in your inventory"),O(),v())}}I.appendChild(Y),y.appendChild(I)})),E||(y.innerHTML=`<div style="opacity:.85;padding:8px">${F?"You have not bought any special items yet. Free items are always in the Avatar editor.":"You own everything in the shop."}</div>`),y}const v=()=>{const F=g(!1);F.insertAdjacentHTML("beforeend",'<div class="nt">Everything here costs credits you earn by playing. There are no real-money purchases or random boxes, and items never change how strong you are.</div>'),c("Marketplace",F)};function m(){const F=e.missions,y=document.createElement("div");[["stars","Collect 10 stars in Skybound Obby",F.stars,10],["done","Finish a Skybound Obby run",F.done,1],["jobs","Deliver 3 parcels in Nova City",F.jobs,3],["blocks","Place 25 pieces in Buildverse",F.blocks,25],["edits","Change your avatar",F.edits,1]].forEach(([E,$,k,it])=>{const I=document.createElement("div");I.className="rw";const B=k>=it,Y=F.claimed.includes(E);I.innerHTML=`<div style="flex:1"><b>${$}</b><div class="bar2"><i style="width:${Math.min(100,k/it*100)}%"></i></div><span style="font-size:12.5px;opacity:.75">${Math.min(k,it)} of ${it}</span></div>`;const vt=document.createElement("button");vt.className="btn sm"+(Y?" ghost":""),vt.disabled=!B||Y,vt.textContent=Y?"Claimed":B?"Claim 50":"50 credits",vt.onclick=()=>{F.claimed.push(E);const pt=bs(50,50);s.toast(pt?"Level up!":"+50 XP and +50 credits"),Se.star(),O(),m()},I.appendChild(vt),y.appendChild(I)}),y.insertAdjacentHTML("beforeend",'<div class="nt">Missions reset every day.</div>'),c("Daily missions",y)}function f(){const F=s.net,y=document.createElement("div"),E=F.status==="online"?`Connected. ${F.remotes.size?"These real players are on this island with you.":"You are the only one on this island right now."}`:F.status==="connecting"?"Connecting to the game server.":F.reason==="disabled"?"Online play is switched off.":F.reason==="idle"?"Paused because you were away. Move to reconnect.":"The game server cannot be reached, so you are playing solo.";y.innerHTML=`<div class="rw"><span>${E}</span></div>`,F.remotes.forEach(it=>{const I=document.createElement("div");I.className="rw",I.innerHTML=`<b>${io(it.name)}</b>`;const B=document.createElement("button");B.className="btn ghost sm",B.textContent=it.hidden?"Show":"Hide",B.onclick=()=>{F.hide(it.id),f()},I.appendChild(B),y.appendChild(I)});const $=document.createElement("div");$.className="rw",$.innerHTML="<b>Online play</b>";const k=document.createElement("button");k.className="btn sm"+(We.online?"":" ghost"),k.textContent=We.online?"On":"Off",k.onclick=()=>{F.toggle(!We.online),f()},$.appendChild(k),y.appendChild($),y.insertAdjacentHTML("beforeend",'<div class="nt">Other players see only your display name, avatar and moves. There is no chat, so nobody can message you. Friend lists and invites need a player database and are not built yet.</div>'),c("Players",y)}function _(){const F=e.obby,y=document.createElement("div");y.innerHTML=`<div class="rw"><span><b style="font-size:18px">${io(e.display)}</b><br><span style="font-size:13px;opacity:.75">Player ID ${e.id}${e.guest?", guest on this device":""}</span></span><span>Level ${Ms(e.xp)}<br><span style="font-size:13px;opacity:.75">${e.xp} XP</span></span></div><div class="rw"><span>Obby finishes</span><b>${F.done}</b></div><div class="rw"><span>Stars collected</span><b>${F.stars}</b></div><div class="rw"><span>Parcels delivered in Nova City</span><b>${e.city.jobs}</b></div><div class="rw"><span>City landmarks found</span><b>${e.city.found.length} of 8</b></div><h3 style="margin:14px 0 8px;font-size:16px">Badges</h3><div>${e.achievements.length?e.achievements.map(E=>`<span class="tag live" style="margin-bottom:6px">${io(E)}</span>`).join(""):'<span style="opacity:.75;font-size:14px">None yet. Finish a world to earn your first one.</span>'}</div>`,c("Profile",y)}function x(){const F=document.createElement("div");F.innerHTML=`<div class="rw"><b>Graphics</b><span id="gq" style="display:flex;gap:6px"></span></div><div class="rw"><b>Sound volume</b><input class="sl" id="sv" type="range" min="0" max="1" step="0.05" value="${We.sound}"></div><div class="rw"><b>Camera speed</b><input class="sl" id="ss" type="range" min="0.4" max="2" step="0.1" value="${We.sens}"></div><div class="rw"><span><b>${io(e.display)}</b>${e.guest?'<br><span style="font-size:13px;opacity:.75">Guest profile. It stays only in this browser.</span>':""}</span><button class="btn ghost sm" id="lo">Log out</button></div><div class="nt">Controls: WASD or arrow keys to move, Space to jump, drag to look, scroll to zoom, E to use. On a phone, use the left half of the screen to move and the right half to look.</div>`;const y=F.querySelector("#gq");["low","medium","high"].forEach(E=>{const $=document.createElement("button");$.className="btn sm"+(We.gfx===E?"":" ghost"),$.textContent=E[0].toUpperCase()+E.slice(1),$.onclick=()=>{We.gfx=E,er(),l(),s.go("hub")},y.appendChild($)}),F.querySelector("#sv").oninput=E=>{We.sound=+E.target.value,er()},F.querySelector("#ss").oninput=E=>{We.sens=+E.target.value,er()},F.querySelector("#lo").onclick=()=>{Ph(),location.reload()},c("Settings",F)}const b={"":l,discover:d,avatar:()=>{l(),t.openAvatar()},inventory:()=>{c("Inventory",g(!0))},market:v,missions:m,settings:x,friends:f,profile:_,create:()=>{l(),s.go("build")}};n.querySelectorAll("[data-k]").forEach(F=>F.onclick=()=>{Se.click(),b[F.dataset.k]()}),i("onl").onclick=f;const O=()=>{i("hl").textContent=String(Ms(e.xp)),i("hn").textContent=e.display,i("hx").style.width=Sh(e.xp)*100+"%",i("hc").textContent=String(e.credits)};let T="";const P=()=>{const F=s.net,y=F.status==="online"?F.remotes.size+1+" here":F.status==="connecting"?"Connecting":"Solo";y!==T&&(T=y,i("ho").textContent=y,i("hd").classList.toggle("on",F.status==="online"),a==="Players"&&f()),n.classList.toggle("touch",s.input.touch)};return O(),P(),{el:n,refresh:O,destroy:()=>{l(),n.remove()},panelOpen:()=>!!a,closePanel:l,run:F=>b[F]?.(),enter:u,tick:P}}const pg=s=>"#"+s.toString(16).padStart(6,"0");function mg(s,t,e){const n=me;let i={...n.avatar};const r=JSON.stringify(i),o=document.createElement("div");o.style.cssText="position:fixed;top:0;right:0;bottom:0;width:min(100vw,400px);z-index:40;display:flex;flex-direction:column;padding:12px;pointer-events:auto",o.className="edw",o.innerHTML=`<style>@media(max-width:760px){.edw{top:46vh!important;padding:6px!important}.ed{padding:10px!important}}.ed{flex:1;display:flex;flex-direction:column;overflow:hidden;padding:12px}.tb{display:flex;gap:5px;flex-wrap:wrap;margin-bottom:8px}.tb button{padding:7px 11px;border-radius:9px;background:rgba(255,255,255,.07);font-weight:800;font-size:12.5px}.tb button.on{background:linear-gradient(135deg,var(--blue),var(--violet))}
  .eg{overflow:auto;flex:1;padding-right:2px}.og{display:grid;grid-template-columns:repeat(3,1fr);gap:7px;margin-bottom:10px}.op{padding:9px 4px;border-radius:11px;background:rgba(255,255,255,.07);border:2px solid transparent;font-weight:800;font-size:12.5px;position:relative;line-height:1.2}.op.on{border-color:var(--cyan);background:rgba(95,232,255,.14)}.op small{display:block;opacity:.8;font-weight:700;margin-top:2px;font-size:11px;color:#ffd86a}
  .sw{display:flex;flex-wrap:wrap;gap:7px;margin-bottom:12px}.sw i{width:30px;height:30px;border-radius:9px;border:2px solid rgba(255,255,255,.25);cursor:pointer}.sw i.on{border-color:#fff;box-shadow:0 0 0 2px var(--blue)}.lb{font-size:13px;opacity:.8;font-weight:700;margin:8px 0 6px}</style>
  <div class="glass ed"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px"><b style="font-size:18px">Your avatar</b><span style="color:#ffd86a;font-weight:800">${Ce("coin",16,"#ffd86a")} <span id="cr">${n.credits}</span></span></div>
  <div class="tb" id="tb"></div><div class="eg" id="eg"></div>
  <div style="display:flex;gap:6px;margin:8px 0 4px" id="pr"></div>
  <div style="display:flex;gap:8px;margin-top:6px"><button class="btn ghost sm" id="emo" style="flex:1">Wave</button><button class="btn ghost sm" id="emd" style="flex:1">Dance</button><button class="btn sm" id="dn" style="flex:1.2">Save</button></div></div>`,s.ui.appendChild(o);const a=[["head","Head"],["body","Body"],["extra","Extras"]];let l="head";const c=g=>o.querySelector("#"+g),h=()=>{t.setCfg(i)},u=(g,v,m,f=!0)=>{const _=document.createElement("div");_.innerHTML=`<div class="lb">${g}</div><div class="sw"></div>`;const x=_.querySelector(".sw");return v.forEach((b,O)=>{const T=document.createElement("i");T.style.background=pg(b),i[m]===(f?O:b)&&T.classList.add("on"),T.onclick=()=>{i={...i,[m]:O},h(),Se.click(),p()},x.appendChild(T)}),_},d=(g,v,m)=>{const f=document.createElement("div");f.innerHTML=`<div class="lb">${g}</div><div class="og"></div>`;const _=f.querySelector(".og");return cr[v].forEach(x=>{const b=document.createElement("button"),O=Do(v,x.id);b.className="op"+(i[m]===x.id?" on":""),b.innerHTML=x.name+(O?"":`<small>${Ce("lock",11,"#ffd86a")} ${x.price}</small>`),b.onclick=()=>{if(!O)if(hl(v,x.id))Se.star(),s.toast("Unlocked "+x.name),c("cr").textContent=String(n.credits);else{s.toast("Need "+x.price+" credits. Earn more in worlds.");return}i={...i,[m]:x.id},h(),Se.click(),p()},_.appendChild(b)}),f},p=()=>{const g=c("tb");g.innerHTML="",a.forEach(([f,_])=>{const x=document.createElement("button");x.textContent=_,f===l&&(x.className="on"),x.onclick=()=>{l=f,p()},g.appendChild(x)});const v=c("eg");v.innerHTML="",l==="head"&&v.append(d("Hair","hair","hair"),u("Hair color",yh,"hairColor"),d("Face","face","face"),u("Skin",_h,"skin"),d("Hat","hat","hat"),u("Hat color",An,"hatColor")),l==="body"&&v.append(d("Top","topStyle","topStyle"),u("Top color",An,"topColor"),d("Bottom","bottomStyle","bottomStyle"),u("Bottom color",An,"bottomColor"),u("Shoes",An,"shoeColor")),l==="extra"&&v.append(d("Back","back","back"),u("Back color",An,"backColor"),d("Walk style","anim","anim"));const m=c("pr");m.innerHTML='<span style="font-size:13px;opacity:.8;align-self:center;font-weight:700">Outfits</span>';for(let f=0;f<3;f++){const _=n.presets[f],x=document.createElement("button");x.className="btn ghost sm",x.style.flex="1",x.textContent=_?"Slot "+(f+1):"Save "+(f+1),x.onclick=()=>{_&&!x.dataset.sv?(i={..._},h(),p(),s.toast("Outfit "+(f+1)+" loaded")):(n.presets[f]={...i},Qe(),p(),s.toast("Saved to slot "+(f+1)))},_&&(x.oncontextmenu=b=>{b.preventDefault(),n.presets[f]={...i},Qe(),s.toast("Slot "+(f+1)+" overwritten")}),m.appendChild(x)}};return c("emo").onclick=()=>{t.emoteReq="wave"},c("emd").onclick=()=>{t.emoteReq="dance"},c("dn").onclick=()=>{n.avatar={...i},JSON.stringify(i)!==r&&n.missions.edits++,Qe(),o.remove(),Se.click(),e()},p(),()=>o.remove()}const Ei=40,Ws=27.5;function gg(s){const t=me,e=s.gfx(),n=new Di,i={top:4159669,mid:12900834,bot:14673634,sun:[.55,.42,.5],sunCol:16769712,cloud:.7},r=new Qn(i);n.add(r.mesh),n.environment=vr(s.renderer,i),n.fog=new Fi(12900834,90,420),n.add(new _s(14478325,7174738,.55)),xr(n,[.55,.62,.5],16770751,3.1,e.shadows,44);const o=[],a=en(20261),l=new be,c=[],h=[],u=(G,j,tt,et,M,C)=>o.push(fs(G,j,tt,et,M,C));Dn(n,Ei,26,3,8825682),hn(n,ke(new on(10.5,64)),"pave",15128765,.035,.16),hn(n,ke(new xs(10.5,11.3,64)),"stone",12167564,.05,.3),hn(n,ke(new xs(4.6,5.1,64)),"stone",13209438,.05,.3);const d=G=>G/sr.length*6.283;for(let G=0;G<sr.length;G++){const j=d(G),tt=new Re(3.4,Ws-10.4,1,1),et=ke(tt);et.translate(0,0,(Ws+10.4)/2),et.rotateY(j),hn(n,et,"pave",14470059,.025,.16);for(const M of[-1,1])for(let C=0;C<11;C++){const L=11.6+C*1.45,nt=Math.sin(j)*L+Math.cos(j)*M*1.85,rt=Math.cos(j)*L-Math.sin(j)*M*1.85;l.put(Q(.34,.2,1.3,.08),13221026,nt,.06,rt,{r:[0,j,0]})}}l.put(Wt(3.1,3.3,.55,48),14207923,0,.275,0,{top:15787730}).put(Xe(3.05,.17,10,56),15853784,0,.56,0,{r:[Math.PI/2,0,0]}).put(Wt(.42,.66,1.5,20),14866111,0,1.1,0).put(Wt(1.35,.4,.34,32),15721939,0,1.85,0).put(Wt(.2,.3,.7,16),14866111,0,2.3,0).put(Wt(.62,.18,.2,24),15721939,0,2.68,0).put(ae(.17,14,10),14264655,0,2.95,0,{},"metal"),u(0,0,0,5.4,.72,5.4),u(0,.6,0,1.4,2,1.4);const p=fr(3108748,8373199,.95,1.5),g=new re(ke(new on(2.95,40)),p);g.position.y=.5,n.add(g);const v=new re(ke(new on(1.25,28)),p);v.position.y=1.98,n.add(v);const m=e.grass?170:70,f=new Pe,_=new Float32Array(m*3),x=[...Array(m)].map(()=>[a(0,6.283),a(.5,1.6),a(0,1)]);f.setAttribute("position",new Ie(_,3));const b=new Ja(f,new Ro({color:15333371,size:.085,transparent:!0,opacity:.85}));b.frustumCulled=!1,n.add(b),h.push(G=>{x.forEach((j,tt)=>{const et=(G*.75+j[2])%1;_[tt*3]=Math.sin(j[0])*et*j[1],_[tt*3+1]=2.95+et*2.3-et*et*4.6,_[tt*3+2]=Math.cos(j[0])*et*j[1]}),f.attributes.position.needsUpdate=!0});const O=[],T=(G,j,tt,et,M,C,L,nt,rt,xt)=>{const ct=d(G+.5),K=20.5,J=new _e().makeRotationY(ct+Math.PI).setPosition(Math.sin(ct)*K,0,Math.cos(ct)*K),at=(ie,fe,Qt,he,U,H={},X="std")=>l.put(ie,fe,Qt,he,U,{...H,m:J},X),Rt=15985368,Ft=4864560;if(at(Q(M+.5,.36,L+.5,.1),12168083,0,.18,0),at(Q(M,C,L,.22,3),tt,0,C/2+.2,0,{ao:.28}),at(Q(M+.12,.2,L+.12,.06),Rt,0,3.05,0),at(Q(M+.45,.28,L+.45,.1),Rt,0,C+.25,0),xt===0)at(Ke(1,2.4,4),et,0,C+1.55,0,{r:[0,Math.PI/4,0],s:[(M+.9)*.71,1,(L+.9)*.71],ao:.3}),at(Q(.7,1.5,.7,.08),11039834,M*.27,C+1.6,-L*.12),at(Q(.86,.16,.86,.05),Rt,M*.27,C+2.4,-L*.12);else if(xt===1)at(ur(1,28,10),et,0,C+.35,0,{s:[M*.42,2.1,L*.42],ao:.25}),at(Wt(.07,.07,.9,8),14264655,0,C+2.8,0,{},"metal"),at(ae(.16,12,8),14264655,0,C+3.25,0,{},"metal");else{at(Q(M-.3,.12,L-.3,.04),8299346,0,C+.42,0);for(let ie=0;ie<5;ie++)at(ae(.42,10,8),ie%2?6262596:8826196,-M*.36+ie*M*.18,C+.72,L*.3*(ie%2?1:-1),{s:[1,.8,1]});at(Q(M*.45,1.5,L*.45,.12),tt,-M*.12,C+1.1,-L*.1),at(Q(M*.5,.18,L*.5,.06),Rt,-M*.12,C+1.9,-L*.1)}at(Q(1.7,2.5,.16,.1),Rt,0,1.55,L/2+.02),at(Q(1.35,2.25,.18,.08),Ft,0,1.45,L/2+.05),at(ae(.06,8,6),14264655,.46,1.4,L/2+.17,{},"metal"),at(Q(2.2,.16,.9,.05),13221026,0,.12,L/2+.55);const bt=(ie,fe,Qt,he)=>{at(Q(Qt+.24,he+.24,.12,.05),Rt,ie,fe,L/2+.02),at(Be(Qt,he,.1),10470607,ie,fe,L/2+.05,{top:15332594,ao:0},"metal"),at(Be(.06,he,.12),Rt,ie,fe,L/2+.06),at(Be(Qt,.06,.12),Rt,ie,fe,L/2+.06),at(Q(Qt+.3,.2,.32,.06),10120008,ie,fe-he/2-.14,L/2+.14);for(let U=0;U<5;U++)at(ae(.1,7,5),[13194602,15246138,7314508][U%3],ie-Qt/2+.1+U*(Qt-.2)/4,fe-he/2+.02,L/2+.2)};for(const ie of[-1,1])bt(ie*M*.33,1.75,M*.19,1.35),C>4.6&&bt(ie*M*.31,4.35,M*.2,1.2);C>4.6&&bt(0,4.35,M*.18,1.2);const V=Math.round(M/.55);for(let ie=0;ie<V;ie++)at(Q(M/V,.06,1.15,.02),ie%2?16183266:et,-M/2+(ie+.5)*M/V,2.86,L/2+.6,{r:[.32,0,0]});for(const ie of[-1,1])at(Wt(.035,.035,.9,6),3817544,ie*(M/2-.1),2.55,L/2+.5,{r:[-.9,0,0]},"metal");const zt=co(j,nt,Math.min(M*.62,4),.72,"#fff6e2");zt.position.set(0,3.52,L/2+.19),zt.applyMatrix4(J),n.add(zt);const Ht=new z(0,0,0).applyMatrix4(J),se=Math.abs(Math.cos(ct)),Jt=Math.abs(Math.sin(ct));u(Ht.x,0,Ht.z,M*se+L*Jt-.8*se*Jt*2,C+.5,M*Jt+L*se-.8*se*Jt*2);const ge=new z(0,0,L/2+1.5).applyMatrix4(J);rt&&O.push({x:ge.x,z:ge.z,label:j,run:rt});for(const ie of[-1,1]){const fe=new z(ie*(M/2+.6),0,L/2+1).applyMatrix4(J);ws(l,fe.x,0,fe.z,2.9)}};let P;T(0,"STYLE SHOP",15321512,11819071,7.4,5.6,5.4,"#8c4333",()=>P.run("avatar"),0),T(1,"WORLD HALL",14277843,5209990,7.8,5.8,5.6,"#2f5c66",()=>P.run("discover"),1),T(2,"GARDEN CAFE",15785920,7180110,7.2,4.2,5.2,"#4c6b34",null,2),T(3,"MARKET",14199178,9067068,7.6,5.4,5.4,"#7a4a2c",()=>P.run("market"),0),T(4,"MISSION HQ",13620944,12159550,7.4,5.6,5.4,"#8a6422",()=>P.run("missions"),1),T(5,"BUILD LAB",15127220,5599887,7.6,4.4,5.4,"#35506b",()=>s.go("build"),2);{const G=d(2.5),j=Math.sin(G)*14.6,tt=Math.cos(G)*14.6;for(const et of[-1,1]){const M=j+Math.cos(G)*et*2.6,C=tt-Math.sin(G)*et*2.6;l.put(Wt(.62,.62,.07,24),15985368,M,.78,C).put(Wt(.05,.07,2.5,8),3817544,M,1.25,C,{},"metal").put(Ke(1.35,.62,10),et>0?7180110:13007691,M,2.62,C,{ao:.3}).put(Wt(.3,.34,.06,14),3817544,M,.05,C,{},"metal"),u(M,0,C,.9,.82,.9);for(let L=0;L<3;L++){const nt=L*2.1+.4;l.put(Wt(.25,.22,.46,14),11105866,M+Math.cos(nt)*1.05,.23,C+Math.sin(nt)*1.05)}}}const F=[];sr.forEach((G,j)=>{const tt=d(j),et=Math.sin(tt)*Ws,M=Math.cos(tt)*Ws,C=new _e().makeRotationY(tt+Math.PI).setPosition(et,0,M),L=K=>parseInt(G.c[K].slice(1),16),nt=G.live?14273716:11117206;l.put(Wt(3,3.3,.3,32),nt,et,.15,M,{top:15722198});for(let K=0;K<15;K++){const J=-.35+K/14*(Math.PI+.7),at=2.05;l.put(Q(.78,.56,.8,.1),K%2?nt:13023131,Math.cos(J)*at,2.45+Math.sin(J)*at,0,{r:[0,0,J],m:C})}l.put(Q(.7,.8,.95,.12),L(0),0,4.72,0,{m:C},"soft");for(const K of[-1,1]){l.put(Q(.95,.75,1,.1),13023131,K*1.95,.6,0,{m:C}),l.put(Wt(.12,.16,.5,10),7035461,K*2.75,.55,.4,{m:C}),l.put(ae(.15,12,9),G.live?L(1):9079430,K*2.75,.92,.4,{m:C,glow:G.live,ao:0});const J=new z(K*2.05,0,0).applyMatrix4(C);u(J.x,0,J.z,.9,3,.9)}const rt=dl(L(0),L(1),G.live?.95:.22),xt=new re(new on(1.78,40),rt);if(xt.position.set(0,2.45,0),xt.applyMatrix4(C),n.add(xt),G.live){const K=jn(L(1),7.5,.28);K.position.set(et,2.5,M),n.add(K)}const ct=Na(G.name+(G.live?"":" - later"),G.live?"#e8c27a":"#8a9099");ct.position.set(et,6.1,M),ct.scale.set(6.2,1.16,1),n.add(ct),F.push({x:et,z:M,w:G,m:rt})});const y=d(1.5)+.02,E=Math.sin(y)*32.5,$=Math.cos(y)*32.5,k=new re(ke(new on(4.3,40)),fr(2976376,8830904,.94,.8));k.position.set(E,.09,$),n.add(k);const it=ke(new Re(2.4,6));it.translate(0,0,37.2),it.rotateY(y);const I=new re(it,k.material);I.position.y=.085,n.add(I);const B=sg(),Y=new Re(2.6,24,1,8);{const G=Y.attributes.position;for(let j=0;j<G.count;j++){const tt=12-G.getY(j);G.setXYZ(j,G.getX(j)*(1+tt*.03),-tt,40.1+Math.sqrt(tt)*.55)}}Y.rotateY(y);const vt=new re(Y,B);n.add(vt);for(let G=0;G<26;G++){const j=G/26*6.283+a(-.08,.08),tt=4.35+a(0,.4),et=a(.25,.6),M=E+Math.cos(j)*tt,C=$+Math.sin(j)*tt;Math.hypot(M,C)>35.6||l.put(new fi(1,1),10853e3,M,.08,C,{s:[et,et*.65,et*.9],r:[a(0,3),a(0,3),0]},"rock")}h.push(G=>{for(const j of[p,k.material,B])j.uniforms.uT.value=G;F.forEach(j=>{j.m.uniforms.uT.value=G}),r.u.uT.value=G});const pt=[];for(const[G,j,tt]of[[.24,33,12999236],[2.76,33.4,13666876],[4.24,33,9396102]]){const et=d(G),M=Math.sin(et)*j,C=Math.cos(et)*j,L=new ye,nt=new be;nt.put(Wt(.45,.62,.7,16),15787213,0,.35,0).put(ur(1.25,28,10),tt,0,.62,0,{s:[1,.55,1],ao:.25},"soft").put(Wt(1.2,.7,.16,28),15127732,0,.58,0);for(let rt=0;rt<7;rt++){const xt=rt*.9,ct=rt?.72:0;nt.put(ae(.17,9,6),16248541,Math.cos(xt)*ct,.62+.66*Math.sqrt(1-ct*ct*.64),Math.sin(xt)*ct,{s:[1,.35,1],ao:0},"soft")}nt.build(L,e.shadows),L.position.set(M,0,C),n.add(L),u(M,0,C,1.7,1.1,1.7),pt.push({x:M,z:C,s:L})}const Mt=[];for(let G=0;G<6;G++){const j=d(G+.5),tt=Math.sin(j)*9.1,et=Math.cos(j)*9.1;if(G!==2){ho(l,tt,0,et,j+Math.PI),Mt.push({x:tt,z:et,ry:j+Math.PI});for(const M of[-1,1]){const C=j+M*.17,L=Math.sin(C)*9.6,nt=Math.cos(C)*9.6;l.put(Wt(.5,.38,.5,18),12154970,L,.25,nt,{top:13802104}),Es(l,L,.42,nt,.42,16,G*7+M+3),c.push({k:"bush",x:L,y:.35,z:nt,s:.62}),u(L,0,nt,.8,.8,.8)}}}for(let G=0;G<12;G++){const j=G/12*6.283+.26;ws(l,Math.sin(j)*11.9,0,Math.cos(j)*11.9,3.2)}const ft=(G,j,tt)=>{const et=Math.hypot(G,j);if(et<12.6+tt||et>Ei-1.6)return!1;const M=Math.atan2(G,j);for(let C=0;C<6;C++){const L=d(C),nt=Math.sin(L)*G+Math.cos(L)*j,rt=Math.abs(Math.cos(L)*G-Math.sin(L)*j);if(nt>0&&rt<2.5+tt&&nt<Ws+3.5)return!1;const xt=d(C+.5),ct=Math.sin(xt)*G+Math.cos(xt)*j,K=Math.abs(Math.cos(xt)*G-Math.sin(xt)*j);if(ct>12&&ct<24.2+tt&&K<5+tt)return!1}return Math.hypot(G-E,j-$)<5+tt||Math.abs(M-y)<.09&&et>30?!1:!pt.some(C=>Math.hypot(G-C.x,j-C.z)<2+tt)};for(let G=0,j=0;G<900&&j<58;G++){const tt=a(0,6.283),et=Math.sqrt(a(.15,1))*Ei,M=Math.sin(tt)*et,C=Math.cos(tt)*et;if(!ft(M,C,.9)||c.some(rt=>rt.k!=="bush"&&Math.hypot(rt.x-M,rt.z-C)<3))continue;const L=a(),nt=a(.85,1.35);c.push({k:L<.5?"oak":L<.72?"pine":"blossom",x:M,y:0,z:C,s:nt}),u(M,0,C,.5,4,.5),j++}for(let G=0,j=0;G<700&&j<60;G++){const tt=a(0,6.283),et=a(13,Ei-1.5),M=Math.sin(tt)*et,C=Math.cos(tt)*et;ft(M,C,.3)&&(j%3?c.push({k:"bush",x:M,y:0,z:C,s:a(.7,1.3)}):Es(l,M,0,C,1.1,18,G),j++)}ir(n,e.grass,G=>{const j=G(0,6.283),tt=Math.sqrt(G(.08,1))*Ei,et=Math.sin(j)*tt,M=Math.cos(j)*tt;return ft(et,M,-.1)?[et,0,M]:null}),Cn(n,c,e.shadows),l.build(n,e.shadows);for(let G=0;G<8;G++){const j=G/8*6.283+.35,tt=a(74,125),et=a(6,13),M=Dn(n,et,et*1.2,G+11,8825682),C=a(-14,14),L=Math.sin(j)*tt,nt=Math.cos(j)*tt;M.position.set(L,C,nt);const rt=[];for(let ct=0;ct<et;ct++){const K=a(0,6.28),J=Math.sqrt(a())*et*.8;rt.push({k:a()<.5?"pine":a()<.6?"oak":"blossom",x:Math.sin(K)*J,y:0,z:Math.cos(K)*J,s:a(.9,1.6)})}if(Cn(M,rt,!1),G%3===0){const ct=new re(new Re(2.2,20),B);ct.position.set(-Math.sin(j)*(et+.3),-10,-Math.cos(j)*(et+.3)),ct.rotation.y=j,M.add(ct)}const xt=a(0,6);h.push(ct=>{M.position.y=C+Math.sin(ct*.35+xt)*.7})}const mt=[];for(let G=0;G<12;G++){const j=a(0,6.28),tt=a(60,170),et=Uo(Math.sin(j)*tt,a(-34,-14),Math.cos(j)*tt,a(1.6,3.4),G+2);n.add(et),mt.push(et)}h.push((G,j)=>mt.forEach((tt,et)=>{tt.position.x+=j*(.5+et*.05),tt.position.x>180&&(tt.position.x=-180)}));for(let G=0;G<3;G++){const j=new ye,tt=new be,et=[12999236,5209990,14264655][G];for(let M=0;M<12;M++)tt.put(new Oi(3,4,16,M/12*6.283,6.283/12),M%2?15985368:et,0,6,0,{s:[1,1.12,1],ao:.3},"soft");tt.put(Ke(1.55,2,16),et,0,2.6,0,{r:[Math.PI,0,0]},"soft").put(Q(1.3,.9,1.3,.12),10120008,0,.45,0);for(const M of[-.55,.55])for(const C of[-.55,.55])tt.put(Wt(.02,.02,1.6,4),5917242,M,1.6,C);tt.build(j,!1),n.add(j),h.push(M=>{const C=M*.02+G*2.1;j.position.set(Math.sin(C)*(58+G*12),15+G*6+Math.sin(M*.3+G)*1.4,Math.cos(C)*(58+G*12))})}const At=new Date().toISOString().slice(0,10),lt=[],St=t.hubStars.startsWith(At)?t.hubStars.slice(11).split(",").filter(Boolean):[],Dt=en(parseInt(At.replace(/-/g,""),10)%99991);for(let G=0;G<10;G++){let j=0,tt=0;for(let L=0;L<60;L++){const nt=Dt(0,6.283),rt=Dt(13.5,Ei-3);if(j=Math.sin(nt)*rt,tt=Math.cos(nt)*rt,ft(j,tt,.5)&&!c.some(xt=>xt.k!=="bush"&&Math.hypot(xt.x-j,xt.z-tt)<1))break}const et=new ye,M=new be;M.put(new nl(.24),16767370,0,0,0,{s:[.8,1.25,.8],glow:!0,ao:.35}),M.build(et,!1),et.add(jn(16762726,1.5,.5)),et.position.set(j,1,tt);const C=St.includes(String(G));et.visible=!C,n.add(et),lt.push({m:et,x:j,z:tt,y:1,got:C})}const Ot=new ye,Gt=new be;Gt.put(ae(.34,20,16),15854818,0,0,0,{ao:.2},"soft").put(Q(.46,.26,.1,.09,3),2106926,0,.04,.29,{},"soft").put(Wt(.05,.05,.1,8),14264655,0,.38,0,{},"metal").put(ae(.07,10,8),16762726,0,.47,0,{glow:!0,ao:0});for(const G of[-1,1])Gt.put(ae(.045,8,6),10479342,G*.1,.05,.345,{glow:!0,ao:0,s:[1,1.3,.5]}).put(Q(.07,.24,.16,.03),5209990,G*.37,-.03,0,{},"soft");Gt.build(Ot,e.shadows);const qt=Na("Guide robot","#9fe6ee");qt.position.y=.86,Ot.add(qt),Ot.position.set(3.4,1.35,7.6),n.add(Ot);const Kt=["Walk through a lit arch to enter a world.","Your avatar is the same in every world.","Find 10 golden sparks on the island every day for credits.","The big mushrooms launch you into the air.","Finish Skybound Obby once and a ghost of your best run will race you.","In Nova City, press E next to a parked car to drive it."];let $t=0;const Bt=new li(t.avatar,t.display);n.add(Bt.root);const N=new Io(Bt),Ct=new No;N.pos.set(0,0,14),N.face=Math.PI,Ct.pitch=.2,Ct.dist=6.4;let ht=!1,dt=.35,gt=null,Xt=!1;P=dg(s,{openAvatar:()=>{ht||(ht=!0,Xt=!1,N.locked=!1,s.input.enabled=!1,Bt.showName(!1),gt=mg(s,Bt,()=>{ht=!1,s.input.enabled=!0,gt=null,Bt.setCfg(t.avatar),Bt.showName(!0),P.refresh(),P.el.style.visibility="",Ct.snap(),s.net.sendAvatar()}),P.el.style.visibility="hidden")},emote:G=>{N.emote=G}});const R=document.createElement("button");R.className="glass prompt",R.style.display="none",s.ui.appendChild(R);let w=null,Z=0;R.onclick=()=>w?.();function _t(){const G=N.pos;if(Xt)return["Stand up",()=>{Xt=!1,N.locked=!1,N.pos.y=0,N.emote=null}];for(const j of F)if(Math.hypot(j.x-G.x,j.z-G.z)<3.4)return j.w.live?["Enter "+j.w.name,()=>{Se.click(),P.enter(j.w)}]:[j.w.name+" is planned for a later phase",()=>s.toast(j.w.name+" is not built yet")];for(const j of O)if(Math.hypot(j.x-G.x,j.z-G.z)<2.1)return["Open "+j.label,()=>{gn.door(),j.run()}];if(Math.hypot(Ot.position.x-G.x,Ot.position.z-G.z)<2.2)return["Ask the guide robot",()=>{s.toast(Kt[$t++%Kt.length]),Se.click()}];for(const j of Mt)if(Math.hypot(j.x-G.x,j.z-G.z)<1.7)return["Sit down",()=>{Xt=!0,N.locked=!0,N.vel.set(0,0,0),N.pos.set(j.x+Math.sin(j.ry)*.05,.12,j.z+Math.cos(j.ry)*.05),N.face=j.ry}];return null}function Tt(G){if(Z+=G,_r(Z),h.forEach(tt=>tt(Z,G)),ht){Bt.body.visible=!0;const tt=s.input.takeLook();dt+=tt.yaw,Bt.emoteReq&&(N.emote=Bt.emoteReq,Bt.emoteReq=void 0),N.step(G,0,0,0,!1,[],()=>0),Bt.root.rotation.y=dt;const et=innerWidth>760,M=et?.95:0,C=1-Math.exp(-G*6),L=Ct.cam;L.position.lerp(new z(N.pos.x+M,1.35,N.pos.z+(et?3.5:4.6)),C),L.lookAt(N.pos.x+M*.98,et?.95:.15,N.pos.z),Ct.resize()}else{const tt=s.input.axis(),et=s.input.takeJump();if(Xt&&(tt.x||tt.z||et?(Xt=!1,N.locked=!1):(Bt.root.position.copy(N.pos),Bt.root.rotation.y=N.face,Bt.update(G,"sit"),N.state="sit")),!Xt){N.step(G,tt.x,tt.z,Ct.yaw,et,o,(M,C)=>Math.hypot(M,C)<Ei+.1?0:null);for(const M of pt)N.standing&&Math.hypot(N.pos.x-M.x,N.pos.z-M.z)<1.3&&N.pos.y>.9&&(N.bounce(17),gn.bounce(),M.s.scale.set(1.18,.7,1.18))}for(const M of pt)M.s.scale.lerp(new z(1,1,1),1-Math.exp(-G*9));N.pos.y<-22&&(N.teleport(new z(0,.5,14)),Ct.snap(),s.toast("You fell off the island. Back to the plaza."),Se.fall()),Ct.update(G,s.input,N.pos.x,N.pos.y+1.35,N.pos.z,o),Bt.body.visible=!Ct.near}for(let tt=0;tt<10;tt++){const et=lt[tt];if(!et.got&&(et.m.rotation.y=Z*1.8,et.m.position.y=1+Math.sin(Z*2.2+tt)*.13,Math.hypot(et.x-N.pos.x,et.z-N.pos.z)<1&&N.pos.y<1.6)){et.got=!0,et.m.visible=!1,St.push(String(tt)),t.hubStars=At+":"+St.join(",");const M=St.length===10;bs(M?40:4,M?60:4),Se.star(),s.toast(M?"All 10 daily sparks found! +60 credits":`Spark ${St.length} of 10`),P.refresh()}}Ot.position.y=1.35+Math.sin(Z*1.7)*.09,Math.hypot(Ot.position.x-N.pos.x,Ot.position.z-N.pos.z)<9&&(Ot.rotation.y=Math.atan2(N.pos.x-Ot.position.x,N.pos.z-Ot.position.z));const j=!ht&&!P.panelOpen()?_t():null;if(w=j?j[1]:null,R.style.display=j?"":"none",j){const tt=(s.input.touch?"":"E  ")+j[0];R.textContent!==tt&&(R.textContent=tt)}s.input.setUseVisible(!!j),s.input.takeUse()&&w&&w(),P.tick()}return{scene:n,camera:Ct.cam,room:"hub",avatar:Bt,update:Tt,hud:P,dbg:{player:N,rig:Ct,portals:F,doors:O},self(){const G=N.teleported;return N.teleported=!1,{x:N.pos.x,y:N.pos.y,z:N.pos.z,f:N.face,a:N.state,v:0,tp:G}},exit(){P.destroy(),R.remove(),gt?.(),s.input.setUseVisible(!1),s.input.enabled=!0}}}const So={easy:{stages:3,seg:3,gap:[1.3,2.1],size:3,beam:1.5,bar:1.1,hold:.9,xp:60,cr:40},medium:{stages:4,seg:4,gap:[1.8,2.8],size:2.5,beam:1.1,bar:1.55,hold:.7,xp:120,cr:80},hard:{stages:5,seg:5,gap:[2.3,3.4],size:2.1,beam:.85,bar:1.95,hold:.55,xp:200,cr:150}},vg=["meadow","canyon","ice","sunset","meadow"];function xg(s){const t=So[s];let e={easy:1187,medium:2393,hard:3761}[s];const n=(m,f)=>(e=e*16807%2147483647,m+e/2147483647*(f-m)),i=[{x:0,y:0,z:0,w:10,d:10,k:"start",th:"meadow"}],r=[],o=[0];let a=-5,l=0,c=0,h="meadow";const u=()=>n(t.gap[0],t.gap[1]),d=(m,f,_,x,b,O,T={})=>{const P=a-O-_/2;l=Math.max(-9,Math.min(9,l+x)),c+=b;const F={x:l,y:c,z:P,w:f,d:_,k:m,th:h,...T};return i.push(F),a=P-_/2,F},p=(m,f=1.15)=>r.push([m.x,m.y+f,m.z]),g=[],v=()=>{if(!g.length){g.push("hop","beam","mx","stair","bounce","crumble","spin","my");for(let m=g.length-1;m>0;m--){const f=Math.floor(n(0,m+.999));[g[m],g[f]]=[g[f],g[m]]}}return g.pop()};for(let m=0;m<t.stages;m++){h=vg[m];for(let f=0;f<t.seg;f++){const _=m===0&&f===0?"hop":v();if(_==="hop")for(let b=0;b<4;b++){const O=d("pad",t.size,t.size,n(-1.9,1.9),n(-.25,.6),u());b===2&&p(O)}if(_==="beam"){const x=n(-1,1)>0?1:-1,b=d("beam",t.beam,8,0,.1,u()*.9);d("beam",t.beam,7,x*1.5,.3,1.5),p(b)}if(_==="mx"){d("mx",3,3,0,0,u(),{amp:2.6,per:s==="hard"?3.6:4.6,ph:n(0,6)});const x=d("mx",3,3,0,.3,u(),{amp:2.6,per:s==="hard"?3.2:4.2,ph:n(0,6)});p(x),d("pad",3,3,0,.2,u())}if(_==="stair"){let x=d("stair",2.4,2,n(-1,1),.7,1.3);for(let b=0;b<3;b++)x=d("stair",2.4,2,n(-1.3,1.3),.85,1.1);p(x)}if(_==="bounce"){d("bounce",2.6,2.6,0,-.2,u());const x=d("pad",4,4,0,3.1,2.4);p(x)}if(_==="crumble"){for(let x=0;x<4;x++){const b=d("crumble",t.size,t.size,n(-1.4,1.4),.1,u()*.95);x===1&&p(b)}d("pad",3,3,0,.1,u())}if(_==="spin"){const x=d("spin",8,8,0,0,u(),{dir:n(-1,1)>0?1:-1,ph:n(0,6)});r.push([x.x+2.8,x.y+1.15,x.z])}if(_==="my"){d("my",3,3,0,1.4,u(),{amp:1.4,per:s==="hard"?3.8:4.8,ph:0});const x=d("pad",3.2,3.2,0,1.2,u()*.85);p(x)}}m<t.stages-1&&(d("check",6,6,-l*.4,0,1.8,{ck:m+1}),o.push(i.length-1))}return h="sunset",d("fin",11,11,-l,.2,2),{pl:i,stars:r,cks:o,diff:s}}class _g{constructor(t){this.c=t,this.sol=t.pl.map((e,n)=>({min:new z(e.x-e.w/2,e.y-.6,e.z-e.d/2),max:new z(e.x+e.w/2,e.y,e.z+e.d/2),delta:new z,id:n})),this.fallT=t.pl.map(()=>-1),this.ang=t.pl.map(e=>e.ph||0),this.pos=t.pl.map(e=>new z(e.x,e.y,e.z))}tick(t,e){const n=So[this.c.diff];this.c.pl.forEach((i,r)=>{const o=this.sol[r],a=this.pos[r];if(o.delta.set(0,0,0),i.k==="mx"||i.k==="my"){const l=Math.sin(t*6.28318/i.per+i.ph)*i.amp,c=i.k==="mx"?i.x+l:i.x,h=i.k==="my"?i.y+l:i.y;o.delta.set(c-a.x,h-a.y,0),a.set(c,h,i.z),o.min.set(c-i.w/2,h-.6,i.z-i.d/2),o.max.set(c+i.w/2,h,i.z+i.d/2)}if(i.k==="spin"&&(this.ang[r]=(i.ph+t*n.bar*i.dir)%6.28318),i.k==="crumble"&&this.fallT[r]>=0){this.fallT[r]+=e;const l=this.fallT[r];o.off=l>n.hold&&l<3.2,l>=3.2&&(this.fallT[r]=-1)}})}touch(t){let e=null;const n=t.standing;if(n&&n.id!==void 0){const r=this.c.pl[n.id];r.k==="bounce"?(t.bounce(15.2),e="bounce"):r.k==="crumble"&&this.fallT[n.id]<0&&(this.fallT[n.id]=0,e="crumble")}const i=t.pos;for(let r=0;r<this.c.pl.length;r++){const o=this.c.pl[r];if(o.k!=="spin")continue;const a=i.x-o.x,l=i.z-o.z,c=i.y-o.y;if(c>.62||c<-.4||a*a+l*l>17)continue;const h=this.ang[r],u=Math.cos(h),d=Math.sin(h),p=a*u-l*d,g=a*d+l*u;if(Math.abs(p)<3.9&&Math.abs(g)<.42){const m=So[this.c.diff].bar*o.dir>0?1:-1,f=Math.hypot(a,l)||1;t.knock.set(l/f*m*8.5,0,-a/f*m*8.5),t.vel.y=Math.max(t.vel.y,5),t.grounded=!1,e="hit"}}return e}}const Wn={meadow:{tex:"grass",top:9417818,side:9070150,deep:6178354,sky:[4161472,12770538,15134440],tree:["oak","blossom"]},canyon:{tex:"sand",top:14461299,side:12087359,deep:8275240,sky:[4884152,15784376,15913636],tree:["palm","bush"]},ice:{tex:"ice",top:15004408,side:10274008,deep:6261928,sky:[3500190,13624560,15398136],tree:["pine"]},sunset:{tex:"stone",top:13350822,side:8811130,deep:5129044,sky:[4872852,15972748,16176816],tree:["blossom","pine"]}};function yg(s,t){const e=me,n=s.gfx(),i=xg(t),r=new _g(i),o=i.pl,a=So[t],l=new Di,c=r.sol,h={top:Wn.meadow.sky[0],mid:Wn.meadow.sky[1],bot:Wn.meadow.sky[2],sun:[.5,.5,.55],sunCol:16770744,cloud:.75},u=new Qn(h);l.add(u.mesh),l.environment=vr(s.renderer,h,10466495);const d=l.fog=new Fi(Wn.meadow.sky[1],60,300);l.add(new _s(14872310,9078136,.55));const p=xr(l,[.45,.8,.5],16772296,3,n.shadows,24),g=p.position.clone(),v=[],m=[],f=new Map,_=(M,C)=>{const L=M+(C??"");let nt=f.get(L);return nt||(nt=Uh(Wn[M].tex,C??Wn[M].top),f.set(L,nt)),nt},x=[];o.forEach((M,C)=>{const L=Wn[M.th],nt=new ye,rt=new be,xt=M.k==="spin";nt.position.set(M.x,M.y,M.z);const ct=xt?new zi(M.w/2,M.w/2,.16,40):Q(M.w,.16,M.d,.07,3).clone();Ih(ct,.3);const K=new re(ct,_(M.th,M.k==="crumble"?14206884:M.k==="mx"||M.k==="my"?14927758:M.k==="bounce"?14256730:M.k==="check"||M.k==="fin"?15785908:void 0));if(K.position.y=-.08,K.receiveShadow=!0,K.castShadow=n.shadows,nt.add(K),xt)rt.put(Wt(M.w/2-.05,M.w/2-1.1,.7,40),L.deep,0,-.5,0,{top:L.side}).put(Ke(M.w/2-1.1,2.2,14),L.deep,0,-1.9,0,{r:[Math.PI,0,0]},"rock");else if(M.k==="mx"||M.k==="my"){rt.put(Q(M.w-.1,.4,M.d-.1,.1,3),8018494,0,-.34,0);for(const J of[-1,1])rt.put(Q(.16,.3,M.d+.06,.06),13212238,J*(M.w/2-.12),-.3,0,{},"metal");rt.put(Wt(.5,.36,.3,18),4870232,0,-.68,0,{},"metal").put(Wt(.34,.12,.16,16),16765578,0,-.9,0,{glow:!0,ao:.4});for(const J of[-1,1])rt.put(Ke(.17,.4,3),16774106,M.k==="mx"?J*.75:0,.015,M.k==="my"?J*.75:0,{r:[Math.PI/2,0,M.k==="mx"?-J*Math.PI/2:J>0?Math.PI:0],s:[1,1,.06],ao:0})}else if(M.k==="beam"){rt.put(Q(M.w-.06,.34,M.d-.1,.08,3),L.side,0,-.32,0);const J=Math.floor(M.d/1.6);for(let at=0;at<=J;at++)rt.put(Q(M.w+.12,.2,.16,.05),L.deep,0,-.3,-M.d/2+.2+at*(M.d-.4)/J)}else if(M.k==="crumble"){const J=en(C*31+5);rt.put(Q(M.w-.2,.3,M.d-.2,.08),10126944,0,-.3,0);for(let at=0;at<7;at++)rt.put(Q(J(.4,1.1),.012,.028,.005,1),9075288,J(-.7,.7),.004,J(-.7,.7),{r:[0,J(0,3.1),0],ao:0})}else{rt.put(Q(M.w-.08,.42,M.d-.08,.1,3),L.side,0,-.35,0,{ao:.3});const J=M.k==="stair"?1:Math.max(1,Math.round(M.w*M.d/10)),at=en(C*17+3);for(let Rt=0;Rt<Math.min(8,J+1);Rt++){const Ft=Math.min(M.w,M.d)*at(.26,.42),bt=Ft*at(1.1,1.8);rt.put(new pr(Ft,bt,7),L.deep,at(-.2,.2)*M.w,-.42-bt/2,at(-.2,.2)*M.d,{r:[Math.PI,at(0,3),0],top:L.side},"rock")}}if(M.k==="bounce"){rt.put(Xe(.92,.09,8,34),16181968,0,.03,0,{r:[Math.PI/2,0,0]},"soft").put(Wt(.86,.86,.06,30),12079162,0,.03,0,{},"soft");for(let J=0;J<3;J++)rt.put(Ke(.3-J*.06,.2,3),16769704,0,.075,.32-J*.36,{r:[-Math.PI/2,0,0],s:[1,1,.1],ao:0,glow:!0})}if(M.k==="start"||M.k==="check"||M.k==="fin"){const J=M.w/2-.7,at=M.k==="fin"?3.4:M.k==="start"?-4.2:0;for(const V of[-1,1])rt.put(Wt(.12,.17,3.3,12),15721679,V*J,1.65,at).put(ae(.2,14,10),14264655,V*J,3.4,at,{},"metal").put(Wt(.3,.36,.24,14),12167564,V*J,.12,at);const Rt=new Ue({color:M.k==="check"?11051930:M.k==="fin"?14264655:5212786,roughness:.7,side:2}),Ft=new Re(J*2-.2,.75,18,3),bt=new re(Ft,Rt);bt.position.set(0,3,at),bt.castShadow=n.shadows,nt.add(bt),x.push({i:C,cloth:bt,m:Rt})}if(rt.build(nt,n.shadows),l.add(nt),v.push(nt),xt){const J=new ye,at=new be;at.put(Wt(.42,.5,.75,20),5917252,0,.375,0,{},"metal").put(ae(.36,16,10),14264655,0,.78,0,{s:[1,.55,1]},"metal");for(let Rt=0;Rt<9;Rt++)at.put(Wt(.17,.17,.87,14),Rt%2?15985368:12866108,-3.48+Rt*.87,.36,0,{r:[0,0,Math.PI/2],ao:.1},"soft");for(const Rt of[-1,1])at.put(ae(.21,14,10),14264655,Rt*3.95,.36,0,{},"metal");at.build(J,n.shadows),nt.add(J),m.push({i:C,m:J})}});const b=en(t.length*77+9),O=o[o.length-1];for(let M=0;M>O.z-20;M-=26)for(const C of[-1,1]){const L=o.reduce((K,J)=>Math.abs(J.z-M)<Math.abs(K.z-M)?J:K),nt=Wn[L.th],rt=b(4,9),xt=Dn(l,rt,rt*1.3,Math.round(-M)+C+40,nt.top,nt.side);xt.position.set(C*b(24,46),L.y+b(-13,5),M+b(-8,8));const ct=[];for(let K=0;K<rt*.9;K++){const J=b(0,6.28),at=Math.sqrt(b())*rt*.78;ct.push({k:nt.tree[K%nt.tree.length],x:Math.sin(J)*at,y:0,z:Math.cos(J)*at,s:b(.8,1.5)})}Cn(xt,ct,!1)}for(let M=0;M<16;M++)l.add(Uo((M%2?1:-1)*b(30,110),b(-26,-8),-M*(-O.z/15),b(1.4,3),M+5));const T=new re(ke(new Re(900,1400)),fr(5212838,11129052,1,.05));T.position.set(0,-34,O.z/2),l.add(T);const P=i.stars.map(M=>{const C=new ye,L=new be,nt=new hi;for(let rt=0;rt<10;rt++){const xt=rt/10*6.283+Math.PI/2,ct=rt%2?.17:.38;rt?nt.lineTo(Math.cos(xt)*ct,Math.sin(xt)*ct):nt.moveTo(Math.cos(xt)*ct,Math.sin(xt)*ct)}return L.put(new ui(nt,{depth:.1,bevelEnabled:!0,bevelSize:.05,bevelThickness:.05,bevelSegments:2}),16762954,0,0,-.05,{ao:.2},"metal"),L.build(C,!1),C.add(jn(16762726,1.7,.4)),C.position.set(...M),l.add(C),C}),F=o.length-1,y=o[F],E=new ye,$=new be;$.put(Wt(.75,.95,.5,28),15721679,0,.25,0).put(Wt(.2,.42,.5,20),14921802,0,.72,0,{},"metal").put(Wt(.68,.26,.95,28),14921802,0,1.4,0,{},"metal").put(Xe(.68,.06,8,30),16176266,0,1.88,0,{r:[Math.PI/2,0,0]},"metal");for(const M of[-1,1])$.put(Xe(.28,.06,8,20),14921802,M*.72,1.45,0,{},"metal");$.build(E,n.shadows);const k=jn(16762726,6,.4);k.position.y=1.5,E.add(k),E.position.set(y.x,y.y,y.z-3.4),l.add(E);const it=new re(new on(1.5,32),dl(14264655,16773324,.5));it.rotation.x=-Math.PI/2,it.position.set(y.x,y.y+.05,y.z),l.add(it);const I=new li(e.avatar,e.display);l.add(I.root);const B=new Io(I),Y=new No(62);B.face=Math.PI,B.pos.set(0,0,2.5),Y.pitch=.36,Y.dist=7.6;const vt=e.ghosts[t];let pt=null;vt&&vt.length>12&&(pt=new li(e.avatar,"",!0),pt.root.visible=!1,l.add(pt.root));let Mt=[],ft=0,mt=0,At=!1,lt=!1,St=0,Dt=0,Ot=new z(0,.3,2.5),Gt=new Set,qt=0,Kt=0,$t=-1,Bt=0;const N=[],Ct=(M,C,L,nt,rt,xt=5,ct=.14)=>{const K=new Float32Array(nt*3),J=new Float32Array(nt*3),at=new Float32Array(nt*3);for(let bt=0;bt<nt;bt++){K.set([M,C,L],bt*3);const V=Math.random()*6.28;J.set([Math.cos(V)*Math.random()*xt,(.4+Math.random())*xt,Math.sin(V)*Math.random()*xt],bt*3),new ee(rt[bt%rt.length]).toArray(at,bt*3)}const Rt=new Pe;Rt.setAttribute("position",new Ie(K,3)),Rt.setAttribute("color",new Ie(at,3));const Ft=new Ja(Rt,new Ro({size:ct,vertexColors:!0,transparent:!0}));Ft.frustumCulled=!1,l.add(Ft),N.push({p:Ft,v:J,l:1.6})},ht=document.createElement("div");ht.className="layer",ht.style.pointerEvents="none",ht.innerHTML=`<div class="obt"><div class="glass obs"><small>SKYBOUND OBBY / ${t.toUpperCase()}</small><div class="obn">${Ce("clock",17)}<b id="ot">0:00.0</b>${Ce("star",17,"#ffcf6a",!0)}<b id="os"></b>${Ce("flag",17)}<b id="oc"></b></div><div class="obp"><i id="op"></i></div></div><div class="obr"><button class="btn sm" id="ora">${Ce("flag",15)} Start race</button><button class="btn ghost sm glass" id="orr">Restart</button><button class="btn ghost sm glass" id="om">${Ce("home",15)} Hub</button></div></div><div class="glass obl" id="obl"></div><div class="big" id="big"></div>`,s.ui.appendChild(ht);const dt=M=>ht.querySelector("#"+M);let gt=null;dt("om").onclick=()=>s.go("hub"),dt("orr").onclick=()=>w(!0);const Xt=M=>Math.floor(M/60)+":"+(M%60).toFixed(1).padStart(4,"0"),kt=[],R=()=>{const M=s.net.status==="online",C=s.net.remotes.size+1;dt("ora").style.display=M?"":"none",dt("obl").innerHTML=`<small>${M?C+(C===1?" player here":" players here"):s.net.status==="connecting"?"Connecting":"Solo run"}</small>`+(kt.length?kt.slice(0,5).map((L,nt)=>`<div><span>${nt+1}. ${L.n}</span><b>${Xt(L.ms/1e3)}</b></div>`).join(""):`<div style="opacity:.75">${M?"No finishes yet in this room":"Best "+(e.obby.best[t]?Xt(e.obby.best[t]):"none yet")}</div>`)};function w(M){gt?.remove(),gt=null,lt=!1,At=!1,mt=0,St=0,Dt=0,Gt=new Set,P.forEach(C=>{C.visible=!0}),x.forEach(C=>{o[C.i].k==="check"&&C.m.color.setHex(11051930)}),Ot.set(0,.3,2.5),B.teleport(Ot),B.face=Math.PI,B.locked=!1,Y.yaw=0,Y.snap(),Mt=[],ft=0,r.fallT.fill(-1),M&&(qt=0,dt("big").textContent="")}s.net.on={change:R,race:(M,C)=>{w(!1),qt=M,B.locked=!0,$t=-1,s.toast(C+" started a race")},fin:(M,C,L)=>{const nt=kt.find(rt=>rt.n===C);nt?L<nt.ms&&(nt.ms=L):kt.push({n:C,ms:L}),kt.sort((rt,xt)=>rt.ms-xt.ms),R(),s.toast(`${C} finished in ${Xt(L/1e3)}`)}},dt("ora").onclick=()=>{s.net.race(),Se.click()},R();const Z=()=>{St++,B.teleport(Ot),Y.snap(),Se.fall()};function _t(){var J;lt=!0,B.locked=!0,B.emote="cheer",Se.win(),s.net.fin();const M=e.obby.best[t],C=!M||mt<M;C&&(e.obby.best[t]=mt,Mt.length<9e3&&(e.ghosts[t]=Mt));const L=(J=e.obby.runs)[t]||(J[t]=[]);L.push(mt),L.sort((at,Rt)=>at-Rt),e.obby.runs[t]=L.slice(0,5),e.obby.done++,e.missions.done++;const nt=Gt.size,rt=a.xp+nt*5,xt=a.cr+nt*2,ct=bs(rt,xt);St===0&&Li("Flawless "+t),Li("Finished "+t),Qe();for(let at=0;at<4;at++)setTimeout(()=>Ct(y.x+(at-1.5)*2,y.y+1,y.z,90,[14264655,12866108,5212786,15985368,5210015],8,.17),at*260);const K=gt=document.createElement("div");K.className="layer result",K.innerHTML=`<div class="glass"><small>COURSE COMPLETE</small><h1>${Xt(mt)}</h1><p class="${C?"pb1":""}">${C?"New personal best":"Best "+Xt(e.obby.best[t])}</p><div class="rs"><span>${Ce("star",17,"#ffcf6a",!0)} ${nt}/${i.stars.length}</span><span>Falls ${St}</span><span>+${rt} XP</span><span>+${xt} ${Ce("coin",15,"#ffcf6a")}</span></div>${ct?'<p class="pb1">Level up</p>':""}<div class="tt"><small>YOUR TOP TIMES ON THIS DEVICE</small>${e.obby.runs[t].map((at,Rt)=>`<div><span>${Rt+1}</span><b>${Xt(at)}</b></div>`).join("")}</div><div class="rb"><button class="btn ghost" id="ra">Play again</button><button class="btn" id="rh">Back to hub</button></div></div>`,setTimeout(()=>{gt===K&&s.ui.appendChild(K)},1500),K.querySelector("#ra").onclick=()=>{w(!0),e.ghosts[t]&&!pt&&(pt=new li(e.avatar,"",!0),l.add(pt.root))},K.querySelector("#rh").onclick=()=>s.go("hub")}const Tt=new ee,G=new ee,j=new ee;let tt=0;function et(M){Bt+=M,_r(Bt),u.u.uT.value=Bt,T.material.uniforms.uT.value=Bt,it.material.uniforms.uT.value=Bt;const C=s.net.now()/1e3%86400;if(r.tick(C,M),o.forEach((J,at)=>{const Rt=v[at];if((J.k==="mx"||J.k==="my")&&Rt.position.copy(r.pos[at]),J.k==="crumble"){const Ft=r.fallT[at];if(Ft>=0&&Ft<=a.hold)Rt.position.set(J.x+Math.sin(Bt*60)*.03,J.y,J.z+Math.cos(Bt*53)*.03),Rt.visible=!0;else if(Ft>a.hold){const bt=Ft-a.hold;Rt.position.set(J.x,J.y-bt*bt*9,J.z),Rt.visible=bt<1.4}else Rt.position.set(J.x,J.y,J.z),Rt.visible=!0}}),m.forEach(J=>{J.m.rotation.y=r.ang[J.i]}),qt){const J=qt-Date.now(),at=Math.ceil(J/1e3);J>0?at!==$t&&($t=at,dt("big").textContent=String(Math.min(5,at)),gn.count()):(dt("big").textContent="GO",gn.go(),B.locked=!1,At=!0,Kt=performance.now(),qt=0,setTimeout(()=>{qt||(dt("big").textContent="")},800))}const L=s.input.axis();!At&&!lt&&!qt&&(L.x||L.z)&&(At=!0,Kt=performance.now(),s.net.go()),At&&!lt&&(mt=(performance.now()-Kt)/1e3),B.step(M,L.x,L.z,Y.yaw,s.input.takeJump(),c),lt&&B.grounded&&(B.emote="cheer");const nt=r.touch(B);nt==="bounce"&&(gn.bounce(),Ct(B.pos.x,B.pos.y,B.pos.z,14,[16769704,16181968],3,.1)),nt==="crumble"&&gn.crumble(),nt==="hit"&&gn.hit();let rt=0,xt=1e9;for(let J=0;J<o.length;J++){const at=Math.abs(o[J].z-B.pos.z);at<xt&&(xt=at,rt=J)}tt=Math.min(o[rt].y,o[Math.max(0,rt-1)].y,o[Math.min(F,rt+1)].y)-9,B.pos.y<tt&&!lt&&Z();const ct=Wn[o[rt].th],K=1-Math.exp(-M*.9);u.u.top.value.lerp(Tt.setHex(ct.sky[0]),K),u.u.mid.value.lerp(G.setHex(ct.sky[1]),K),u.u.bot.value.lerp(j.setHex(ct.sky[2]),K),d.color.copy(u.u.mid.value),i.stars.forEach((J,at)=>{const Rt=P[at];Gt.has(at)||(Rt.rotation.y=Bt*2+at,Rt.position.y=J[1]+Math.sin(Bt*2.6+at)*.1,Math.abs(B.pos.x-J[0])<.95&&Math.abs(B.pos.z-J[2])<.95&&Math.abs(B.pos.y+.9-J[1])<1.35&&(Gt.add(at),Rt.visible=!1,e.obby.stars++,e.missions.stars++,Se.star(),Ct(J[0],J[1],J[2],16,[16764778,16774095],3,.11)))});for(let J=Dt+1;J<i.cks.length;J++){const at=o[i.cks[J]];J===Dt+1&&Math.abs(B.pos.x-at.x)<3&&Math.abs(B.pos.z-at.z)<3&&Math.abs(B.pos.y-at.y)<1.5&&(Dt=J,Ot=new z(at.x,at.y+.3,at.z),Se.check(),x.find(Ft=>Ft.i===i.cks[J]).m.color.setHex(5212786),Ct(at.x,at.y+2.6,at.z,40,[5212786,14264655,15985368],5),s.toast(`Checkpoint ${J} of ${i.cks.length-1}`))}if(!lt&&At&&Dt===i.cks.length-1&&Math.abs(B.pos.x-y.x)<5&&B.pos.z<y.z+2.4&&B.pos.z>y.z-5.4&&B.grounded&&B.pos.y>y.y-.5&&_t(),At&&!lt&&(ft+=M,ft>=.1&&(ft-=.1,Mt.push(+B.pos.x.toFixed(1),+B.pos.y.toFixed(1),+B.pos.z.toFixed(1),+B.face.toFixed(1)))),pt){const J=e.ghosts[t],at=Math.floor(mt*10),Rt=J.length/4-1,Ft=At&&!lt&&at<Rt;if(pt.root.visible=Ft,Ft){const bt=mt*10-at,V=at*4,zt=V+4,Ht=J[V]+(J[zt]-J[V])*bt,se=J[V+1]+(J[zt+1]-J[V+1])*bt,Jt=J[V+2]+(J[zt+2]-J[V+2])*bt,ge=J[zt+1]-J[V+1],ie=Math.hypot(J[zt]-J[V],J[zt+2]-J[V+2])*10;pt.root.position.set(Ht,se,Jt),pt.root.rotation.y=J[zt+3],pt.update(M,ge>.35?"jump":ge<-.45?"fall":ie>4.6?"run":ie>.6?"walk":"idle",ie)}}E.rotation.y=Bt*.7,x.forEach((J,at)=>{const Rt=J.cloth.geometry.attributes.position;for(let Ft=0;Ft<Rt.count;Ft++){const bt=Rt.getY(Ft);Rt.setZ(Ft,Math.sin(Rt.getX(Ft)*2.2+Bt*3.4+at)*.1*(.6-bt))}Rt.needsUpdate=!0});for(let J=N.length-1;J>=0;J--){const at=N[J],Rt=at.p.geometry.attributes.position;at.l-=M;for(let Ft=0;Ft<Rt.count;Ft++)at.v[Ft*3+1]-=11*M,Rt.setXYZ(Ft,Rt.getX(Ft)+at.v[Ft*3]*M,Rt.getY(Ft)+at.v[Ft*3+1]*M,Rt.getZ(Ft)+at.v[Ft*3+2]*M);Rt.needsUpdate=!0,at.p.material.opacity=Math.min(1,at.l),at.l<=0&&(at.p.removeFromParent(),at.p.geometry.dispose(),N.splice(J,1))}dt("ot").textContent=Xt(mt),dt("os").textContent=Gt.size+"/"+i.stars.length,dt("oc").textContent=Dt+"/"+(i.cks.length-1),dt("op").style.width=Math.max(0,Math.min(100,B.pos.z/y.z*100))+"%",s.input.takeUse(),Y.update(M,s.input,B.pos.x,Math.max(tt+3,B.pos.y)+1.3,B.pos.z,[],4,14),p.position.copy(g).add(B.pos),p.target.position.copy(B.pos)}return{scene:l,camera:Y.cam,room:"obby-"+t,avatar:I,update:et,dbg:{player:B,course:i,sim:r,rig:Y,get stage(){return Dt},get done(){return lt},get time(){return mt}},self(){const M=B.teleported;return B.teleported=!1,{x:B.pos.x,y:B.pos.y,z:B.pos.z,f:B.face,a:B.state,v:0,tp:M}},exit(){ht.remove(),gt?.remove(),gt=null,s.net.on={},Qe()}}}const so=[-80,-40,0,40,80],yn=[-60,-20,20,60],ls=15.2,Xs=104;function ya(s){const t=en(s.length*101),e=[...Array(16)].map(()=>t()<.5),n=i=>r=>{const o=en(s.length*13+1);if(r.fillStyle=i?"#000":s==="glass"?"#c8d2d6":s==="brick"?"#dcc9bb":"#f1ebdf",r.fillRect(0,0,512,512),!i&&s==="brick")for(let a=0;a<512;a+=12)for(let l=a/12%2*-13;l<512;l+=26){const c=o(.86,1.04);r.fillStyle=`rgb(${212*c},${182*c},${164*c})`,r.fillRect(l+1,a+1,24,10)}for(let a=0;a<4;a++)for(let l=0;l<4;l++){const c=a*4+l,h=l*128,u=a*128;if(s==="glass")if(i)e[c]&&(r.fillStyle="#d8b67c",r.fillRect(h+6,u+10,116,100));else{const d=r.createLinearGradient(h,u,h+60,u+110);d.addColorStop(0,"#9fbccb"),d.addColorStop(.5,"#6d8c9e"),d.addColorStop(1,"#88a8b8"),r.fillStyle=d,r.fillRect(h+5,u+9,118,102),r.fillStyle="rgba(255,255,255,.18)",r.beginPath(),r.moveTo(h+20,u+111),r.lineTo(h+66,u+9),r.lineTo(h+88,u+9),r.lineTo(h+42,u+111),r.fill(),r.fillStyle="#d9e0e2",r.fillRect(h+62,u+9,4,102)}else{const g=h+34,v=u+22;if(i)e[c]&&(r.fillStyle="#e8bd78",r.fillRect(g,v,60,82));else{r.fillStyle="#fbf6ea",r.fillRect(g-7,v-7,74,96);const m=r.createLinearGradient(0,v,0,v+82);m.addColorStop(0,"#7f9dab"),m.addColorStop(1,"#4f6c7b"),r.fillStyle=m,r.fillRect(g,v,60,82),r.fillStyle="#fbf6ea",r.fillRect(g+60/2-2,v,4,82),r.fillRect(g,v+82*.45,60,4),r.fillStyle="rgba(60,40,30,.25)",r.fillRect(g-10,v+82+7,80,7),r.fillStyle="#e4dac6",r.fillRect(g-11,v+82+3,82,7)}}}};return new Ue({map:Zn(512,512,n(!1),[1,1]),emissiveMap:Zn(512,512,n(!0),[1,1]),emissive:16777215,emissiveIntensity:0,vertexColors:!0,roughness:s==="glass"?.25:.85,metalness:s==="glass"?.25:0})}function Mg(s){const t=me,e=s.gfx(),n=new Di,i={top:4159669,mid:12900834,bot:10469580,sun:[.5,.5,.5],sunCol:16770751,cloud:.7,star:0},r=new Qn(i);n.add(r.mesh),n.environment=vr(s.renderer,i,9079424);const o=n.fog=new Fi(12900834,80,330),a=new _s(14478325,9076840,.6);n.add(a);const l=xr(n,[.5,.7,.4],16771528,3,e.shadows,36),c=new be,h=en(4107),u=[],d=[],p=[],g=[],v=[],m=[],f=.15,_=(U,H,X,W,yt,wt=0)=>{const It=fs(U,wt,H,X,W,yt);u.push(It),W>.5&&d.push(It)},x=new Re(196,196);x.translate(0,0,0),hn(n,ke(x),"asphalt",7172472,0,.12);const b=ke(new Re(196,24));b.translate(0,0,97.5),hn(n,b,"sand",15324846,.04,.14);for(const[U,H,X,W]of[[196,11,0,-92],[11,172,-91.5,0],[11,172,91.5,0]]){const yt=ke(new Re(U,H));yt.translate(X,0,W),hn(n,yt,"grass",8825682,.05)}const O=new be,T=(U,H,X,W,yt=15855074)=>O.put(Be(1,.012,1),yt,U,.012,H,{s:[X,1,W],ao:0});for(const U of so)for(let H=-78;H<80;H+=4)so.some(X=>Math.abs(H+1-X)<7.5)||(T(U,H+1,.14,2,15254106),T(H+1,U,2,.14,15254106));for(const U of so)for(const H of so)for(const[X,W,yt]of[[0,6.2,1],[0,-6.2,1],[6.2,0,0],[-6.2,0,0]])if(!(Math.abs(U+X)>82||Math.abs(H+W)>82))for(let wt=-4;wt<=4;wt++)yt?T(U+wt*1,H+W,.5,1.7):T(U+X,H+wt*1,1.7,.5);O.build(n,!1);const P=[];yn.forEach(U=>yn.forEach(H=>{const X=ke(new Re(ls*2,ls*2));X.translate(U,0,H),P.push(X),c.put(Q(ls*2+.36,.17,ls*2+.36,.05,1),12169892,U,.06,H)}));const F=Ss(P);hn(n,F,"pave",14274750,f+.002,.16);const y={glass:[],brick:[],stucco:[]},E=new ee,$={glass:ya("glass"),brick:ya("brick"),stucco:ya("stucco")},k=(U,H,X,W,yt,wt,It,Pt)=>{const te=new Un(wt,It,Pt).toNonIndexed(),oe=te.attributes.position,ve=te.attributes.normal,ut=te.attributes.uv,S=new Float32Array(oe.count*3);E.setHex(H);const q=Math.max(1,Math.round(wt/3))/4,st=Math.max(1,Math.round(Pt/3))/4,A=Math.max(1,Math.round(It/3.4))/4,D=Math.floor(h(0,4))/4,ot=Math.floor(h(0,4))/4;for(let Et=0;Et<oe.count;Et++){Math.abs(ve.getY(Et))>.5?ut.setXY(Et,.02,.02):ut.setXY(Et,ut.getX(Et)*(Math.abs(ve.getX(Et))>.5?st:q)+D,ut.getY(Et)*A+ot);const Nt=.82+.18*Math.min(1,(oe.getY(Et)/It+.5)*2);S.set([E.r*Nt,E.g*Nt,E.b*Nt],Et*3)}te.setAttribute("color",new Ie(S,3)),te.translate(X,W+It/2,yt),y[U].push(te)},it=(U,H,X,W,yt,wt)=>{const It=en(wt+3);if(c.put(Q(X+.5,.5,W+.5,.12),15129800,U,yt+.2,H),It()<.5){c.put(Wt(1.1,1.1,1.7,14),9069122,U+X*.22,yt+1.9,H-W*.2).put(Ke(1.25,.8,14),5917252,U+X*.22,yt+3.1,H-W*.2);for(const Pt of[-.7,.7])for(const te of[-.7,.7])c.put(Be(.12,1.1,.12),4868688,U+X*.22+Pt,yt+.9,H-W*.2+te)}else c.put(Q(2,1,1.5,.12),12172738,U-X*.2,yt+.9,H,{},"metal").put(Wt(.45,.45,.12,14),4869717,U-X*.2,yt+1.45,H);c.put(Be(.06,3,.06),8027781,U+X*.35,yt+1.8,H+W*.35,{},"metal")},I=["BAKERY","BOOKS","FLOWERS","RECORDS","NOODLES","TOYS","OPTICS","TAILOR","BIKES","TEA HOUSE","HARDWARE","GALLERY"];let B=0;const Y=(U,H,X,W,yt,wt,It,Pt)=>{k(It,Pt,U,f+3.6,H,X,yt-3.6,W);const te=wt*Math.PI/2,oe=new _e().makeRotationY(te).setPosition(U,f,H),ve=wt%2?W:X,ut=wt%2?X:W,S=[9192243,5008180,3103846,9069602,7162474][Math.floor(h(0,4.99))],q=(Nt,Yt,Zt,jt,Lt,ne={},de="std")=>c.put(Nt,Yt,Zt,jt,Lt,{...ne,m:oe},de);q(Q(ve+.14,3.7,ut+.14,.08),new ee(Pt).multiplyScalar(.62).getHex(),0,1.82,0),q(Q(ve+.36,.3,ut+.36,.08),15722196,0,3.72,0);const st=Math.max(1,Math.floor(ve/3.4));for(let Nt=0;Nt<st;Nt++){const Yt=-ve/2+(Nt+.5)*ve/st,Zt=Nt===Math.floor(st/2),jt=ve/st-.7;Zt?(q(Q(1.5,2.6,.2,.06),15722196,Yt,1.3,ut/2+.06),q(Q(1.2,2.4,.22,.05),4864560,Yt,1.2,ut/2+.08),q(Be(.8,1.4,.24),10470607,Yt,1.45,ut/2+.08,{ao:0},"metal")):(q(Q(jt+.2,2.2,.14,.05),15722196,Yt,1.55,ut/2+.06),q(Be(jt,2,.16),8825269,Yt,1.55,ut/2+.07,{top:14478574,ao:0},"metal"))}const A=Math.round(ve/.6);for(let Nt=0;Nt<A;Nt++)q(Q(ve/A,.06,1.3,.02),Nt%2?16183266:S,-ve/2+(Nt+.5)*ve/A,2.95,ut/2+.65,{r:[.34,0,0]});const D=I[B++%I.length],ot=co(D,"#"+S.toString(16).padStart(6,"0"),Math.min(4.4,ve*.6),.66,"#fff6e2");ot.position.set(0,3.38,ut/2+.22),ot.applyMatrix4(oe),n.add(ot),it(U,H,X,W,f+yt,B*7),_(U,H,X+.1,yt,W+.1);const Et=new z(0,0,ut/2+1.8).applyMatrix4(oe);v.push({x:Et.x,z:Et.z,n:D[0]+D.slice(1).toLowerCase()})},vt=(U,H,X,W,yt,wt,It,Pt)=>{k(wt,It,U,f+4,H,X,yt*.68,W),k(wt,It,U,f+4+yt*.68,H,X*.72,yt*.32,W*.72),c.put(Q(X+.6,4.1,W+.6,.15),11773068,U,f+2.05,H).put(Q(X+1,.4,W+1,.1),15722196,U,f+4.1,H).put(Q(X+.4,.5,W+.4,.1),15722196,U,f+4+yt*.68,H);for(let te=0;te<4;te++){const oe=te*Math.PI/2,ve=new _e().makeRotationY(oe).setPosition(U,f,H),ut=(te%2?X:W)/2+.32;for(const S of[-1,0,1])c.put(Q(S?2:2.6,2.9,.16,.05),S?8825269:3819088,S*3.4,1.6,ut,{m:ve,top:S?14478574:7178132,ao:0},"metal");c.put(Q(3.4,.18,1.6,.06),3817544,0,3.3,ut+.8,{m:ve},"metal")}it(U,H,X*.72,W*.72,f+4+yt,Pt),_(U,H,X+.6,yt+4,W+.6)},pt=(()=>{const U=new hi;U.moveTo(-.5,0),U.lineTo(.5,0),U.lineTo(0,.5),U.closePath();const H=new ui(U,{depth:1,bevelEnabled:!1});return H.translate(0,0,-.5),H})(),Mt=(U,H,X,W,yt,wt)=>{const It=new _e().makeRotationY(X).setPosition(U,f,H),Pt=(S,q,st,A,D,ot={},Et="std")=>c.put(S,q,st,A,D,{...ot,m:It},Et),te=16183266;Pt(Q(7.4,.4,6.4,.08),10984586,0,.2,0),Pt(Q(7,5.2,6,.1),W,0,2.9,0),Pt(pt,W,0,5.4,0,{s:[7,5,6]});for(const S of[-1,1])Pt(Q(.22,5.4,6.9,.06),yt,S*1.86,6.68,0,{r:[0,0,S*Math.PI/4]});Pt(Q(.8,1.9,.8,.06),11039834,1.9,7.6,-1.2),Pt(Q(7.14,.16,6.14,.04),te,0,3,0);const oe=(S,q,st,A,D)=>{Pt(Q(A+.26,D+.26,.12,.04),te,S,q,st),Pt(Be(A,D,.14),8825269,S,q,st+.01,{top:14478574,ao:0},"metal"),Pt(Be(.06,D,.17),te,S,q,st),Pt(Be(A,.06,.17),te,S,q,st);for(const ot of[-1,1])Pt(Q(.32,D+.1,.07,.03),yt,S+ot*(A/2+.34),q,st+.03)};for(const S of[-2.2,2.2])oe(S,1.75,3,1.2,1.3),oe(S,4.2,3,1.1,1.2);oe(0,6.6,3,.8,.9),Pt(Q(1.5,2.5,.16,.05),te,0,1.6,3.02),Pt(Q(1.15,2.25,.2,.05),[9192243,3493995,5008180,9069602][wt%4],0,1.52,3.04),Pt(ae(.06,8,6),14264655,.4,1.4,3.18,{},"metal"),Pt(Q(3.4,.36,1.9,.06),13221026,0,.18,3.9),Pt(Q(3.6,.16,2.1,.05),yt,0,3,3.95,{r:[.12,0,0]});for(const S of[-1.5,1.5])Pt(Wt(.09,.09,2.6,10),te,S,1.65,4.7);Pt(Q(1.4,.18,.5,.04),13221026,0,.1,5.05);const ve=Math.abs(Math.cos(X))>.5;_(U,H,ve?7.2:6.2,7.5,ve?6.2:7.2);const ut=new z(0,0,6.2).applyMatrix4(It);v.push({x:ut.x,z:ut.z,n:"House "+wt});for(const S of[-1,1]){const q=new z(S*2.8,0,3.7).applyMatrix4(It);p.push({k:"bush",x:q.x,y:f,z:q.z,s:.8}),Es(c,q.x+h(-.3,.3),f,q.z+.5,.5,9,wt*3+S+2)}},ft=(U,H,X,W)=>{const yt=ke(new Re(X,W));yt.translate(U,0,H),hn(n,yt,"grass",8825682,f+.02)},mt=[15785152,14924182,14276296,15257512,13621460,14395786,15722198];let At=1,lt=0;const St=["T","T","O","T","S","P","S","T","H","D","S","H","H","S","H","W"],Dt=[];St.forEach((U,H)=>{const X=yn[H%4],W=yn[Math.floor(H/4)];if(U==="T"&&(vt(X-5,W-4.5,13,13,24+lt*13%26,["glass","brick","glass","stucco"][lt%4],[15134448,15255726,14082780,15721164][lt%4],H),lt++,Y(X+8.6,W-6,8.4,11,11+h(0,5),1,"brick",mt[H%7]),Y(X-6,W+9,13,7.6,8.5+h(0,5),0,"stucco",mt[(H+2)%7]),p.push({k:"oak",x:X+7,y:f,z:W+7,s:.9}),ho(c,X+9.4,f,W+9.6,0),m.push({x:X+9.4,z:W+9.6,ry:0})),U==="S"&&(Y(X-8,W-8.2,11,9,9+h(0,6),2,"brick",mt[H%7]),Y(X+5.4,W-8.2,13,9,9+h(0,6),2,"stucco",mt[(H+3)%7]),Y(X-7,W+8.2,13,9,9+h(0,6),0,"stucco",mt[(H+1)%7]),Y(X+6.6,W+8.2,11.4,9,9+h(0,6),0,"brick",mt[(H+5)%7])),U==="H"){ft(X,W,28.4,28.4);for(const[yt,wt,It]of[[-7.4,-6.6,Math.PI],[7.4,-6.6,Math.PI],[-7.4,6.6,0],[7.4,6.6,0]])Mt(X+yt,W+wt,It,[15786696,13227724,15123364,14275552,15985368][At%5],[9194040,5201770,6967608,8017480][At%4],At++);p.push({k:"blossom",x:X,y:f,z:W-11,s:.85},{k:"oak",x:X,y:f,z:W+11,s:.8},{k:"oak",x:X-13,y:f,z:W,s:.75},{k:"blossom",x:X+13,y:f,z:W,s:.75}),_(X,W-11,.5,3,.5),_(X,W+11,.5,3,.5),_(X-13,W,.5,3,.5),_(X+13,W,.5,3,.5)}if(U==="O"){ft(X,W,28,28),c.put(Q(18,1,14,.1),14208438,X,f+.5,W-2).put(Q(16,7,11,.12),15327178,X,f+4.4,W-3).put(Q(18.4,.8,14.4,.12),15985368,X,f+8.2,W-2).put(pt,14208438,X,f+8.6,W-2,{s:[18,6,14]});for(let wt=0;wt<6;wt++)c.put(Wt(.42,.5,6.8,18),16183264,X-7.5+wt*3,f+4.4,W+4);for(let wt=0;wt<3;wt++)c.put(Q(10,.3,.7,.05),13616042,X,f+.85-wt*.3,W+5.3+wt*.6);c.put(Q(2,3.6,.3,.06),5914674,X,f+2.8,W+2.6),_(X,W-3,16,9,11),_(X,W-2,18,1,14);for(let wt=0;wt<3;wt++)_(X,W+5.3+wt*.6,10,.98-wt*.3,.7);for(let wt=0;wt<6;wt++)_(X-7.5+wt*3,W+4,.8,7,.8);const yt=co("NOVA LIBRARY","#6a5138",7,.8,"#fff0d2");yt.position.set(X,f+8.2,W+5.24),n.add(yt),Dt.push({n:"Nova Library",x:X+6.6,z:W+9});for(const wt of[-11,11])p.push({k:"oak",x:X+wt,y:f,z:W+9,s:1}),_(X+wt,W+9,.5,3,.5)}if(U==="P"){ft(X,W,29,29);for(const It of[0,1]){const Pt=ke(It?new Re(2.6,29):new Re(29,2.6));Pt.translate(X,0,W),hn(n,Pt,"pave",14733486,f+.03+It*.004,.16)}const yt=ke(new on(5.4,40));yt.translate(X,0,W),hn(n,yt,"pave",14733486,f+.04,.16),c.put(Wt(3.1,3.3,.7,8),14207144,X,f+.35,W);for(let It=0;It<8;It++){const Pt=It/8*6.283+.39;c.put(Wt(.1,.12,3,10),16183266,X+Math.cos(Pt)*2.8,f+2.2,W+Math.sin(Pt)*2.8)}c.put(Ke(3.7,1.7,8),5209990,X,f+4.5,W,{r:[0,.39,0],ao:.3}).put(ae(.2,12,8),14264655,X,f+5.45,W,{},"metal"),_(X,W,5,.7,5),_(X,W+3,2,.35,1.1),c.put(Q(2,.35,1.1,.05),13219988,X,f+.17,W+3.2),Dt.push({n:"Park bandstand",x:X+4.4,z:W+4.4});const wt=new re(ke(new on(4,36)),fr(2976376,8830904,.95,.9));wt.position.set(X+9,f+.06,W-9),n.add(wt),qs.push(wt.material);for(let It=0;It<20;It++){const Pt=It/20*6.283,te=h(.25,.5);c.put(new fi(1,1),10853e3,X+9+Math.cos(Pt)*4.15,f+.06,W-9+Math.sin(Pt)*4.15,{s:[te,te*.6,te],r:[It,It,0]},"rock")}for(let It=0;It<15;It++){const Pt=X+h(-13,13),te=W+h(-13,13);Math.abs(Pt-X)<3||Math.abs(te-W)<3||Math.hypot(Pt-X,te-W)<7||Math.hypot(Pt-X-9,te-W+9)<5.6||(p.push({k:["oak","blossom","pine"][It%3],x:Pt,y:f,z:te,s:h(.8,1.2)}),_(Pt,te,.5,3,.5))}for(const It of[-1,1])for(const Pt of[-1,1])ho(c,X+It*7,f,W+Pt*2,Pt>0?Math.PI:0),m.push({x:X+It*7,z:W+Pt*2,ry:Pt>0?Math.PI:0}),Es(c,X+It*10,f,W+Pt*2.3,1,22,bg++)}if(U==="D"){k("brick",14725258,X-5,f+4.2,W-5,17,4.4,14),c.put(Q(17.3,4.3,14.3,.1),10116932,X-5,f+2.15,W-5).put(Q(17.8,.4,14.8,.1),15722196,X-5,f+8.7,W-5);for(let wt=0;wt<3;wt++){c.put(Q(3.7,3.3,.3,.08),15722196,X-10.4+wt*5.4,f+1.75,W+2.1);for(let It=0;It<7;It++)c.put(Q(3.3,.4,.12,.04),5209990,X-10.4+wt*5.4,f+.35+It*.43,W+2.26)}_(X-5,W-5,17.4,9,14.4);const yt=co("NOVA PARCEL","#2f5c66",9,1.1,"#fff0d2");yt.position.set(X-5,f+4.9,W+2.35),n.add(yt);for(let wt=0;wt<7;wt++){const It=X+5.6+wt%3*1.1,Pt=W-1+Math.floor(wt/3)*1.1,te=.5+wt*37%5*.09;c.put(Q(.85,te,.85,.04),12687976,It,f+te/2,Pt,{r:[0,wt*.3,0]}).put(Q(.87,.02,.16,.005,1),15325616,It,f+te,Pt,{r:[0,wt*.3,0]}),_(It,Pt,.8,te,.8)}c.put(Q(2.4,1.2,2.4,.1),14208438,X+10,f+.6,W+9).put(Q(1.7,9,1.7,.1),12088405,X+10,f+5.5,W+9).put(Q(2.3,2.4,2.3,.12),15722196,X+10,f+11,W+9).put(Ke(1.9,2.4,4),5209990,X+10,f+13.4,W+9,{r:[0,Math.PI/4,0]}),_(X+10,W+9,2.3,12,2.3);for(let wt=0;wt<4;wt++){const It=Sg();It.position.set(X+10+Math.sin(wt*Math.PI/2)*1.17,f+11,W+9+Math.cos(wt*Math.PI/2)*1.17),It.rotation.y=wt*Math.PI/2,n.add(It),Ma.push(It)}Dt.push({n:"Old clock tower",x:X+7.6,z:W+11})}if(U==="W"){ft(X,W,29,29);for(let yt=0;yt<6;yt++)c.put(Wt(1.75-(yt+1)*.17,1.75-yt*.17,2.5,26),yt%2?12077114:16183266,X,f+1.25+yt*2.5,W,{ao:.08});c.put(Wt(1.35,1.1,.4,26),3817544,X,f+15.2,W).put(Wt(.7,.7,1.5,18),16771512,X,f+16.1,W,{glow:!0,ao:0}).put(Ke(1.05,1.1,20),12077114,X,f+17.4,W).put(Q(1.3,2.2,.4,.08),5201770,X,f+1.2,W+1.62),_(X,W,3.2,16,3.2),Dt.push({n:"Lighthouse",x:X+3.4,z:W+3});for(let yt=0;yt<9;yt++){const wt=yt*.7,It=X+Math.cos(wt)*11,Pt=W+Math.sin(wt)*11;p.push({k:yt%2?"pine":"oak",x:It,y:f,z:Pt,s:.9}),_(It,Pt,.5,3,.5)}for(const yt of[-1,1])ho(c,X+yt*5,f,W+7,0),m.push({x:X+yt*5,z:W+7,ry:0})}}),yn.forEach(U=>yn.forEach(H=>{for(const[X,W]of[[-14.4,-14.4],[14.4,-14.4],[-14.4,14.4],[14.4,14.4],[0,-14.6],[0,14.6]])ws(c,U+X,f,H+W,4),g.push([U+X,H+W]),_(U+X,H+W,.25,4,.25);for(const X of[-1,1]){const W=U+X*7,yt=H+14.4;(H>0||X>0)&&(p.push({k:"oak",x:W,y:f,z:yt,s:.62}),c.put(Q(1.3,.1,1.3,.03),8019006,W,f+.02,yt),_(W,yt,.35,3,.35))}c.put(Wt(.16,.2,.6,12),12077114,U-11,f+.3,H-14.6,{},"soft").put(ur(.17,12,6),12077114,U-11,f+.6,H-14.6,{},"soft").put(Wt(.3,.26,.8,14),5008180,U+11,f+.4,H+14.6)}));for(let U=0;U<15;U++){const H=-88+U*12.4+h(-2,2);Math.abs(H+20)<6||p.push({k:"palm",x:H,y:0,z:h(88.5,96),s:h(.95,1.35)})}for(let U=0;U<12;U++){const H=h(-80,84),X=h(96,101);if(Math.abs(H+20)<7)continue;const W=[12077114,5209990,14262858][U%3];c.put(Wt(.04,.04,2.3,8),16183266,H,1.1,X).put(Ke(1.4,.6,10),W,H,2.3,X,{ao:.25}).put(Q(.9,.05,1.9,.02),U%2?15985368:W,H+1.4,.08,X)}c.put(Q(7,.3,46,.05),11043674,-20,.5,112).put(Q(26,.3,24,.05),11043674,-20,.5,146);for(let U=92;U<135;U+=6)for(const H of[-3,3])c.put(Wt(.22,.26,5,10),6967608,-20+H,-2,U);for(let U=0;U<9;U++)for(const[H,X]of[[-32+U*3,135],[-32+U*3,157]])c.put(Wt(.22,.26,5,10),6967608,H,-2,X);for(let U=90;U<134;U+=2.2)for(const H of[-3.4,3.4])c.put(Q(.12,1,.12,.03),16183266,-20+H,1.1,U).put(Q(.09,.09,2.2,.02),16183266,-20+H,1.55,U+1.1);u.push(fs(-20,.3,112,7,.35,46),fs(-20,.3,146,26,.35,24),fs(-20,0,89.2,7,.33,.9)),c.put(Q(7,.33,.9,.04),9071176,-20,.16,89.2);for(let U=95;U<134;U+=9)for(const H of[-3.1,3.1])ws(c,-20+H,.65,U,2.6),g.push([-20+H,U]);const Ot=new ye,Gt=new be,qt=11,Kt=13.5;for(const U of[-1.1,1.1]){Gt.put(Xe(qt,.16,8,72),16183266,0,0,U,{},"metal").put(Xe(qt*.62,.09,6,48),16183266,0,0,U,{},"metal");for(let H=0;H<12;H++)Gt.put(Wt(.06,.06,qt,6),14211806,Math.cos(H/12*6.283)*qt/2,Math.sin(H/12*6.283)*qt/2,U,{r:[0,0,H/12*6.283+Math.PI/2]},"metal");for(let H=0;H<36;H++)Gt.put(ae(.13,8,6),H%3?16769708:16757370,Math.cos(H/36*6.283)*qt,Math.sin(H/36*6.283)*qt,U*1.17,{glow:!0,ao:0})}Gt.put(Wt(.7,.7,3.2,20),12077114,0,0,0,{r:[Math.PI/2,0,0]},"soft"),Gt.build(Ot,e.shadows),Ot.position.set(-20,Kt+.65,146),n.add(Ot);for(const U of[-1.9,1.9])for(const H of[-1,1])c.put(Wt(.18,.24,15.2,10),5209990,-20+H*3.3,7.3,146+U,{r:[0,0,H*.45]},"soft");const $t=[];for(let U=0;U<12;U++){const H=new ye,X=new be,W=[12077114,5209990,14262858][U%3];X.put(Q(1.7,.8,1.6,.18,3),W,0,-1.6,0,{},"soft").put(Q(1.8,.12,1.7,.06),W,0,-.05,0,{},"soft").put(Wt(.05,.05,1.5,6),16183266,0,-.7,0),X.build(H,!1),n.add(H),$t.push(H)}_(-20,146,3,1.2,4.4,.6),Dt.push({n:"Harbor wheel",x:-11,z:138},{n:"Marina view",x:80,z:92},{n:"North garden",x:0,z:-91},{n:"West lookout",x:-91,z:20});for(const U of Dt)c.put(Q(.9,.2,.9,.05),13221026,U.x,(U.z>100?.65:f)+.1,U.z).put(Q(.5,1.1,.5,.08),15129800,U.x,(U.z>100?.65:f)+.7,U.z).put(ae(.24,16,12),14264655,U.x,(U.z>100?.65:f)+1.45,U.z,{},"metal"),_(U.x,U.z,.8,1.4,.8,U.z>100?.65:0);for(let U=0;U<70;U++){const H=U%3,X=H===0?h(-90,90):H===1?h(-95,-88.5):h(88.5,95),W=H===0?h(-96,-88.5):h(-85,82);if(Dt.some(wt=>Math.hypot(wt.x-X,wt.z-W)<3))continue;const yt=h();p.push({k:yt<.4?"pine":yt<.75?"oak":"bush",x:X,y:.04,z:W,s:h(.8,1.35)})}Cn(n,p,e.shadows),ir(n,Math.floor(e.grass*.7),U=>{const H=U(-94,94),X=U(-96,88);if(Math.abs(H)>87||X<-87.5)return[H,.05,X];const W=-20,yt=-20;if(U()<.3){const wt=W+U(-14,14),It=yt+U(-14,14);return Math.abs(wt-W)<1.5||Math.abs(It-yt)<1.5||Math.hypot(wt-W,It-yt)<5.6||Math.hypot(wt-W-9,It-yt+9)<4.6?null:[wt,f,It]}return null}),c.build(n,e.shadows);for(const U of Object.keys(y))if(y[U].length){const H=new re(Ss(y[U]),$[U]);H.castShadow=H.receiveShadow=e.shadows,n.add(H)}const Bt=fr(2778756,8370372,1,.16);{const U=ke(new xs(0,520,64,6)),H=new re(U,Bt);H.position.y=-.45,n.add(H),qs.push(Bt),c.put(Be(196,3,3),10129278,0,-1.6,-96.5).put(Be(3,3,206),10129278,-96.5,-1.6,5).put(Be(3,3,206),10129278,96.5,-1.6,5).build(n,!1);const X=ke(new Re(196,14,1,6)),W=X.attributes.position;for(let yt=0;yt<W.count;yt++)W.setY(yt,.04-Math.max(0,W.getZ(yt)+7)*.12);X.translate(0,0,116),X.computeVertexNormals(),hn(n,X,"sand",14732192,0,.14)}const N=[];for(let U=0;U<5;U++){const H=new ye,X=new be;X.put(Q(1.8,.8,5,.35,3),16183266,0,.1,0,{},"soft").put(Q(1.5,.1,4.2,.04),11043674,0,.5,0).put(Wt(.07,.09,6.4,8),9071176,0,3.6,.3);const W=new hi;W.moveTo(0,0),W.lineTo(2.3,0),W.quadraticCurveTo(1.4,2.6,0,5.2);const yt=new ui(W,{depth:.04,bevelEnabled:!1});X.put(yt,[15985368,13204042,8827060][U%3],0,1.1,.2,{r:[0,Math.PI/2,0],ao:0}),X.build(H,!1),n.add(H),N.push(H)}const Ct=[...Array(8)].map((U,H)=>{const X=Uo(h(-200,200),h(55,85),h(-200,200),h(2,4),H+3);return n.add(X),X}),ht=[[-7,34.5,0,0],[4.4,24,0,1],[24,4.4,Math.PI/2,2],[-44.4,-30,Math.PI,3],[64,35.6,Math.PI/2,4],[-62,75.6,Math.PI/2,5],[35.6,-62,0,6],[-10,84.6,Math.PI/2,7]].map(([U,H,X,W])=>{const yt=uo(W,e.shadows);return yt.position.set(U,0,H),yt.rotation.y=X,n.add(yt),{m:yt,x:U,z:H,a:X,v:0,st:0,i:W}});let dt=null;ht[0].z=38.2,ht[0].a=Math.PI/2;const gt=[...Array(e.shadows?9:6)].map((U,H)=>{const X=uo(H*3+1,e.shadows,!0);return n.add(X),{m:X,cx:yn[(H*5+1)%4],cz:yn[H*3%4],s:h(0,120),v:8,V:h(7,10)}}),Xt=U=>{const yt=4*Math.PI/2,wt=27+yt;U=(U%(4*wt)+4*wt)%(4*wt);const It=Math.floor(U/wt),Pt=U-It*wt;let te,oe,ve;if(Pt<27)te=-17.5,oe=17.5-4-Pt,ve=Math.PI;else{const q=(Pt-27)/yt*Math.PI/2;te=-17.5+4-Math.cos(q)*4,oe=-17.5+4-Math.sin(q)*4,ve=Math.PI-q}const ut=Math.round(Math.cos(It*Math.PI/2)),S=Math.round(Math.sin(It*Math.PI/2));return[te*ut-oe*S,te*S+oe*ut,ve-It*Math.PI/2]};s.net.makeVehicle=U=>uo(U-1,e.shadows);const kt=[...Array(e.shadows?4:0)].map(()=>{const U=new vh(16767392,0,15,1.6);return n.add(U),U}),R=g.map(([U,H])=>{const X=jn(16767392,2.6,.5);return X.position.set(U,H>90?3.5:4.4,H),n.add(X),X}),w=new Set;n.traverse(U=>{const H=U.material;H&&H.isMeshStandardMaterial&&w.add(H)});const Z=[{t:0,top:989754,mid:2438495,bot:1582143,sun:9414880,i:.55,h:.35,n:1},{t:.2,top:1845845,mid:5921408,bot:3818592,sun:10465504,i:.5,h:.4,n:.95},{t:.27,top:5929134,mid:15777688,bot:12101796,sun:16761994,i:1.7,h:.5,n:.35},{t:.36,top:4161470,mid:13229541,bot:10469580,sun:16772299,i:3,h:.6,n:0},{t:.66,top:4159669,mid:13294560,bot:10469580,sun:16770751,i:3,h:.6,n:0},{t:.75,top:4872852,mid:15969916,bot:11569792,sun:16755558,i:2.1,h:.5,n:.4},{t:.82,top:2042968,mid:6969980,bot:3818592,sun:10465504,i:.5,h:.42,n:.95},{t:1,top:989754,mid:2438495,bot:1582143,sun:9414880,i:.55,h:.35,n:1}],_t=new ee,Tt=new ee,G=new z;let j=-1;const tt=()=>{const U=s.net.now()/72e4%1;return U<.76?.27+U/.76*.5:(.77+(U-.76)/.24*.5)%1};function et(U){let H=0;for(;Z[H+1].t<U;)H++;const X=Z[H],W=Z[H+1],yt=(U-X.t)/(W.t-X.t),wt=(oe,ve,ut)=>oe.copy(_t.setHex(ve)).lerp(Tt.setHex(ut),yt);wt(r.u.top.value,X.top,W.top),wt(r.u.mid.value,X.mid,W.mid),wt(r.u.bot.value,X.bot,W.bot),wt(r.u.sc.value,X.sun,W.sun),o.color.copy(r.u.mid.value),l.color.copy(r.u.sc.value),l.intensity=X.i+(W.i-X.i)*yt,a.intensity=X.h+(W.h-X.h)*yt;const It=X.n+(W.n-X.n)*yt;r.u.st.value=It;const Pt=U>.24&&U<.79,te=Pt?(U-.24)/.55*Math.PI:1.1;if(G.set(Math.cos(te),Math.max(.24,Math.sin(te)),.45).normalize(),r.u.sd.value.copy(G),Math.abs(It-j)>.02){j=It;for(const oe of w)oe.envMapIntensity=1-It*.85;for(const oe of Object.values($))oe.emissiveIntensity=It*.9;R.forEach(oe=>{oe.material.opacity=It*.55,oe.visible=It>.05}),qs.forEach(oe=>{oe.uniforms.day.value=1-It*.72})}}const M=new li(t.avatar,t.display);n.add(M.root);const C=new Io(M),L=new No(60);C.pos.set(-20,f,38),C.face=Math.PI,L.yaw=0,L.pitch=.2,L.dist=7;const nt={x:-22,z:25.6};let rt=null,xt=!1,ct=-1,K=0,J=0;const at=new re(new zi(1.5,1.5,14,28,1,!0),new qe({transparent:!0,depthWrite:!1,side:2,vertexShader:"varying float h;void main(){h=uv.y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying float h;void main(){gl_FragColor=vec4(1.,.8,.42,pow(1.-h,2.2)*.62);}"}));at.position.y=7,n.add(at);const Rt=new ye;{const U=new be;U.put(Q(.46,.36,.36,.03),12687976,0,0,0).put(Q(.47,.37,.09,.01,1),15325616,0,0,0),U.build(Rt)}Rt.position.set(0,1.72,-.02),Rt.visible=!1,M.root.add(Rt);const Ft=document.createElement("div");Ft.className="layer",Ft.style.pointerEvents="none",Ft.innerHTML=`<style>.ci{position:absolute;top:10px;left:10px;padding:10px 16px;max-width:290px}.ci b{font-size:15px}.ci p{margin:5px 0 0;font-size:13.5px;line-height:1.4;opacity:.92}.mm{position:absolute;right:10px;top:60px;padding:5px;border-radius:16px}.mm canvas{display:block;width:150px;height:150px;border-radius:12px}.sp{position:absolute;right:18px;bottom:20px;padding:10px 18px;font-weight:800;font-size:24px;font-variant-numeric:tabular-nums;display:none}.sp small{display:block;text-align:right}@media(max-width:640px),(max-height:480px){.mm canvas{width:96px;height:96px}.ci{max-width:200px;padding:8px 12px}.ci p{font-size:12.5px}.sp{bottom:auto;top:170px;right:12px;font-size:18px}}</style><div class="glass ci"><b id="ck"></b><p id="jb"></p></div><div class="obt" style="left:auto"><div class="obr"><button class="btn ghost sm glass" id="cs">Stop job</button><button class="btn ghost sm glass" id="om">${Ce("home",15)} Hub</button></div></div><div class="glass mm"><canvas id="mc" width="300" height="300"></canvas></div><div class="glass sp" id="sp"></div>`,s.ui.appendChild(Ft);const bt=U=>Ft.querySelector("#"+U);bt("om").onclick=()=>s.go("hub"),bt("cs").onclick=()=>{rt=null,Rt.visible=!1};const V=document.createElement("button");V.className="glass prompt",V.style.display="none",s.ui.appendChild(V);let zt=null;V.onclick=()=>zt?.();const Ht=document.createElement("canvas");Ht.width=Ht.height=300;{const U=Ht.getContext("2d"),H=W=>(W+98)/204*300,X=W=>(W+98)/204*300;U.fillStyle="#4f7f96",U.fillRect(0,0,300,300),U.fillStyle="#86a860",U.fillRect(H(-96),X(-96),H(96)-H(-96),300),U.fillStyle="#e4d3aa",U.fillRect(H(-96),X(86),H(96)-H(-96),40),U.fillStyle="#5b6069",U.fillRect(H(-85),X(-85),H(85)-H(-85),H(85)-H(-85)),yn.forEach((W,yt)=>yn.forEach((wt,It)=>{const Pt=St[It*4+yt];U.fillStyle=Pt==="P"||Pt==="W"?"#7ea35a":Pt==="H"?"#a9b77e":"#cfc6b4",U.beginPath(),U.roundRect(H(W-15),X(wt-15),H(30)-H(0),H(30)-H(0),4),U.fill()})),U.fillStyle="#8f8574",d.forEach(W=>{W.max.x-W.min.x>4&&U.fillRect(H(W.min.x),X(W.min.z),H(W.max.x)-H(W.min.x),H(W.max.z)-H(W.min.z))}),U.fillStyle="#a8835a",U.fillRect(H(-23.5),X(89),H(7)-H(0),60)}const se=()=>{const U=bt("mc").getContext("2d"),H=Pt=>(Pt+98)/204*300;U.drawImage(Ht,0,0);const X=(Pt,te,oe,ve)=>{U.fillStyle=oe,U.strokeStyle="#fff",U.lineWidth=2,U.beginPath(),U.arc(H(Math.max(-92,Math.min(100,Pt))),H(Math.max(-92,Math.min(100,te))),ve,0,7),U.fill(),U.stroke()};Dt.forEach(Pt=>{t.city.found.includes(Pt.n)&&X(Pt.x,Pt.z,"#d9a94f",5)}),ht.forEach(Pt=>X(Pt.x,Pt.z,"#"+Fa[Pt.i].toString(16).padStart(6,"0"),4)),s.net.remotes.forEach(Pt=>{!Pt.hidden&&Pt.av.root.visible&&X(Pt.av.root.position.x,Pt.av.root.position.z,"#5fdc9c",6)});const W=rt??nt;X(W.x,W.z,"#ffb347",9);const yt=H(Math.max(-94,Math.min(102,C.pos.x))),wt=H(Math.max(-94,Math.min(102,C.pos.z))),It=dt?dt.a:C.face;U.save(),U.translate(yt,wt),U.rotate(-It+Math.PI),U.fillStyle="#2f7bff",U.strokeStyle="#fff",U.lineWidth=3,U.beginPath(),U.moveTo(0,-13),U.lineTo(9,9),U.lineTo(0,4),U.lineTo(-9,9),U.closePath(),U.fill(),U.stroke(),U.restore()},Jt=()=>{const U=v.filter(W=>Math.hypot(W.x-nt.x,W.z-nt.z)>42),H=U[Math.floor(Math.random()*U.length)],X=Math.abs(H.x-nt.x)+Math.abs(H.z-nt.z);rt={...H,end:K+X/7+22,pay:Math.round(14+X*.12)},Rt.visible=!0,Se.check(),s.toast("Parcel for "+H.n+". Follow the golden light.")},ge=()=>{const U=rt,H=K<U.end,X=U.pay+(H?12:0);rt=null,Rt.visible=!1,t.city.jobs++,t.missions.jobs++;const W=bs(18,X);t.city.jobs===1&&Li("First delivery"),t.city.jobs===25&&Li("Parcel pro"),gn.cash(),s.toast(`Delivered${H?" on time":""}! +${X} credits`+(W?". Level up!":"")),C.emote="cheer"};function ie(){const U=C.pos;if(ct>=0)return["Leave the wheel",()=>{ct=-1,C.locked=!1,C.teleport(new z(-20,.7,138)),L.snap()}];if(dt)return Math.abs(dt.v)<3?["Get out",()=>{const H=dt;dt=null,Hs(!1),H.v=0;for(const X of[1.7,-1.7]){const W=H.x+Math.cos(H.a)*X,yt=H.z-Math.sin(H.a)*X;if(!d.some(wt=>W>wt.min.x-.4&&W<wt.max.x+.4&&yt>wt.min.z-.4&&yt<wt.max.z+.4)){C.pos.set(W,fe(W,yt),yt);break}}C.vel.set(0,0,0),C.face=H.a}]:null;if(xt)return["Stand up",()=>{xt=!1,C.locked=!1,C.emote=null}];if(!rt&&Math.hypot(nt.x-U.x,nt.z-U.z)<3)return["Take a parcel",Jt];for(const H of ht)if(Math.hypot(H.x-U.x,H.z-U.z)<2.9)return["Drive",()=>{dt=H,gn.door(),Hs(!0,0),xt=!1}];if(Math.hypot(-20-U.x,139-U.z)<4&&U.z>130)return["Ride the harbor wheel",()=>{let H=0,X=1e9;$t.forEach((W,yt)=>{W.position.y<X&&(X=W.position.y,H=yt)}),ct=H,C.locked=!0,Se.check()}];for(const H of m)if(Math.hypot(H.x-U.x,H.z-U.z)<1.6)return["Sit down",()=>{xt=!0,C.locked=!0,C.vel.set(0,0,0),C.pos.set(H.x,f+.12,H.z),C.face=H.ry}];return null}const fe=(U,H)=>{for(const X of yn)if(Math.abs(U-X)<ls+.15){for(const W of yn)if(Math.abs(H-W)<ls+.15)return f}return H>Xs+5?-.12*(H-Xs-5)+.04:.02},Qt=(U,H,X,W)=>{for(const yt of d){if(yt.min.y>1)continue;const wt=Math.max(yt.min.x,Math.min(U,yt.max.x)),It=Math.max(yt.min.z,Math.min(H,yt.max.z)),Pt=U-wt,te=H-It,oe=Math.hypot(Pt,te);if(oe<W)return oe<.001?[0,W]:[Pt/oe*(W-oe),te/oe*(W-oe)]}for(const yt of[...ht.filter(wt=>wt!==X),...gt.map(wt=>({x:wt.m.position.x,z:wt.m.position.z,a:wt.m.rotation.y}))])for(const wt of[-1,1]){const It=U-yt.x-Math.sin(yt.a)*wt,Pt=H-yt.z-Math.cos(yt.a)*wt,te=Math.hypot(It,Pt);if(te<W+.9&&te>.001)return[It/te*(W+.9-te),Pt/te*(W+.9-te)]}return null};function he(U){K+=U,_r(K),r.u.uT.value=K,qs.forEach(ut=>{ut.uniforms.uT.value=K});const H=window.__day??tt();et(H);const X=s.net.now()/1e3*.105%6.28318;Ot.rotation.z=X,$t.forEach((ut,S)=>{const q=X+S/12*6.28318;ut.position.set(-20+Math.cos(q)*qt,Kt+.65+Math.sin(q)*qt,146)}),Ma.forEach(ut=>{const S=H*24;ut.children[0].rotation.z=-(S%1)*6.283,ut.children[1].rotation.z=-(S/12)*6.283}),N.forEach((ut,S)=>{const q=K*.02+S*1.3;ut.position.set(Math.sin(q)*(125+S*16)+30,-.5+Math.sin(K+S)*.12,150+Math.cos(q)*28+S*9),S===0&&(ut.position.z+=30),ut.rotation.set(Math.sin(K*.8+S)*.04,q+Math.PI/2,Math.sin(K*.6+S)*.06)}),Ct.forEach((ut,S)=>{ut.position.x+=U*(1+S*.1),ut.position.x>240&&(ut.position.x=-240)});for(const ut of gt){const[S,q,st]=Xt(ut.s),A=ut.cx+S,D=ut.cz+q,ot=Math.sin(st),Et=Math.cos(st);let Nt=!1;const Yt=(Zt,jt,Lt)=>{const ne=Zt-A,de=jt-D,xe=ne*ot+de*Et,He=Math.abs(ne*Et-de*ot);xe>0&&xe<7.5&&He<Lt&&(Nt=!0)};dt||Yt(C.pos.x,C.pos.z,1.6);for(const Zt of ht)Yt(Zt.x,Zt.z,1.9);for(const Zt of gt)Zt!==ut&&Yt(Zt.m.position.x,Zt.m.position.z,1.7);s.net.remotes.forEach(Zt=>Yt(Zt.av.root.position.x,Zt.av.root.position.z,1.6)),ut.v+=((Nt?0:ut.V)-ut.v)*Math.min(1,U*(Nt?7:1.5)),ut.s+=ut.v*U,ut.m.position.set(A,0,D),ut.m.rotation.y=st,za(ut.m,ut.v,U)}const W=s.input.axis(),yt=s.input.takeJump();if(ct>=0){const ut=$t[ct].position;C.pos.set(ut.x,ut.y-1.75,ut.z),C.state="sit",M.root.position.copy(C.pos),M.root.rotation.y=C.face=Math.PI,M.update(U,"sit")}else if(dt){const ut=dt,S=Math.abs(ut.x)>86||ut.z>86||ut.z<-86,q=S?11:23,st=-W.z;ut.v+=(st>0?st*13*(1-Math.max(0,ut.v)/q):st*(ut.v>.5?26:9))*U,st||(ut.v-=ut.v*U*.9),(yt||s.input.holdJump)&&(ut.v-=ut.v*U*3.5),ut.v=Math.max(-7,Math.min(q,ut.v)),ut.st+=(-W.x-ut.st)*Math.min(1,U*7),ut.a+=ut.st*Math.min(1,Math.abs(ut.v)/5)*Math.sign(ut.v||1)*U*(2.3-Math.min(1.1,Math.abs(ut.v)/20)),ut.x+=Math.sin(ut.a)*ut.v*U,ut.z+=Math.cos(ut.a)*ut.v*U;for(const D of[1.15,-1.15]){const ot=Qt(ut.x+Math.sin(ut.a)*D,ut.z+Math.cos(ut.a)*D,ut,.95);ot&&(ut.x+=ot[0],ut.z+=ot[1],Math.abs(ut.v)>6&&gn.hit(),ut.v*=-.22)}ut.x=Math.max(-93,Math.min(93,ut.x)),ut.z=Math.max(-93,Math.min(Xs,ut.z));const A=fe(ut.x,ut.z);if(ut.m.position.set(ut.x,ut.m.position.y+(A-ut.m.position.y)*Math.min(1,U*12),ut.z),ut.m.rotation.set(-ut.v*.0012*st,ut.a,ut.st*ut.v*.0028),za(ut.m,ut.v,U,ut.st),Hs(!0,Math.min(1,Math.abs(ut.v)/23)),C.pos.set(ut.x,ut.m.position.y,ut.z),C.face=ut.a,C.state="drive",M.root.position.copy(C.pos),M.root.rotation.copy(ut.m.rotation),M.update(U,"drive"),!(!L.idle||L.idle<1.2)){if(Math.abs(ut.v)>1.5){let D=ut.a+Math.PI-L.yaw;D=Math.atan2(Math.sin(D),Math.cos(D)),L.yaw+=D*Math.min(1,U*2.6)}}}else if(xt)W.x||W.z||yt?(xt=!1,C.locked=!1):(C.state="sit",M.root.position.copy(C.pos),M.root.rotation.y=C.face,M.update(U,"sit"));else{C.step(U,W.x,W.z,L.yaw,yt,u,(S,q)=>q>86&&Math.abs(S+20)<13.2&&C.pos.y>.45&&(Math.abs(S+20)<3.6||q>134)?null:fe(S,q));for(const S of ht){const q=st=>{const A=C.pos.x-S.x-Math.sin(S.a)*st,D=C.pos.z-S.z-Math.cos(S.a)*st,ot=Math.hypot(A,D);ot<1.2&&ot>.001&&C.pos.y<1.2&&(C.pos.x+=A/ot*(1.2-ot),C.pos.z+=D/ot*(1.2-ot))};q(-1.1),q(0),q(1.1)}const ut=Math.abs(C.pos.x+20)<3.5||C.pos.z>133.5&&Math.abs(C.pos.x+20)<12.8;C.pos.x=Math.max(-94,Math.min(94,C.pos.x)),C.pos.z=Math.max(-94,Math.min(ut?157.6:Xs+9,C.pos.z)),C.pos.z>Xs+9&&C.pos.y>.4&&(C.pos.x=C.pos.z<134?Math.max(-23.2,Math.min(-16.8,C.pos.x)):Math.max(-32.6,Math.min(-7.4,C.pos.x)))}dt||Hs(!1),Rt.position.y=dt?1.3:1.98;for(const ut of Dt)!t.city.found.includes(ut.n)&&Math.hypot(ut.x-C.pos.x,ut.z-C.pos.z)<3.6&&(t.city.found.push(ut.n),bs(25,20),t.city.found.length===Dt.length&&Li("City explorer"),Qe(),Se.star(),s.toast(`Landmark found: ${ut.n} (${t.city.found.length} of ${Dt.length}). +20 credits`));const wt=rt??nt;if(at.position.x=wt.x,at.position.z=wt.z,at.visible=!!rt||Math.hypot(nt.x-C.pos.x,nt.z-C.pos.z)>2,rt&&Math.hypot(rt.x-C.pos.x,rt.z-C.pos.z)<(dt?4.6:2.4)&&ge(),kt.length&&j>.05&&(J-=U,J<0)){J=.4;const ut=g.map((S,q)=>[Math.hypot(S[0]-C.pos.x,S[1]-C.pos.z),q]).sort((S,q)=>S[0]-q[0]);kt.forEach((S,q)=>{const st=g[ut[q][1]];S.position.set(st[0],4.2,st[1])})}kt.forEach(ut=>{ut.intensity=j*26});const It=ie();if(zt=It?It[1]:null,V.style.display=It?"":"none",It){const ut=(s.input.touch?"":"E  ")+It[0];V.textContent!==ut&&(V.textContent=ut)}s.input.setUseVisible(!!It),s.input.takeUse()&&zt&&zt();const Pt=H*24,te=Math.floor(Pt),oe=`${te%12||12}:${String(Math.floor(Pt%1*60/10)*10).padStart(2,"0")} ${te<12?"AM":"PM"}`,ve=s.net.status==="online"?`, ${s.net.remotes.size+1} here`:"";bt("ck").textContent=`Nova City, ${oe}${ve}`,bt("jb").textContent=rt?`Parcel for ${rt.n}: ${Math.round(Math.hypot(rt.x-C.pos.x,rt.z-C.pos.z))} m away. ${K<rt.end?Math.ceil(rt.end-K)+" s left for the bonus":"The bonus time is over, but you still get paid"}`:`Take a parcel at Nova Parcel, or explore. Landmarks ${t.city.found.length} of ${Dt.length}`,bt("cs").style.display=rt?"":"none",bt("sp").style.display=dt?"block":"none",dt&&(bt("sp").innerHTML=Math.round(Math.abs(dt.v)*2.24)+"<small>MPH</small>"),Math.floor(K*8)!==Math.floor((K-U)*8)&&se(),L.update(U,s.input,C.pos.x,C.pos.y+(dt?1.5:1.35),C.pos.z,ct>=0?[]:d,dt?6:3,dt?16:13),M.body.visible=!L.near,l.position.copy(G).multiplyScalar(80).add(C.pos),l.target.position.copy(C.pos)}return{scene:n,camera:L.cam,room:"city",avatar:M,update:he,dbg:{light:et,player:C,cars:ht,rig:L,depot:nt,start:Jt,get job(){return rt},get drive(){return dt},lm:Dt},self(){const U=C.teleported;return C.teleported=!1,{x:C.pos.x,y:C.pos.y,z:C.pos.z,f:C.face,a:C.state,v:dt?dt.i+1:0,tp:U}},exit(){Hs(!1),s.net.makeVehicle=null;for(const U of[...Object.values(ul),...w])U.isMeshStandardMaterial&&(U.envMapIntensity=1);Ft.remove(),V.remove(),s.input.setUseVisible(!1),qs.length=0,Ma.length=0,Qe()}}}const qs=[],Ma=[];let bg=900;function Sg(){const s=new re(new on(.95,32),new Ue({map:Zn(256,256,e=>{e.fillStyle="#fbf5e6",e.fillRect(0,0,256,256),e.strokeStyle="#3a3a40",e.lineWidth=10,e.beginPath(),e.arc(128,128,118,0,7),e.stroke();for(let n=0;n<12;n++){const i=n/12*6.283;e.lineWidth=n%3?6:12,e.beginPath(),e.moveTo(128+Math.cos(i)*92,128+Math.sin(i)*92),e.lineTo(128+Math.cos(i)*108,128+Math.sin(i)*108),e.stroke()}}),roughness:.6})),t=(e,n)=>{const i=new Re(e,n);return i.translate(0,n/2-.08,.02),new re(i,new Sn({color:2763312}))};return s.add(t(.05,.78),t(.08,.52)),s}const Oe=32,Xn=16,$s=2600,Ys=[15985368,14272419,13209438,10120008,5914674,12077114,14262858,8825682,5008180,8827060,4161423,3493995,13204102,9071242,10133672,3817544],ba=(s=1)=>()=>[[0,0,0,1,s,1]],Bc=s=>[0,1,2].map(t=>{const e=1-t/3,n=t/6,[i,r]=[[0,-n],[-n,0],[0,n],[n,0]][s];return[i,t/3,r,s%2?e:1,1/3,s%2?1:e]}),wg=()=>[],Eg=()=>{const s=new hi;s.moveTo(-.5,0),s.lineTo(.5,0),s.lineTo(-.5,1),s.closePath();const t=new ui(s,{depth:1,bevelEnabled:!1});return t.translate(0,0,-.5),t.rotateY(-Math.PI/2),t},oi=[{n:"Block",parts:()=>[[Q(1,1,1,.035,1),null,0,.5,0]],sol:ba()},{n:"Half block",parts:()=>[[Q(1,.5,1,.035,1),null,0,.25,0]],sol:ba(.5)},{n:"Stairs",parts:()=>[0,1,2].map(s=>[Be(1,1/3,1-s/3),null,0,1/6+s/3,-s/6]),sol:Bc},{n:"Roof",parts:()=>[[Eg(),null,0,0,0]],sol:Bc},{n:"Pillar",parts:()=>[[Wt(.2,.2,1,14),null,0,.5,0],[Q(.54,.13,.54,.03,1),null,0,.065,0],[Q(.54,.13,.54,.03,1),null,0,.935,0]],sol:()=>[[0,0,0,.5,1,.5]]},{n:"Window",parts:()=>[[Q(1,.14,.24,.03,1),null,0,.07,0],[Q(1,.14,.24,.03,1),null,0,.93,0],[Q(.12,.8,.22,.03,1),null,-.44,.5,0],[Q(.12,.8,.22,.03,1),null,.44,.5,0],[Be(.05,.74,.09),null,0,.5,0],[Be(.78,.74,.04),12180708,0,.5,0]],sol:s=>[[0,0,0,s%2?.24:1,1,s%2?1:.24]]},{n:"Fence",parts:()=>[[Q(1,.1,.06,.02,1),null,0,.3,0],[Q(1,.1,.06,.02,1),null,0,.62,0],...[-.375,-.125,.125,.375].map(s=>[Q(.13,.86,.08,.03,1),null,s,.43,0])],sol:s=>[[0,0,0,s%2?.16:1,.95,s%2?1:.16]]},{n:"Lamp",parts:()=>[[Wt(.13,.17,.12,10),3817544,0,.06,0],[Wt(.035,.045,.62,8),3817544,0,.4,0],[Ke(.19,.13,10),null,0,.94,0]],sol:()=>[[0,0,0,.3,1,.3]],glow:!0},{n:"Tree",parts:()=>[[Wt(.08,.12,.5,7),8018494,0,.25,0],[new fi(.44,2),null,0,.8,0],[new fi(.28,2),null,.2,1.16,.05]],sol:()=>[[0,0,0,.35,1,.35]]},{n:"Flowers",parts:()=>[[Q(.92,.16,.92,.04,1),8018494,0,.08,0],...[...Array(9)].flatMap((s,t)=>{const e=-.28+t%3*.28,n=-.28+Math.floor(t/3)*.28,i=.2+t*7%4*.05;return[[Wt(.012,.014,i,4),5933626,e,.16+i/2,n],[ae(.085,7,5),t%4===3?16183266:null,e,.16+i,n]]})],sol:wg},{n:"Table",parts:()=>[[Q(.98,.1,.98,.03,1),null,0,.7,0],...[[-.38,-.38],[.38,-.38],[-.38,.38],[.38,.38]].map(([s,t])=>[Be(.09,.66,.09),null,s,.33,t])],sol:ba(.75)},{n:"Chair",parts:()=>[[Q(.6,.1,.6,.03,1),null,0,.42,0],[Q(.6,.6,.09,.03,1),null,0,.74,-.26],...[[-.24,-.24],[.24,-.24],[-.24,.24],[.24,.24]].map(([s,t])=>[Be(.07,.4,.07),null,s,.2,t])],sol:()=>[[0,0,0,.6,.45,.6]]},{n:"Barrel",parts:()=>[[Wt(.36,.33,.44,16),null,0,.68,0],[Wt(.33,.36,.44,16),null,0,.24,0],[Xe(.355,.03,6,20),4869717,0,.3,0,[Math.PI/2,0,0]],[Xe(.355,.03,6,20),4869717,0,.64,0,[Math.PI/2,0,0]]],sol:()=>[[0,0,0,.7,.9,.7]]}];function ro(s,t){const e=s.filter(n=>n[1]===null===t).map(([n,i,r,o,a,l])=>{const c=n.index?n.toNonIndexed():n.clone();for(const p of Object.keys(c.attributes))p!=="position"&&p!=="normal"&&c.deleteAttribute(p);l&&c.rotateX(l[0]),c.translate(r,o,a);const h=new ee(i??16777215),u=c.attributes.position.count,d=new Float32Array(u*3);for(let p=0;p<u;p++){const g=.86+.14*Math.min(1,c.attributes.position.getY(p)*2);d.set([h.r*g,h.g*g,h.b*g],p*3)}return c.setAttribute("color",new Ie(d,3)),c});return e.length?Ss(e):null}const js=(s,t,e)=>s+t*Oe+e*Oe*Xn;function kc(){const s=[],t=(o,a,l,c,h,u=0)=>s.push([o,a,l,{t:c,c:h,r:u}]);for(let o=0;o<9;o++)for(let a=0;a<7;a++){const l=o===0||a===0||o===8||a===6;for(let c=0;c<3;c++){if(!l)continue;const h=(o===0||o===8)&&(a===0||a===6),u=a===6&&o===4&&c<2,d=c===1&&!h&&(a===0||a===6?o%3===1&&o!==4:a%2===1&&a!==0);u||(d?t(11+o,c,11+a,5,0,o===0||o===8?1:0):t(11+o,c,11+a,0,h?3:1))}}for(let o=0;o<4;o++)for(let a=-1;a<=9;a++)if(o<3){if(t(11+a,3+o,11+o,3,5,2),t(11+a,3+o,17-o,3,5,0),a===0||a===8)for(let l=o+1;l<6-o;l++)t(11+a,3+o,11+l,0,1)}else t(11+a,6,14,1,5);for(let o=0;o<15;o++)o>5&&o<9||t(8+o,0,23,6,0);for(let o=9;o<23;o++)t(8,0,o,6,0,1),t(22,0,o,6,0,1);for(const o of[12,13,17,18])t(o,0,18,9,o%2?12:6);return t(14,0,19,7,6),t(16,0,19,7,6),t(10,0,20,8,7),t(20,0,20,8,7),t(13,0,13,10,3),t(13,0,14,11,3,2),t(17,0,13,12,3),s.filter(o=>o[0]>=0&&o[0]<Oe)}function Tg(s){const t=me,e=s.gfx(),n=new Di,i={top:4884159,mid:13229541,bot:14674150,sun:[.55,.5,.5],sunCol:16770751,cloud:.7},r=new Qn(i);n.add(r.mesh),n.environment=vr(s.renderer,i),n.fog=new Fi(13229541,70,300),n.add(new _s(14872310,8028256,.6)),xr(n,[.5,.75,.55],16772296,3,e.shadows,28);const o=Dn(n,29,20,8,9417564);o.position.y=-.03;const a=en(55),l=[];for(let M=0;M<46;M++){const C=a(0,6.283),L=a(23.6,27.6);l.push({k:["oak","pine","blossom","bush"][M%4],x:Math.sin(C)*L,y:0,z:Math.cos(C)*L,s:a(.8,1.3)})}Cn(n,l,e.shadows);for(let M=0;M<10;M++){const C=a(0,6.28),L=a(50,130);n.add(Uo(Math.sin(C)*L,a(-24,-8),Math.cos(C)*L,a(1.5,3),M+1))}for(let M=0;M<5;M++){const C=M*1.3+.4,L=Dn(n,a(5,9),9,M+31);L.position.set(Math.sin(C)*a(60,90),a(-12,6),Math.cos(C)*a(60,90)),Cn(L,[...Array(6)].map((nt,rt)=>({k:rt%2?"pine":"oak",x:a(-4,4),y:0,z:a(-4,4),s:a(.9,1.4)})),!1)}const c=new zm(Oe,Oe,16777215,16777215);c.material.transparent=!0,c.material.opacity=.2,c.position.y=.012,n.add(c);const h=Dh("stone").clone();h.needsUpdate=!0;const u=new Ue({vertexColors:!0,roughness:.78}),d=new Sn({color:16770222,toneMapped:!1}),p=oi.map(M=>{const C=M.parts(),L=ct=>{if(!ct)return null;const K=new rr(ct,u,$s);return K.count=0,K.castShadow=K.receiveShadow=e.shadows,K.frustumCulled=!1,n.add(K),K},nt=L(ro(C,!0)),rt=L(ro(C,!1));let xt=null;if(M.glow){const ct=ae(.13,12,9).clone();ct.translate(0,.8,0),xt=new rr(ct,d,$s),xt.count=0,xt.frustumCulled=!1,n.add(xt)}return{a:nt,b:rt,l:xt}}),g=new Map,v=M=>M-Oe/2+.5,m=new _e,f=new ee,_=(M,C,L)=>g.get(js(M,C,L));let x=!0;function b(){x=!1;const M=oi.map(()=>0);g.forEach((C,L)=>{const nt=L%Oe,rt=Math.floor(L/Oe)%Xn,xt=Math.floor(L/(Oe*Xn)),ct=p[C.t],K=M[C.t]++;m.makeRotationY(C.r*Math.PI/2).setPosition(v(nt),rt,v(xt)),ct.a&&(ct.a.setMatrixAt(K,m),ct.a.setColorAt(K,f.setHex(Ys[C.c]))),ct.b?.setMatrixAt(K,m),ct.b?.setColorAt(K,f.setHex(16777215)),ct.l?.setMatrixAt(K,m)}),p.forEach((C,L)=>{for(const nt of[C.a,C.b,C.l])nt&&(nt.count=M[L],nt.instanceMatrix.needsUpdate=!0,nt.instanceColor&&(nt.instanceColor.needsUpdate=!0))}),mt("cn").textContent=`${g.size} pieces`}const O=[],T=[],P=M=>{M.length&&(M.forEach(([C,,L])=>L?g.set(C,L):g.delete(C)),O.push(M),O.length>200&&O.shift(),T.length=0,x=!0,B=!1)},F=(M,C,L)=>{const nt=M.pop();nt&&(nt.forEach(([rt,xt,ct])=>{const K=L?xt:ct;K?g.set(rt,K):g.delete(rt)}),C.push(nt),x=!0,B=!1,gn.erase())};let y="place",E=0,$=1,k=0,it=0,I=!1,B=!0,Y=0;const vt=()=>JSON.stringify([...g].map(([M,C])=>[M,C.t,C.c,C.r])),pt=M=>{if(g.clear(),O.length=T.length=0,M)try{for(const[C,L,nt,rt]of JSON.parse(M))C>=0&&C<Oe*Oe*Xn&&oi[L]&&Ys[nt]!==void 0&&g.size<$s&&g.set(C,{t:L,c:nt,r:rt&3})}catch{s.toast("That save could not be read")}x=!0,B=!0},Mt=()=>{t.builds[it]=vt(),Qe(),B=!0,g.size>=25&&Li("Builder")},ft=document.createElement("div");ft.className="layer",ft.style.pointerEvents="none",ft.innerHTML=`<style>.bt{position:absolute;top:10px;left:10px;right:10px;display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;pointer-events:none}.bt>div{pointer-events:auto;display:flex;gap:5px;padding:6px;align-items:center;border-radius:15px}.bt button{padding:9px 13px;border-radius:10px;background:transparent;font-weight:700;font-size:13.5px;display:flex;gap:7px;align-items:center}.bt button:hover{background:rgba(95,150,255,.24)}.bt button.on{background:linear-gradient(135deg,var(--blue),var(--violet))}.bb{position:absolute;left:50%;bottom:12px;transform:translateX(-50%);max-width:97vw;padding:9px;pointer-events:auto}.bp{display:flex;gap:5px;overflow-x:auto;padding-bottom:7px;scrollbar-width:thin}.bp button{flex:0 0 auto;width:68px;padding:4px 2px 6px;border-radius:12px;background:rgba(255,255,255,.07);border:2px solid transparent;font-size:11.5px;font-weight:700}.bp button.on{border-color:var(--cyan);background:rgba(95,232,255,.16)}.bp img{width:46px;height:46px;display:block;margin:0 auto}.bc{display:flex;gap:5px;overflow-x:auto;padding:3px 2px}.bc i{flex:0 0 auto;width:27px;height:27px;border-radius:8px;border:2px solid rgba(255,255,255,.25);cursor:pointer}.bc i.on{border-color:#fff;box-shadow:0 0 0 2px var(--blue)}.wk .bb,.wk .ed1{display:none!important}@media(max-width:760px){.bt button span{display:none}.bt button{padding:9px}.bp button{width:58px}.bp img{width:38px;height:38px}}</style>
  <div class="bt"><div class="glass ed1"><button data-t="place">${Ce("cube",18)}<span>Place</span></button><button data-t="erase">${Ce("erase",18)}<span>Erase</span></button><button data-t="paint">${Ce("paint",18)}<span>Paint</span></button><button id="ro">${Ce("rotate",18)}<span>Rotate</span></button><button id="ud" aria-label="Undo">${Ce("undo",18)}</button><button id="rd" aria-label="Redo">${Ce("redo",18)}</button></div><div class="glass"><span id="cn" style="font-size:13px;opacity:.8;padding:0 6px"></span><button class="ed1" id="sl">${Ce("save",18)}<span>Saves</span></button><button id="wk">${Ce("walk",18)}<span id="wt">Walk inside</span></button><button id="om">${Ce("home",18)}<span>Hub</span></button></div></div><div class="glass bb"><div class="bp" id="bp"></div><div class="bc" id="bc"></div></div><div id="dl"></div>`,s.ui.appendChild(ft);const mt=M=>ft.querySelector("#"+M),At=(()=>{const M=document.createElement("canvas");M.width=M.height=92;const C=new $a({canvas:M,alpha:!0,antialias:!0,preserveDrawingBuffer:!0}),L=new Di,nt=new un(30,1,.1,20);nt.position.set(1.9,1.8,2.5),nt.lookAt(0,.48,0),L.add(new _s(16777215,10132112,2));const rt=new rl(16777215,2.4);rt.position.set(2,4,3),L.add(rt);const xt=oi.map((ct,K)=>{const J=new ye,at=ct.parts();for(const Rt of[!0,!1]){const Ft=ro(at,Rt);Ft&&J.add(new re(Ft,new Ue({vertexColors:!0,color:Rt?Ys[[1,1,2,5,0,0,0,6,7,12,3,3,3][K]]:16777215})))}if(ct.glow){const Rt=new re(ae(.13,12,9),new Sn({color:16770222}));Rt.position.y=.8,J.add(Rt)}return K===8&&J.scale.setScalar(.8),L.add(J),C.render(L,nt),L.remove(J),M.toDataURL()});return C.dispose(),C.forceContextLoss(),xt})(),lt=()=>{ft.querySelectorAll("[data-t]").forEach(M=>M.classList.toggle("on",M.dataset.t===y)),ft.querySelectorAll(".bp button").forEach((M,C)=>M.classList.toggle("on",C===E&&y==="place")),ft.querySelectorAll(".bc i").forEach((M,C)=>M.classList.toggle("on",C===$))};mt("bp").innerHTML=oi.map((M,C)=>`<button data-p="${C}"><img src="${At[C]}" alt="">${M.n}</button>`).join(""),mt("bc").innerHTML=Ys.map(M=>`<i style="background:#${M.toString(16).padStart(6,"0")}"></i>`).join(""),ft.querySelectorAll("[data-t]").forEach(M=>M.onclick=()=>{y=M.dataset.t,lt(),Se.click()}),ft.querySelectorAll("[data-p]").forEach(M=>M.onclick=()=>{E=+M.dataset.p,y="place",lt(),Se.click()}),ft.querySelectorAll(".bc i").forEach((M,C)=>M.onclick=()=>{$=C,lt()}),mt("ro").onclick=()=>{k=k+1&3,Se.click()},mt("ud").onclick=()=>F(O,T,!0),mt("rd").onclick=()=>F(T,O,!1),mt("om").onclick=()=>{B||Mt(),s.go("hub")},lt();function St(){const M=mt("dl");M.innerHTML='<div class="layer result" style="pointer-events:auto"><div class="glass"><h2 style="font-size:21px;margin-bottom:14px">Your builds</h2><div id="ls"></div><div class="rb" style="margin-top:14px"><button class="btn ghost" id="em">Clear island</button><button class="btn ghost" id="ct">Load cottage</button><button class="btn" id="cx">Close</button></div><p style="margin-top:12px;font-size:12.5px">Builds are saved in this browser. Sharing builds with other players will come only together with a review step.</p></div></div>';const C=M.querySelector("#ls");for(let L=0;L<3;L++){const nt=t.builds[L],rt=nt?JSON.parse(nt).length:0,xt=document.createElement("div");xt.style.cssText="display:flex;gap:7px;align-items:center;margin-bottom:8px;text-align:left",xt.innerHTML=`<b style="flex:1">Slot ${L+1}<br><span style="font-weight:500;font-size:13px;opacity:.75">${nt?rt+" pieces":"Empty"}${L===it?", open now":""}</span></b><button class="btn ghost sm">Save here</button><button class="btn sm" ${nt?"":"disabled"}>Open</button>`;const[ct,K]=xt.querySelectorAll("button");ct.onclick=()=>{it=L,Mt(),s.toast("Saved to slot "+(L+1)),Se.check(),St()},K.onclick=()=>{it=L,pt(t.builds[L]),M.innerHTML=""},C.appendChild(xt)}M.querySelector("#cx").onclick=()=>{M.innerHTML=""},M.querySelector("#em").onclick=()=>{P([...g].map(([L,nt])=>[L,nt,void 0])),M.innerHTML="",s.toast("Island cleared. Undo brings it back.")},M.querySelector("#ct").onclick=()=>{const L=new Map;g.forEach((nt,rt)=>L.set(rt,[rt,nt,void 0])),kc().forEach(([nt,rt,xt,ct])=>{const K=js(nt,rt,xt);L.set(K,[K,g.get(K),ct])}),P([...L.values()]),M.innerHTML=""}}mt("sl").onclick=St;const Dt=new Fm,Ot=new Ut(9,9);let Gt=!1;function qt(){Dt.setFromCamera(Ot,_t.cam);const M=Dt.ray.origin,C=Dt.ray.direction;let L=null;for(let nt=0;nt<90;nt+=.04){const rt=Math.floor(M.x+C.x*nt+Oe/2),xt=M.y+C.y*nt,ct=Math.floor(xt),K=Math.floor(M.z+C.z*nt+Oe/2);if(xt<0)return rt<0||K<0||rt>=Oe||K>=Oe?null:{c:[rt,0,K],p:L&&L[1]===0&&!_(...L)&&Math.abs(L[0]-rt)+Math.abs(L[2]-K)<2?L:[rt,0,K],g:!0};if(rt<0||K<0||ct<0||rt>=Oe||K>=Oe||ct>=Xn)continue;const J=_(rt,ct,K);if(J&&(oi[J.t].sol(J.r).some(at=>{const Rt=M.x+C.x*nt-v(rt),Ft=xt-ct,bt=M.z+C.z*nt-v(K);return Math.abs(Rt-at[0])<at[3]/2+.03&&Ft<at[1]+at[4]+.03&&Ft>=at[1]-.03&&Math.abs(bt-at[2])<at[5]/2+.03})||J.t===9&&xt-ct<.45))return{c:[rt,ct,K],p:L??[rt,ct+1,K],g:!1};L=[rt,ct,K]}return null}const Kt=new re(new Un(1,1,1),new Sn({transparent:!0,opacity:.55,depthWrite:!1}));Kt.visible=!1,n.add(Kt);let $t=-1;const Bt=new lh(new fm(new Un(1.03,1.03,1.03)),new ja({color:16777215}));Bt.visible=!1,n.add(Bt);const N=()=>{const M=qt();if(M){if(y==="place"){const[C,L,nt]=M.p;if(C<0||nt<0||L<0||C>=Oe||L>=Xn||nt>=Oe||_(C,L,nt))return;if(g.size>=$s){s.toast("This island is full ("+$s+" pieces)");return}P([[js(C,L,nt),void 0,{t:E,c:$,r:k}]]),t.missions.blocks++,gn.place()}else if(!M.g){const C=js(...M.c),L=g.get(C);y==="erase"?(P([[C,L,void 0]]),gn.erase()):L.c!==$&&(P([[C,L,{...L,c:$}]]),Se.click())}}},Ct=s.renderer.domElement;let ht=null;const dt=M=>{ht={x:M.clientX,y:M.clientY,t:performance.now()}},gt=M=>{Ot.set(M.clientX/innerWidth*2-1,-(M.clientY/innerHeight)*2+1)},Xt=M=>{M.pointerType!=="touch"&&(gt(M),Gt=M.target===Ct)},kt=M=>{!I&&ht&&M.target===Ct&&Math.hypot(M.clientX-ht.x,M.clientY-ht.y)<8&&performance.now()-ht.t<420&&(gt(M),N()),ht=null},R=M=>{I||M.target instanceof HTMLInputElement||(M.code==="KeyR"&&(k=k+1&3),M.code==="KeyZ"&&F(O,T,!0),M.code==="KeyY"&&F(T,O,!1),M.code==="Digit1"&&(y="place",lt()),M.code==="Digit2"&&(y="erase",lt()),M.code==="Digit3"&&(y="paint",lt()))};Ct.addEventListener("pointerdown",dt),addEventListener("pointermove",Xt),addEventListener("pointerup",kt),addEventListener("keydown",R);const w=new li(t.avatar,t.display);n.add(w.root),w.root.visible=!1;const Z=new Io(w),_t=new No(55),Tt=new z(0,1.5,0);let G=[];_t.yaw=.6,_t.pitch=.55,_t.dist=22;const j=M=>{if(I=M,s.input.noJump=!M,ft.classList.toggle("wk",M),mt("wt").textContent=M?"Back to building":"Walk inside",c.visible=!M,w.root.visible=M,M){G=[],g.forEach((L,nt)=>{const rt=v(nt%Oe),xt=Math.floor(nt/Oe)%Xn,ct=v(Math.floor(nt/(Oe*Xn)));oi[L.t].sol(L.r).forEach(K=>G.push(fs(rt+K[0],xt+K[1],ct+K[2],K[3],K[4],K[5])))});let C=13;for(;C<22&&G.some(L=>Math.abs((L.min.x+L.max.x)/2)<1&&Math.abs((L.min.z+L.max.z)/2-C)<1);C++);Z.teleport(new z(-.5,.1,C)),Z.face=Math.PI,_t.yaw=0,_t.pitch=.25,_t.dist=5.5}else Tt.set(0,1.5,0),_t.pitch=.55,_t.dist=22,_t.yaw=.6;_t.snap(),Se.click()};mt("wk").onclick=()=>j(!I),s.input.noJump=!0;const tt=t.builds.findIndex(M=>M);tt>=0?(it=tt,pt(t.builds[tt])):(kc().forEach(([M,C,L,nt])=>g.set(js(M,C,L),nt)),x=!0,s.toast("Here is a starter cottage. Change it, or clear it from Saves."));function et(M){Y+=M,_r(Y),r.u.uT.value=Y,x&&b();const C=s.input.axis();if(s.input.takeUse(),I){Z.step(M,C.x,C.z,_t.yaw,s.input.takeJump(),G,(ct,K)=>Math.hypot(ct,K)<29?0:null),Z.pos.y<-15&&(Z.teleport(new z(0,.3,15)),_t.snap(),Se.fall()),_t.update(M,s.input,Z.pos.x,Z.pos.y+1.35,Z.pos.z,G,2.5,12),w.body.visible=!_t.near,Kt.visible=Bt.visible=!1;return}s.input.takeJump();const L=M*(6+_t.dist*.5),nt=Math.cos(_t.yaw),rt=Math.sin(_t.yaw);Tt.x=Math.max(-16,Math.min(16,Tt.x+(nt*C.x+rt*C.z)*L)),Tt.z=Math.max(-16,Math.min(16,Tt.z+(-rt*C.x+nt*C.z)*L)),_t.update(M,s.input,Tt.x,Tt.y,Tt.z,[],6,42),_t.pitch=Math.max(.05,_t.pitch);const xt=Gt&&!ht?qt():null;if(Kt.visible=Bt.visible=!1,xt)if(y==="place"){const[ct,K,J]=xt.p;if(K<Xn&&!_(ct,K,J)){if($t!==E){$t=E;const at=ro(oi[E].parts().map(Rt=>[Rt[0],null,Rt[2],Rt[3],Rt[4],Rt[5]]),!0);Kt.geometry.dispose(),Kt.geometry=at}Kt.material.color.setHex(Ys[$]),Kt.visible=!0,Kt.position.set(v(ct),K,v(J)),Kt.rotation.y=k*Math.PI/2,Bt.visible=!0,Bt.position.set(v(ct),K+.5,v(J)),Bt.material.color.setHex(16777215)}}else xt.g||(Bt.visible=!0,Bt.position.set(v(xt.c[0]),xt.c[1]+.5,v(xt.c[2])),Bt.material.color.setHex(y==="erase"?16738906:16767370))}return{scene:n,camera:_t.cam,avatar:w,update:et,dbg:{cells:g,player:Z,setWalk:j,rig:_t,pick:qt,ptr:Ot,get solids(){return G}},exit(){B||Mt(),Ct.removeEventListener("pointerdown",dt),removeEventListener("pointermove",Xt),removeEventListener("pointerup",kt),removeEventListener("keydown",R),p.forEach(M=>[M.a,M.b,M.l].forEach(C=>C?.dispose())),ft.remove()}}}const Bh=document.getElementById("cv"),ci=document.getElementById("ui"),wo=new URLSearchParams(location.search),Pn=new $a({canvas:Bh,antialias:!0,powerPreference:"high-performance"});Pn.toneMapping=4;Pn.toneMappingExposure=.92;Pn.shadowMap.type=2;let Ci=1;const ms=()=>{const s=We.gfx;return{shadows:s!=="low",pr:Math.min(devicePixelRatio,s==="low"?1:s==="medium"?1.5:2)*Ci,grass:s==="low"?0:s==="medium"?7e3:18e3,bloom:s==="high"}};let $n=null;function Ts(){Pn.setPixelRatio(ms().pr),Pn.setSize(innerWidth,innerHeight,!1),$n?.setPixelRatio(ms().pr),$n?.setSize(innerWidth,innerHeight)}addEventListener("resize",Ts);Ts();const Gc=location.hostname,Oa=wo.get("ws")&&/^(localhost|127\.0\.0\.1)$/.test(Gc)?wo.get("ws"):/^(localhost|127\.0\.0\.1)$/.test(Gc)?"":(location.protocol==="https:"?"wss://":"ws://")+location.host+"/api/mvx/",pl=new Ym(Bh,ci),ds=new og(Oa);let Ze=null,Ba=performance.now(),oo=!1,Hc=0;function Ag(s){ci.querySelectorAll(".toast").forEach(e=>e.remove());const t=document.createElement("div");t.className="toast",t.setAttribute("role","status"),t.textContent=s,ci.appendChild(t),clearTimeout(Hc),Hc=window.setTimeout(()=>t.remove(),3e3)}const Js={renderer:Pn,input:pl,ui:ci,net:ds,toast:Ag,gfx:ms,go(s,t){kh(s,t)}},Cg={hub:"MIVOXERA Hub",obby:"Skybound Obby",city:"Nova City",build:"Buildverse"};function Rg(s){s.traverse(t=>{const e=t;(e.isMesh||t.isPoints)&&(e.geometry?.dispose(),t.isInstancedMesh&&t.dispose())}),s.environment?.dispose(),s.children.filter(t=>t.isDirectionalLight).forEach(t=>t.shadow.map?.dispose())}async function kh(s,t){if(oo)return;oo=!0;const e=document.createElement("div");e.className="layer",e.style.cssText="background:#101a48;z-index:80;display:grid;place-items:center;font-weight:800;font-size:22px;opacity:0;transition:opacity .25s",e.innerHTML=`<div style="text-align:center">${Cg[s]}<div style="width:190px;height:6px;border-radius:5px;background:rgba(255,255,255,.16);margin:16px auto 0;overflow:hidden"><i style="display:block;height:100%;width:40%;border-radius:5px;background:linear-gradient(90deg,#2f7bff,#5fe8ff);animation:ldm 1s linear infinite"></i></div></div><style>@keyframes ldm{from{transform:translateX(-100%)}to{transform:translateX(260%)}}</style>`,ci.appendChild(e),e.offsetWidth,e.style.opacity="1",await new Promise(n=>setTimeout(n,280));try{const n=Ze;Ze=null,n?.exit(),ds.on={},pl.noJump=!1,n&&Rg(n.scene),Ts(),Pn.shadowMap.enabled=ms().shadows,Qn.hdr=ms().bloom,Ze=s==="hub"?gg(Js):s==="city"?Mg(Js):s==="build"?Tg(Js):yg(Js,t||"easy"),$n=null,ms().bloom&&($n=new Vm(Pn,new bn(innerWidth,innerHeight,{type:1016,samples:4})),$n.addPass(new Wm(Ze.scene,Ze.camera)),$n.addPass(new ys(new Ut(innerWidth/2,innerHeight/2),.28,.6,.95)),$n.addPass(new $m),Ts()),Ze.room?ds.enter(Ze.room,Ze.scene):ds.leave(),Ze.update(.016),Zm(s==="hub"?"hub":s),window.__mvx={ctx:Js,net:ds,get world(){return Ze},S:Jm,renderer:Pn}}catch(n){console.error(n),e.innerHTML='<div style="text-align:center;padding:20px">This world could not be opened on your device.<br><button class="btn" style="margin-top:16px" onclick="location.reload()">Reload</button></div>',oo=!1;return}Ba=performance.now(),e.style.opacity="0",setTimeout(()=>e.remove(),320),oo=!1,fo=0,ka=0,Gh=performance.now()}addEventListener("mvx-avatar",()=>{Ze?.avatar?.setCfg(me.avatar)});let fo=0,ka=0,Gh=0;function Hh(){if(requestAnimationFrame(Hh),document.hidden)return;const s=performance.now(),t=(s-Ba)/1e3,e=Math.min(.1,t);if(Ba=s,!!Ze&&(Ze.update(e),pl.frame(),ds.tick(e,Ze.self?Ze.self():null),Ze&&($n?$n.render(e):Pn.render(Ze.scene,Ze.camera)),s-Gh>3e3&&t<.5&&(fo+=t,++ka===90))){const n=90/fo;n<33&&Ci>.55?(Ci=Math.max(.55,Ci-.15),Ts()):n>57&&Ci<1&&(Ci=Math.min(1,Ci+.08),Ts()),fo=ka=0}}async function Pg(){wo.has("nointro")||await ag(ci);const s=cg(ci,Pn),t=n=>new Promise(i=>setTimeout(i,wo.has("fast")?30:n));s.step("Starting engine",12,"checking"),await t(300),s.step("Loading your profile",30),Rh(),await t(250),s.step("Checking the game server",48);let e="solo mode";if(Oa)try{const n=new AbortController,i=setTimeout(()=>n.abort(),3500),r=await fetch(Oa.replace(/^ws/,"http").replace(/^http:\/\/localhost/,"http://localhost"),{signal:n.signal});clearTimeout(i),r.ok&&(await r.json()).ok&&(e="online")}catch{}s.step("Checking the game server",66,e),await t(250),s.step("Preparing worlds",84),await Promise.all(["obby","city","build"].map(n=>new Promise(i=>{const r=new Image;r.onload=r.onerror=()=>i(),r.src=`./thumbs/${n}.jpg`}))),s.step("Ready",100),await s.done(),me||await hg(ci),Qe(),s.stop(),await kh("hub"),requestAnimationFrame(Hh)}Pg();
