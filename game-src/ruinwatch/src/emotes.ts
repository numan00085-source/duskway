/** Our own set of moves. Everything is worked out from the clock, so teammates who start together stay together. */
export interface Pose{hx:number;hy:number;hz:number;rx:number;ry:number;rz:number;cx:number;cy:number;cz:number;nx:number;ny:number;nz:number;
  L:number[];R:number[];lp:number[];rp:number[];lf:number[]|null;rf:number[]|null;lb:number[];rb:number[];lc:number;rc:number;ab:boolean;// hands: place, elbow side, fingers, back of the hand, grip; ab = places count from the ground
  FL:number[];FR:number[];tl:number;tr:number;tuck:boolean}// feet: across, height, forward; toes down; tuck = feet follow the hips
export const EM=[{k:'hello',n:'Hello',d:3.0},{k:'salute',n:'Salute',d:2.6},{k:'clap',n:'Clap',d:0},{k:'victory',n:'Victory',d:0},{k:'groove',n:'Groove',d:0},{k:'shuffle',n:'Shuffle',d:0},{k:'flip',n:'Backflip',d:2.9},{k:'push',n:'Push-ups',d:0}];
export const BEAT=.52;
const cl=(v:number,a=0,b=1)=>v<a?a:v>b?b:v,ss=(a:number,b:number,v:number)=>{const t=cl((v-a)/(b-a));return t*t*(3-2*t)},mix=(a:number,b:number,t:number)=>a+(b-a)*t,sin=Math.sin,cos=Math.cos,PI=Math.PI,m3=(a:number[],b:number[],t:number)=>[mix(a[0],b[0],t),mix(a[1],b[1],t),mix(a[2],b[2],t)];
const P:Pose={} as any;
function base(){P.hx=P.hy=P.hz=P.rx=P.ry=P.rz=P.cx=P.cy=P.cz=P.nx=P.ny=P.nz=0;P.L=[-.07,-.49,-.08];P.R=[.07,-.49,-.08];P.lp=[-.5,-.1,1];P.rp=[.5,-.1,1];P.lf=P.rf=null;P.lb=[-1,0,0];P.rb=[1,0,0];P.lc=P.rc=.4;P.ab=false;P.FL=[-.11,.13,.02];P.FR=[.12,.13,.0];P.tl=P.tr=0;P.tuck=false}
/** the pose of move i at time t; places are in metres, forward is -z, hands count from their own shoulder */
export function pose(i:number,t:number):Pose{base();const b=t/BEAT;
  if(i==1){// hello: a big easy wave
    const u=ss(.1,.5,t)*(1-ss(2.5,2.9,t)),w=sin(t*10.5)*ss(.35,.6,t);P.R=m3(P.R,[.21+w*.085,.36+Math.abs(w)*.012,-.13],u);P.rp=[1,-.55,.25];P.rf=[w*.38,1,-.05];P.rb=[0,.05,1];P.rc=mix(.4,.10,u);P.rz=.045*u;P.cz=-.06*u;P.nz=-.12*u;P.ny=-.10*u;P.nx=.04*u;P.hx=-.03*u;P.L=[-.06,-.49,-.05]}
  else if(i==2){// salute: heels together, hand to the brow
    const u=ss(.12,.42,t)*(1-ss(2.12,2.34,t));P.R=m3(P.R,[-.035,.262,-.150],u);P.rp=[1,.05,-.1];P.rf=u>.2?[-.80,.52,-.16]:null;P.rb=[.38,.72,-.58];P.rc=mix(.4,.05,u);P.cx=.07*u;P.nx=.05*u;P.FL=[mix(-.11,-.075,u),.13,0];P.FR=[mix(.12,.075,u),.13,0];P.L=[-.045,-.50,-.01];P.lc=.7;P.hy=.012*u}
  else if(i==3){// clap
    const u=ss(0,.3,t),q=.5+.5*cos(t*2*PI*2.9),g=.014+.115*q;P.L=m3(P.L,[.205-g,-.045+q*.02,-.345+q*.03],u);P.R=m3(P.R,[-.205+g,-.065-q*.02,-.335+q*.03],u);P.lp=[-.8,-.8,.2];P.rp=[.8,-.8,.2];P.lf=[.22,.62,-.75];P.rf=[-.22,.62,-.75];P.lb=[-1,.05,-.1];P.rb=[1,.05,-.1];P.lc=P.rc=.12;P.hy=-.010+.010*q;P.cx=-.05;P.rz=.03*sin(t*2.2);P.nz=.07*sin(t*2.2);P.nx=.05}
  else if(i==4){// victory: hop with fists in the air
    const u=ss(0,.25,t),p=b%1,j=Math.max(0,sin(p*2*PI*.5*1)),h=j*j*.13*u,s=sin(b*PI);P.hy=h-.055*(1-j)*u;P.FL=[-.16,.13+h*1.15,.02];P.FR=[.17,.13+h*1.15,-.02];P.tl=P.tr=.6*j*u;P.L=m3(P.L,[-.12,.40+.10*j+.05*s,-.06],u);P.R=m3(P.R,[.12,.40+.10*j-.05*s,-.06],u);P.lp=[-1,-.3,-.1];P.rp=[1,-.3,-.1];P.lf=[0,1,-.1];P.rf=[0,1,-.1];P.lb=[-1,0,.2];P.rb=[1,0,.2];P.lc=P.rc=1.35;P.cx=.10*u;P.nx=.16*u;P.rz=.05*s;P.cy=.14*s}
  else if(i==5){// groove: step, touch, with rolling shoulders; every eighth beat turns round
    const u=ss(0,.35,t),q=b%8,s=sin(b*PI/2),c=cos(b*PI/2),bo=.5+.5*cos(b*2*PI),spin=q>6?ss(6,7.7,q):0;P.ry=(.24*s+spin*2*PI)*u;P.hx=.135*s*u;P.hy=(-.065-.035*bo)*u;P.rz=-.07*s*u;P.cy=-.34*s*u;P.cz=.13*s*u;P.cx=.04+.05*bo*u;P.nz=-.10*s*u;P.nx=.10*bo*u;P.ny=.2*s*u;
    const lift=(v:number)=>Math.max(0,v)**1.5;P.FR=[.13+.11*cl(s*1.4,-1,1)*u,.13+.09*lift(-s)*bo*u,-.02];P.FL=[-.13+.11*cl(s*1.4,-1,1)*u,.13+.09*lift(s)*bo*u,.02];P.tr=.7*lift(-s);P.tl=.7*lift(s);
    P.R=m3(P.R,[.13+.06*c,-.17+.17*s,-.30+.10*c],u);P.L=m3(P.L,[-.13+.06*c,-.17-.17*s,-.30-.10*c],u);P.rp=[1,-.45,.5];P.lp=[-1,-.45,.5];P.rf=[-.35,.35+.3*s,-.8];P.lf=[.35,.35-.3*s,-.8];P.rb=[.75,.6,0];P.lb=[-.75,.6,0];P.lc=P.rc=.85}
  else if(i==6){// shuffle: fast feet, sliding back under the body
    const u=ss(0,.3,t),bo=.5-.5*cos(b*2*PI),way=(Math.floor(b/4)&1)?1:-1,tn=ss(0,.6,(b%4)/1);P.hy=(-.075+.05*bo)*u;P.rx=-.13*u;P.cx=.05;P.ry=(way*.42*tn+(-way)*.42*(1-tn))*u;
    const ft=(k:number)=>{const f=((b+k)/2)%1;return f<.5?[mix(.24,-.17,ss(0,.5,f)),.13+.33*sin(f*2*PI),.75*sin(f*2*PI)*.6]:[mix(-.17,.24,(f-.5)*2),.13,.25*ss(.75,1,f)]};const r=ft(0),l=ft(1);P.FR=[.10,mix(.13,r[1],u),r[0]*u];P.FL=[-.10,mix(.13,l[1],u),l[0]*u];P.tr=r[2]*u;P.tl=l[2]*u;
    const a=cos(b*PI);P.R=m3(P.R,[.02+.05*bo,-.20+.13*a,-.27+.14*a*-1],u);P.L=m3(P.L,[-.02-.05*bo,-.20-.13*a,-.27+.14*a],u);P.rp=[.8,-.3,1];P.lp=[-.8,-.3,1];P.rf=[-.2,.75,-.6];P.lf=[.2,.75,-.6];P.lc=P.rc=1.3;P.cy=.24*a*u;P.nx=.12*bo*u}
  else if(i==7){// backflip
    const c0=ss(.05,.42,t)*(1-ss(.46,.60,t)),A=cl((t-.52)/.80),up=t>.52&&t<1.32?4*A*(1-A)*.98:0,ld=ss(1.28,1.38,t)*(1-ss(1.45,1.85,t)),win=ss(1.75,2.05,t)*(1-ss(2.5,2.85,t)),tk=ss(.60,.80,t)*(1-ss(1.05,1.27,t));
    P.hy=up-.32*c0-.26*ld;P.rx=ss(.06,.94,A)*2*PI-.45*c0-.30*ld*(1-0);P.hz=.05*c0+.22*ss(.52,1.32,t);P.tuck=up>.02;const fx=.12;P.FL=P.tuck?[-fx,mix(-.90,-.46,tk),mix(.03,-.30,tk)]:[-fx,.13,.22*ss(.52,1.32,t)];P.FR=P.tuck?[fx,mix(-.90,-.46,tk),mix(.03,-.30,tk)]:[fx,.13,.22*ss(.52,1.32,t)];P.tl=P.tr=.5*tk;
    const sw=ss(.44,.60,t)*(1-ss(.66,.84,t));let l=[-.09,-.46,-.08],r=[.09,-.46,-.08];l=m3(l,[-.12,-.36,.34],c0);r=m3(r,[.12,-.36,.34],c0);l=m3(l,[-.08,.46,-.12],sw);r=m3(r,[.08,.46,-.12],sw);l=m3(l,[-.03,-.38,-.26],tk);r=m3(r,[.03,-.38,-.26],tk);l=m3(l,[-.34,-.20,-.26],ld);r=m3(r,[.34,-.20,-.26],ld);l=m3(l,[-.30,.36,-.05],win);r=m3(r,[.30,.36,-.05],win);P.L=l;P.R=r;P.lp=[-1,-.3,.4];P.rp=[1,-.3,.4];P.lc=P.rc=mix(.4,.9,tk+win);P.cx=-.5*tk-.25*c0-.2*ld+.12*win;P.nx=.3*ld+.15*win}
  else if(i==8){// push-ups
    const u=ss(.0,.75,t),q=t<.9?0:.5-.5*cos((t-.9)*2*PI/1.25),h=mix(.405,.235,q);P.rx=-1.37*u+(-.06+.10*q)*u;P.hy=mix(0,h-1.04,u);P.hz=mix(0,-.02,u);P.ab=u>.35;const Z=P.hz-.47;P.L=P.ab?[-.27,.055,Z]:[-.07,-.42,-.25];P.R=P.ab?[.27,.055,Z]:[.07,-.42,-.25];P.lp=[-1,.5,.75];P.rp=[1,.5,.75];if(P.ab){P.lf=[.12,-.02,-1];P.rf=[-.12,-.02,-1];P.lb=[0,1,0];P.rb=[0,1,0]}P.lc=P.rc=.05;P.FL=[-.10,mix(.13,.125,u),mix(.02,.86,u)];P.FR=[.10,mix(.13,.125,u),mix(0,.86,u)];P.tl=P.tr=1.25*ss(.25,.8,u);P.nx=.62*u}
  return P}
