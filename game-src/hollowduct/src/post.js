import*as THREE from'three';
const V='out vec2 v;in vec3 position;void main(){v=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}';
const P='precision highp float;in vec2 v;out vec4 o;';
export class Post{
  constructor(r){this.r=r;const g=new THREE.BufferGeometry;g.setAttribute('position',new THREE.BufferAttribute(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));this.q=new THREE.Mesh(g);this.q.frustumCulled=false;this.s=new THREE.Scene;this.s.add(this.q);this.c=new THREE.Camera;
    const M=(f,u)=>new THREE.RawShaderMaterial({glslVersion:THREE.GLSL3,vertexShader:'precision highp float;'+V,fragmentShader:P+f,uniforms:u,depthTest:false,depthWrite:false});
    this.dn=M('uniform sampler2D t;uniform vec2 p;uniform float k;void main(){vec3 c=texture(t,v+p*vec2(-1.,-1.)).rgb+texture(t,v+p*vec2(1.,-1.)).rgb+texture(t,v+p*vec2(-1.,1.)).rgb+texture(t,v+p*vec2(1.,1.)).rgb;c*=.25;c=min(c,vec3(24.));if(k>0.){float l=max(c.r,max(c.g,c.b));c*=max(l-.55,0.)/max(l,1e-4);}o=vec4(c,1.);}',{t:{value:null},p:{value:new THREE.Vector2},k:{value:0}});
    this.up=M('uniform sampler2D t,b;uniform vec2 p;uniform float k;void main(){vec3 c=texture(t,v).rgb*4.;c+=(texture(t,v+vec2(p.x,0.)).rgb+texture(t,v-vec2(p.x,0.)).rgb+texture(t,v+vec2(0.,p.y)).rgb+texture(t,v-vec2(0.,p.y)).rgb)*2.;c+=texture(t,v+p).rgb+texture(t,v-p).rgb+texture(t,v+vec2(p.x,-p.y)).rgb+texture(t,v+vec2(-p.x,p.y)).rgb;o=vec4(texture(b,v).rgb+c/16.*k,1.);}',{t:{value:null},b:{value:null},p:{value:new THREE.Vector2},k:{value:1}});
    this.fx=M(`uniform sampler2D t,b;uniform float T,ex,ca,vg,gr,gl,red,fade,asp,dst;uniform vec2 px;
float h(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
vec3 tm(vec3 x){x=max(x,0.);return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
void main(){vec2 c=v-.5;vec2 q=c*vec2(asp,1.);float r2=dot(q,q)/(asp*asp*.25+.25);vec2 u=.5+c*(1.-dst*.10+dst*.10*r2);
if(gl>0.){float l=floor(v.y*42.+T*60.);float n=h(vec2(l,floor(T*24.)));u.x+=(n-.5)*.10*gl*step(.72,n);u.y+=(h(vec2(floor(T*30.),2.))-.5)*.03*gl;}
vec2 d=c*(.0016+.010*r2*.35)*1.;d+=c*ca*.045*(.3+r2);vec2 e=vec2(ca*.008,0.);vec3 s;s.r=texture(t,u+d+e).r;s.g=texture(t,u).g;s.b=texture(t,u-d-e).b;if(ca>.3)s.g=mix(s.g,texture(t,u-d*1.6-e*2.).g,.5);
vec3 bl=vec3(texture(b,u+d+e).r,texture(b,u).g,texture(b,u-d-e).b);s+=bl*.075;s*=ex;
s*=1.-vg*smoothstep(.25,1.25,r2);float lu=dot(s,vec3(.25,.6,.15));
s=mix(s,vec3(lu),.12);s*=mix(vec3(.90,1.03,.98),vec3(1.03,1.,.95),smoothstep(0.,.35,lu));
s=tm(s*1.12);s=pow(s,vec3(1./2.2));s=mix(s,s*vec3(1.15,.35,.30),red);
float n=h(gl_FragCoord.xy+fract(T*7.13)*311.)-.5;s+=n*gr*(1.-clamp(lu,0.,1.)*.6);s*=1.-fade;o=vec4(s,1.);}`,{t:{value:null},b:{value:null},T:{value:0},ex:{value:1},ca:{value:0},vg:{value:.85},gr:{value:.05},gl:{value:0},red:{value:0},fade:{value:0},asp:{value:1},dst:{value:1},px:{value:new THREE.Vector2}});
    this.u=this.fx.uniforms}
  size(w,h){const o={type:THREE.HalfFloatType,format:THREE.RGBAFormat,depthBuffer:false,minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter,generateMipmaps:false};[this.a,...(this.m||[]),...(this.n||[])].forEach(x=>x&&x.dispose());this.w=w;this.h=h;this.a=new THREE.WebGLRenderTarget(w,h,{...o,depthBuffer:true,samples:this.aa||0});this.m=[];this.n=[];for(let i=0,a=w>>1,b=h>>1;i<5;i++,a=Math.max(2,a>>1),b=Math.max(2,b>>1)){this.m.push(new THREE.WebGLRenderTarget(a,b,o));this.n.push(new THREE.WebGLRenderTarget(a,b,o))}this.u.asp.value=w/h}
  pass(m,t){this.q.material=m;this.r.setRenderTarget(t);this.r.render(this.s,this.c)}
  render(scene,cam,t,over,ocam){const r=this.r;r.setRenderTarget(this.a);r.clear();r.render(scene,cam);if(over){r.clearDepth();r.render(over,ocam||cam)}
    let s=this.a;const d=this.dn.uniforms;for(let i=0;i<5;i++){d.t.value=s.texture;d.p.value.set(.5/s.width,.5/s.height).multiplyScalar(i?1:1);d.k.value=i?0:1;this.pass(this.dn,this.m[i]);s=this.m[i]}
    const u=this.up.uniforms;let p=this.m[4];for(let i=3;i>=0;i--){u.t.value=p.texture;u.b.value=this.m[i].texture;u.p.value.set(1/p.width,1/p.height);u.k.value=1;this.pass(this.up,this.n[i]);p=this.n[i]}
    this.u.t.value=this.a.texture;this.u.b.value=p.texture;this.u.T.value=t%97;this.pass(this.fx,null)}}
