import * as THREE from 'three';
export function makeSky(){
  const u={top:{value:new THREE.Color('#16245a')},mid:{value:new THREE.Color('#5a5f9a')},hor:{value:new THREE.Color('#ff9a5a')},sunDir:{value:new THREE.Vector3(.55,.14,-.8).normalize()},sunCol:{value:new THREE.Color('#ffb070')}};
  const m=new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,fog:false,uniforms:u,
    vertexShader:`varying vec3 vD;void main(){vD=position;vec4 p=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_Position=p.xyww;}`,
    fragmentShader:`varying vec3 vD;uniform vec3 top,mid,hor,sunCol,sunDir;
    void main(){vec3 d=normalize(vD);float h=clamp(d.y,0.,1.);vec3 c=mix(mid,top,pow(h,.55));c=mix(c,mid,pow(1.-h,2.));c=mix(c,hor,pow(1.-h,5.));
      float s=max(dot(d,sunDir),0.);c+=sunCol*(pow(s,900.)*14.+pow(s,40.)*.9+pow(s,5.)*.22);
      if(d.y<0.)c=mix(hor*.8,hor*.15,clamp(-d.y*5.,0.,1.));
      gl_FragColor=vec4(c,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`});
  const mesh=new THREE.Mesh(new THREE.SphereGeometry(500,32,16),m);mesh.frustumCulled=false;mesh.renderOrder=-10;
  return{mesh,u};
}
export function makeEnv(renderer,sky,ground=0x6a584c){
  const s=new THREE.Scene(),m=sky.mesh.clone();s.add(m);
  // ground bounce for reflections
  const g=new THREE.Mesh(new THREE.CircleGeometry(400,16),new THREE.MeshBasicMaterial({color:ground}));g.rotation.x=-Math.PI/2;g.position.y=-2;s.add(g);
  const pm=new THREE.PMREMGenerator(renderer);const rt=pm.fromScene(s,0,.1,1000);pm.dispose();return rt.texture;
}
