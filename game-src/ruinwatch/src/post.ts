import * as THREE from 'three';
/** The world is drawn into its own picture. This last step brings it to the full screen size, sharpens it and settles the colours. */
export class Post{
  rt:THREE.WebGLRenderTarget;m:THREE.ShaderMaterial;s=new THREE.Scene();c=new THREE.OrthographicCamera(-1,1,1,-1,0,1);
  constructor(r:THREE.WebGLRenderer){
    const rt=this.rt=new THREE.WebGLRenderTarget(4,4,{samples:Math.min(4,r.capabilities.maxSamples),depthBuffer:true,stencilBuffer:false});rt.texture.colorSpace=THREE.SRGBColorSpace;rt.texture.internalFormat='RGBA8';rt.texture.generateMipmaps=false;(rt as any).isXRRenderTarget=true;// finished colours go straight into the picture
    this.m=new THREE.ShaderMaterial({depthTest:false,depthWrite:false,toneMapped:false,uniforms:{t:{value:rt.texture},px:{value:new THREE.Vector2()},k:{value:.5},aa:{value:0},cu:{value:1},sat:{value:1.10}},vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}',
      fragmentShader:`uniform sampler2D t;uniform vec2 px;uniform float k,aa,cu,sat;varying vec2 u;
      vec3 cr(vec2 uv){// smooth-edged enlarging (Catmull-Rom in five reads)
        vec2 s=1./px,p=uv*s,c=floor(p-.5)+.5,f=p-c;vec2 w0=f*(-.5+f*(1.-.5*f)),w1=1.+f*f*(-2.5+1.5*f),w2=f*(.5+f*(2.-1.5*f)),w3=f*f*(-.5+.5*f),w12=w1+w2;vec2 a=(c-1.)*px,b=(c+w2/w12)*px,d=(c+2.)*px;
        vec4 q=vec4(texture2D(t,vec2(b.x,a.y)).rgb,1.)*(w12.x*w0.y)+vec4(texture2D(t,vec2(a.x,b.y)).rgb,1.)*(w0.x*w12.y)+vec4(texture2D(t,b).rgb,1.)*(w12.x*w12.y)+vec4(texture2D(t,vec2(d.x,b.y)).rgb,1.)*(w3.x*w12.y)+vec4(texture2D(t,vec2(b.x,d.y)).rgb,1.)*(w12.x*w3.y);return q.rgb/q.a;}
      float lu(vec3 c){return dot(c,vec3(.30,.59,.11));}
      vec3 soft(vec3 c){// smooths stepped edges when the card does not do it for us
        vec3 A=texture2D(t,u+px*vec2(-.5,-.5)).rgb,B=texture2D(t,u+px*vec2(.5,-.5)).rgb,C=texture2D(t,u+px*vec2(-.5,.5)).rgb,D=texture2D(t,u+px*vec2(.5,.5)).rgb;float a=lu(A),b=lu(B),e=lu(C),d=lu(D),m=lu(c),mn=min(m,min(min(a,b),min(e,d))),mx=max(m,max(max(a,b),max(e,d)));if(mx-mn<max(.045,mx*.10))return c;
        vec2 g=vec2(-((a+b)-(e+d)),(a+e)-(b+d));float q=max((a+b+e+d)*.03125,.0078),i=1./(min(abs(g.x),abs(g.y))+q);g=clamp(g*i,-7.,7.)*px;
        vec3 r1=.5*(texture2D(t,u-g*.1667).rgb+texture2D(t,u+g*.1667).rgb),r2=r1*.5+.25*(texture2D(t,u-g*.5).rgb+texture2D(t,u+g*.5).rgb);float l=lu(r2);return l<mn||l>mx?r1:r2;}
      void main(){vec3 c=cu>.5?cr(u):texture2D(t,u).rgb;if(aa>.5)c=soft(c);vec3 a=texture2D(t,u+vec2(px.x,0.)).rgb,b=texture2D(t,u-vec2(px.x,0.)).rgb,d=texture2D(t,u+vec2(0.,px.y)).rgb,e=texture2D(t,u-vec2(0.,px.y)).rgb;
        vec3 mn=min(c,min(min(a,b),min(d,e))),mx=max(c,max(max(a,b),max(d,e)));vec3 am=sqrt(clamp(min(mn,1.-mx)/max(mx,vec3(.02)),0.,1.));c=clamp(c+(c-(a+b+d+e)*.25)*k*(.35+.65*am),mn-.015,mx+.015);
        // deeper darks, richer colour, a little warmth in the light
        float l=dot(c,vec3(.30,.59,.11));{float gg=max(0.,c.g-max(c.r,c.b));c.g-=gg*.26;c.r+=gg*.07;c.b+=gg*.05;}c=mix(vec3(l),c,sat);vec3 s=c*c*(3.-2.*c);c=mix(c,s,.27);c*=mix(vec3(.985,1.,1.03),vec3(1.02,1.,.975),smoothstep(.2,.8,l));vec2 v=u-.5;c*=1.-dot(v,v)*.26;
        gl_FragColor=vec4(clamp(c,0.,1.),1.);}`});
    const q=new THREE.Mesh(new THREE.PlaneGeometry(2,2),this.m);q.frustumCulled=false;this.s.add(q);this.s.matrixWorldAutoUpdate=false;this.ms=rt.samples}
  size(w:number,h:number,up:number){w=Math.max(4,Math.round(w));h=Math.max(4,Math.round(h));if(w!=this.rt.width||h!=this.rt.height)this.rt.setSize(w,h);this.m.uniforms.px.value.set(1/w,1/h);this.m.uniforms.k.value=up<.98?.95:.6;this.m.uniforms.cu.value=up<.995?1:0}
  /** edges smoothed by the card (sharper, dearer) or by the last step (cheap) */
  smooth(card:boolean){const n=card?this.ms:0;if(this.rt.samples==n)return;this.rt.samples=n;this.rt.dispose();this.m.uniforms.aa.value=card?0:1}
  ms=4;
  show(r:THREE.WebGLRenderer){r.setRenderTarget(null);const a=r.shadowMap.enabled;r.shadowMap.enabled=false;r.render(this.s,this.c);r.shadowMap.enabled=a}
}
