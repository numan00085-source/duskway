/* The runner: a real person (MakeHuman, CC0) on the skeleton of our own, run / jump / slide / fall worked out by foot and hand goals */
import {Human,load,img,mix} from './human.js';
const S=Math.sin,C=Math.cos,PI=Math.PI,lerp=(a,b,t)=>a+(b-a)*t,sm=t=>t*t*(3-2*t);
function leg(u){u-=Math.floor(u);if(u<.38){const v=u/.38;return[lerp(.36,-.46,v),v>.6?(v-.6)*.28:0,v<.2?-.25*(1-v*5):v>.5?(v-.5)*1.5:0,v>.6?-(v-.6)*1.2:0]}
  const v=(u-.38)/.62,z=lerp(-.46,.36,sm(Math.min(1,v*1.04))),y=.11*(1-v)+.52*S(PI*Math.pow(v,.72))*(1-.25*v);return[z,y,lerp(.75,-.25,v)+S(PI*v)*.55,0]}
function run(ph,k){const u=ph/(2*PI),A=leg(u),B=leg(u+.5),s=S(ph+.6),b=C(2*ph-.5)*.035;const p={hip:[0,.9+b,0],hr:[.16,-s*.16,S(ph)*.05],sp:[.10,s*.10,0],ch:[.06,s*.24,0],hd:[-.20,-s*.16,0],curl:1.0};
  p.fL=[.10,A[1],A[0]*k];p.fR=[-.10,B[1],B[0]*k];p.rL=[A[2],.05,0];p.rR=[B[2],-.05,0];p.tL=A[3];p.tR=B[3];
  const h=(x,q)=>[x*(q>0?.25-.10*q:.25-.11*q),1.12+(q>0?q*.20:-q*.02),.12+q*.34];p.hL=h(1,-s);p.hR=h(-1,s);p.eL=[.55,-.45,-.9];p.eR=[-.55,-.45,-.9];p.qL=undefined;delete p.qL;return p}
const JUMP={hip:[0,.98,0],hr:[.10,0,0],sp:[.16,0,0],ch:[.10,.15,0],hd:[-.15,0,0],curl:.4,fL:[.11,.46,.34],fR:[-.12,.34,-.42],rL:[.15,.05,0],rR:[1.2,-.05,0],tL:0,tR:0,hL:[.56,1.42,-.05],hR:[-.42,1.55,.34],eL:[.6,-.5,-.6],eR:[-.6,-.6,-.4]};
const SLIDE={hip:[0,.24,-.05],hr:[-.95,0,0],sp:[.28,0,0],ch:[.30,.1,0],hd:[.35,0,0],curl:.2,fL:[.13,.10,.86],fR:[-.14,.02,.52],rL:[-.75,.1,0],rR:[-.1,-.1,0],tL:0,tR:0,hL:[.44,.12,-.50],hR:[-.36,.78,.30],eL:[.6,.2,-.8],eR:[-.7,-.4,-.3],kR:[-.25,1,.3]};
const DOWN={hip:[0,.17,-.25],hr:[-1.48,0,.05],sp:[-.02,0,0],ch:[-.02,0,0],hd:[.22,.3,0],curl:.5,fL:[.22,.03,.62],fR:[-.16,.03,.46],rL:[-1.2,.4,0],rR:[-.25,-.2,0],tL:0,tR:0,hL:[.74,.10,-.42],hR:[-.70,.10,-.62],eL:[.8,-.1,.4],eR:[-.8,-.1,.4],kR:[-.35,1,.4]};
const flail=t=>({hip:[0,.95,0],hr:[.35+S(t*3)*.1,S(t*2)*.3,0],sp:[.1,0,0],ch:[.1,0,0],hd:[.2,0,0],curl:.1,fL:[.2,.30+S(t*13)*.2,.3*S(t*13)],fR:[-.2,.30-S(t*13)*.2,-.3*S(t*13)],rL:[.6,0,0],rR:[.6,0,0],tL:0,tR:0,hL:[.62,1.5+S(t*15)*.25,.2*C(t*15)],hR:[-.62,1.5-S(t*15)*.25,-.2*C(t*15)],eL:[.6,-.5,-.6],eR:[-.6,-.5,-.6]});
const K={shirt:'#d8551e',trim:'#f4efe6',shorts:'#23262e',sock:'#f0efec',ink:'#f4efe6',n:'',name:'',boot:'#e8ebee',boot2:'#1b6fe0',tone:0xd6a78e,sash:null};
window.RRunner=async(dir)=>{const u=n=>dir+n;const[d,ao,nm,sk,hr,ey]=await Promise.all([load(u('st')),img(u('ao_st.webp')),img(u('nm_st.webp')),img(u('skin_a.webp'),1),img(u('hair_st.webp'),1),img(u('eye.webp'),1)]);
  const H=new Human(d,{ao,nm,skin:sk,hair:hr,eye:ey},K);H.root.rotation.y=PI;let cur=null,ph=0;
  return{root:H.root,human:H,step(dt,s){let g,k;if(s.m==='run'){ph+=dt*s.rate;g=run(ph,s.k||1);k=24}else if(s.m==='jump'){g=JUMP;k=16}else if(s.m==='slide'){g=SLIDE;k=18}else if(s.m==='down'){g=DOWN;k=7}else{g=flail(s.t);k=12}
    cur=cur?mix(cur,g,1-Math.exp(-k*dt)):g;H.pose(cur)}}};
