import * as THREE from 'three';
import {U} from './mat.js';
/** sky with soft clouds, sun or moon, for any hour and weather; also makes the light that everything reflects */
const FS=`varying vec3 d;uniform vec3 sun,top,mid,low,sc;uniform float cl,time,nt,env;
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
}`;
const C=(r,g,b)=>new THREE.Color(r,g,b);
export const HOURS={
 morning:{name:'Morning',az:.95,el:.42,top:C(.10,.27,.66),mid:C(.34,.55,.90),low:C(.86,.82,.76),sc:C(1,.80,.55),sun:C(1,.84,.62),I:3.8,amb:.74,fog:C(.74,.77,.80),ex:1.02,nt:0},
 day:{name:'Midday',az:2.35,el:.93,top:C(.075,.22,.60),mid:C(.26,.50,.92),low:C(.70,.82,.95),sc:C(1,.95,.85),sun:C(1,.965,.90),I:4.1,amb:.72,fog:C(.66,.76,.87),ex:1,nt:0},
 evening:{name:'Sunset',az:-1.95,el:.17,top:C(.11,.17,.44),mid:C(.46,.40,.56),low:C(1.05,.62,.36),sc:C(1.2,.55,.22),sun:C(1,.58,.30),I:3.6,amb:.82,fog:C(.80,.58,.46),ex:1.08,nt:.0},
 night:{name:'Night',az:2.2,el:.62,top:C(.006,.010,.030),mid:C(.020,.032,.075),low:C(.060,.070,.115),sc:C(.12,.14,.2),sun:C(.55,.68,1),I:.55,amb:.62,fog:C(.030,.038,.062),ex:1.45,nt:1}};
export function makeSky(r,scene,q){
  const un={sun:U.sunD,top:{value:C(0,0,0)},mid:{value:C(0,0,0)},low:{value:C(0,0,0)},sc:{value:C(0,0,0)},cl:{value:0},time:U.time,nt:{value:0},env:{value:0}};
  const mk=o=>new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,depthTest:!o,fog:false,uniforms:un,defines:{OCT:o?3:q>0?5:4},vertexShader:'varying vec3 d;void main(){d=position;vec4 p=projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position,1.);gl_Position=p.xyww;}',fragmentShader:FS});
  const dome=new THREE.Mesh(new THREE.SphereGeometry(100,32,16),mk(false));dome.frustumCulled=false;dome.renderOrder=5;scene.add(dome);
  const es=new THREE.Scene(),ed=new THREE.Mesh(new THREE.SphereGeometry(100,24,12),mk(true));ed.frustumCulled=false;es.add(ed);const pm=new THREE.PMREMGenerator(r);let rt=null;
  const sun=new THREE.DirectionalLight(0xffffff,3);sun.castShadow=q>=0;const S=q>1?2048:1024;sun.shadow.mapSize.set(S,S);const R=q>1?62:q>0?48:34;const sc=sun.shadow.camera;sc.left=-R;sc.right=R;sc.top=R;sc.bottom=-R;sc.near=1;sc.far=320;sun.shadow.bias=-.0004;sun.shadow.normalBias=.05;sun.shadow.radius=2.2;scene.add(sun,sun.target);
  const hemi=new THREE.HemisphereLight(0xffffff,0x888888,0);scene.add(hemi);
  const F=new THREE.Vector3(),Rt=new THREE.Vector3(),Up=new THREE.Vector3();
  return{sun,cur:null,set(k,w='clear'){const h=HOURS[k],rain=w=='rain',fg=w=='fog',cl=rain?1:fg?.85:.12;this.cur=h;U.sunD.value.set(Math.sin(h.az)*Math.cos(h.el),Math.sin(h.el),Math.cos(h.az)*Math.cos(h.el)).normalize();
      const gy=(c,k)=>{const l=(c.r+c.g+c.b)/3;return C(c.r+(l*.95-c.r)*k,c.g+(l-c.g)*k,c.b+(l*1.06-c.b)*k)};const g=rain?.86:fg?.7:0,dk=rain?(k=='night'?.95:.60):fg?.92:1;un.top.value.copy(gy(h.top,g)).lerp(gy(h.mid,g),g*.8).multiplyScalar(dk);un.mid.value.copy(gy(h.mid,g)).multiplyScalar(dk);un.low.value.copy(gy(h.low,g)).multiplyScalar(dk*(rain?.86:1));un.sc.value.copy(h.sc).multiplyScalar(rain?.05:fg?.15:1);un.cl.value=cl;un.nt.value=h.nt;
      sun.color.copy(h.sun);const nn=k=='night';sun.intensity=h.I*(rain?(nn?.5:.13):fg?(nn?.6:.22):1);hemi.intensity=nn?.26:.0;hemi.color.setRGB(.55,.66,.95);hemi.groundColor.setRGB(.30,.28,.26);sun.castShadow=q>=0&&!rain;const f=gy(h.fog,g).multiplyScalar(dk*.97);scene.fog=new THREE.FogExp2(f,fg?.0125:rain?.0052:k=='night'?.0030:.00098);
      r.toneMappingExposure=h.ex*(rain?1.12:1);un.env.value=1;const nx=pm.fromScene(es,.02,.1,200);un.env.value=0;if(rt)rt.dispose();rt=nx;scene.environment=nx.texture;U.night.value=h.nt;U.wet.value=rain?1:0;this.rain=rain;this.fog=fg;this.night=h.nt>.5;this.dim=this.night||rain||fg||k=='evening';envK.value=h.amb*(rain?1.35:1)},
    /** keeps the shadow picture around the car, moving in whole dots so edges do not swim */
    follow(x,y,z,fx=0,fz=0){const px=2*R/S;F.copy(U.sunD.value);Rt.set(F.z,0,-F.x).normalize();Up.crossVectors(F,Rt);const tx=x+fx*R*.55,tz=z+fz*R*.55;let a=tx*Rt.x+tz*Rt.z,b=tx*Up.x+y*Up.y+tz*Up.z,c=tx*F.x+y*F.y+tz*F.z;a=Math.round(a/px)*px;b=Math.round(b/px)*px;sun.target.position.set(0,0,0).addScaledVector(Rt,a).addScaledVector(Up,b).addScaledVector(F,c);sun.position.copy(sun.target.position).addScaledVector(F,150);sun.updateMatrixWorld();sun.target.updateMatrixWorld()}}}
export const envK={value:.7};
