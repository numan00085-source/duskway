import sys,os
src=open('/home/claude/horror/snd/sfx.py').read().split('# ---- the player')[0].replace("/home/claude/horror/game/public/s/","/home/claude/store/pub/s/");exec(src)
import shutil
H='/home/claude/horror/game/public/s/'
for n in 'br_calm br_fear br_out heart growl scream sting riser dread chase buzz pop power spark farcry'.split():shutil.copy(H+n+'.mp3',OUT+n+'.mp3')
# a big hall: long, soft tail
def hall(d=2.6):
    x=t(d);o=np.zeros((len(x),2))
    for c in(0,1):
        n=nz(len(x))*np.exp(-x/(d*.20));n=bp(n,140,4200);
        for k in range(26):i=int(rng.uniform(.012,.11)*SR);n[i]+=rng.choice([-1,1])*rng.uniform(1,3)*(1-i/SR*6)
        o[:,c]=n
    return o/np.abs(o).max()
HL=hall()
def room(x,g=.3,d=1.6):
    x=x if x.ndim==1 else x.mean(1);y=np.r_[x,np.zeros(int(d*SR))];w=np.c_[fftconvolve(x,HL[:,0])[:len(y)],fftconvolve(x,HL[:,1])[:len(y)]];w=np.pad(w,((0,len(y)-len(w)),(0,0)));w/=np.sqrt((w**2).mean())+1e-9;w*=np.sqrt((x**2).mean());return y[:,None]*1.+w*g*2.2
R=lambda a,b:rng.uniform(a,b)
# shoes on vinyl
for i in range(4):
    d=.32;n=int(d*SR);a=lp(nz(n),190)*env(n,.002,.022)*7+bp(nz(n),500,2600)*env(n,.001,.010)*.9;add(a,bp(nz(int(.05*SR)),1200,5200)*env(int(.05*SR),.004,.012)*.30,R(.05,.075));sq=np.sin(2*np.pi*np.cumsum(np.interp(t(.07),[0,.07],[R(1500,2100),R(2100,2700)]))/SR)*np.sin(np.pi*t(.07)/.07)*.05*(i==2);add(a,sq,.07);save(f'step{i}',fade(norm(a,.5)),64)
# his leather soles: slow, hard, with a heel and a toe
for i in range(4):
    d=.5;n=int(d*SR);a=lp(nz(n),150)*env(n,.002,.035)*9+sheet(d,R(170,230),9,.035,2600,.5)*1.1+bp(nz(n),1500,5200)*env(n,.0006,.006)*1.3;b=a*.45;add(a,b,R(.075,.10));save(f'sole{i}',fade(norm(a,.9)),80)
# trolley: four small wheels, a loose basket, one wheel that squeaks
d=6.;x=t(d);n=len(x);roll=bp(nz(n),90,420)*1.2+bp(nz(n),700,2300)*.35;roll*=1+.35*np.sin(2*np.pi*4.2*x)+.2*np.sin(2*np.pi*6.3*x+1);k=0.
while k<d-.4:add(roll,sheet(.22,R(900,2600),8,.035,7000,.25)*R(.15,.7)*2.2,float(k));k+=R(.03,.16)
for k in np.arange(0,d-.3,.476):
    q=t(.16);s=np.sin(2*np.pi*np.cumsum(1720+240*np.sin(np.pi*q/.16)+50*np.sin(2*np.pi*33*q))/SR)*np.sin(np.pi*q/.16)**2;add(roll,bp(s,900,5200)*.55*R(.7,1.1),float(k))
save('cart',loop(norm(roll,.7),.6),72)
_lp=loop
def loop(x,xf=1.):return _lp(x,xf) if x.ndim==1 else np.c_[_lp(x[:,0],xf),_lp(x[:,1],xf)]
a=sheet(1.1,150,60,.22,6500,.35)+0;[add(a,sheet(.4,R(700,2500),12,.06,8000,.2)*R(.4,1),float(R(.01,.35))) for _ in range(9)];save('clash',fade(room(norm(soft(norm(a,1),1.8),.9),.25)),80)
# things that land in the trolley
def item(k):
    d=.6;n=int(d*SR);b=norm(sheet(.5,420,24,.09,7000,.3),1)*.45;o=np.zeros(n)
    if k==0:add(o,modes(.3,[820,1930,3300,5100],[.05,.035,.02,.012],[1,.7,.5,.3]));add(o,lp(nz(9000),500)*env(9000,.001,.02)*4)
    if k==1:add(o,lp(nz(9000),900)*env(9000,.001,.018)*5);add(o,bp(nz(9000),900,3200)*env(9000,.001,.01))
    if k==2:
        for _ in range(26):add(o,hp(nz(400),2600)*env(400,.0005,.002)*R(.3,1),float(R(0,.22)))
        add(o,lp(nz(9000),420)*env(9000,.004,.03)*3)
    if k==3:add(o,modes(.35,[1420,2740,4450,6900],[.07,.05,.03,.02],[1,.6,.4,.2]));add(o,lp(nz(9000),380)*env(9000,.001,.02)*3)
    o=norm(o,1);add(o,b,.012);return fade(norm(o,.7))
for k in range(4):save(f'drop{k}',item(k),72)
# the speakers in the ceiling
def tin(x,g=2.2):return bp(np.tanh(bp(x,330,3500,3)*g),300,3800,2)
def bell(f,d=1.8):return modes(d,[f,f*2.0,f*2.99,f*4.1],[.7,.45,.25,.12],[1,.45,.2,.1])*np.minimum(t(d)/.004,1)
def warp(x,am=.004,f=(.31,.83)):i=np.arange(len(x));q=i/SR;return np.interp(np.clip(i+am*SR*np.sin(2*np.pi*f[0]*q)+am*.4*SR*np.sin(2*np.pi*f[1]*q),0,len(x)-1),i,x)
ch=np.zeros(int(2.6*SR));add(ch,bell(659.3));add(ch,bell(523.3),.42);save('chime',fade(room(tin(norm(warp(ch),.8)),.5,1.8),.004,.3),72)
# shop music, slow and a little out of tune: our own melody on a soft organ and a plucked bass
bpm=74;bt=60/bpm;bars=8;L=int(bars*4*bt*SR);M=np.zeros(L+SR*3)
def organ(f,d,g=1.):
    x=t(d);o=sum(np.sin(2*np.pi*f*h*x+.3*h)*a for h,a in((1,1),(2,.5),(3,.18),(4,.22),(6,.06)));o*=1+.12*np.sin(2*np.pi*5.6*x);return o*np.minimum(x/.03,1)*np.minimum((d-x)/.12,1).clip(0,1)*g
def vib(f,d,g=1.):x=t(d);return (np.sin(2*np.pi*f*x)*np.exp(-x*1.6)+.35*np.sin(2*np.pi*f*4*x)*np.exp(-x*6))*(1+.25*np.sin(2*np.pi*4.6*x))*np.minimum(x/.003,1)*g
def bass(f,d,g=1.):x=t(d);return (np.sin(2*np.pi*f*x)+.4*np.sin(4*np.pi*f*x))*np.exp(-x*3)*np.minimum(x/.004,1)*g
m2f=lambda m:440*2**((m-69)/12)
CH=[[53,57,60,64],[52,55,59,62],[50,53,57,60],[55,59,62,65],[53,57,60,64],[52,56,59,62],[57,60,64,67],[50,54,57,60]];ML=[(0,72,1.5),(1.5,76,.5),(2,79,1),(3,77,1),(4,74,2.5),(6.5,71,.5),(7,72,1),(8,69,1.5),(9.5,72,.5),(10,76,2),(12,74,3),(16,72,1),(17,77,1),(18,81,1.5),(19.5,79,.5),(20,76,2),(22,80,2),(24,81,1),(25,79,1),(26,76,2),(28,74,1),(29,72,1),(30,66,2)]
for b,c in enumerate(CH):
    for q in(0,2):[add(M,organ(m2f(k),bt*1.9,.16),float((b*4+q)*bt)) for k in c]
    add(M,bass(m2f(c[0]-12),bt*2,.6),float(b*4*bt));add(M,bass(m2f(c[2]-12),bt*2,.45),float((b*4+2)*bt))
    for q in(1,3):n=int(.16*SR);add(M,hp(nz(n),4500)*env(n,.02,.03)*.07,float((b*4+q)*bt))
for b,k,d in ML:add(M,vib(m2f(k),2.2,.5),float(b*bt))
M[:SR*3]+=M[L:L+SR*3];M=M[:L];M=warp(np.r_[M,M],.0075,(.19,.53))[:L+SR//2];M=tin(norm(M,.8),1.6);W=room(M,.55,.01)[:len(M)];W+=bp(nz(len(W)),600,3000)[:,None]*.004;save('muzak',loop(norm(W,.6),.5),72,2)
# voices
import kokoro_onnx,json
k=kokoro_onnx.Kokoro('/tmp/tts/kokoro-v1.0.onnx','/tmp/tts/voices-v1.0.bin');dur={}
def say(tx,sp,v):
    a,r=k.create(tx,voice=v,speed=sp,lang='en-us');a=np.asarray(a,float);return resample_poly(a,SR,r)
os.makedirs(OUT+'v',exist_ok=True)
PA=[('p1',"Attention, shoppers. Duskmart is now closed. Please bring your final purchases to the front.",.92),('p2',"Attention, shoppers. If a member of staff offers to help you, please do not answer.",.90),('p3',"We would like to remind you that Duskmart has no night staff.",.90),('p4',"Clean up. Aisle. Every aisle.",.80),('p5',"All your items are paid for. The doors are open. Please leave now.",.95),('p6',"Attention. He has seen you.",.86),('p7',"Shoppers, the lights in this area will now go out. Thank you for your patience.",.90),('p8',"Would the person hiding in the store please come to the front.",.86),('p9',"One item left. He knows which one.",.86)]
for n,tx,sp in PA:
    a=norm(say(tx,sp,'af_nicole' if 0 else 'af_heart'),1);a=tin(warp(a,.0016,(.7,1.9)),3.);b=np.zeros(int(1.5*SR)+len(a));add(b,tin(norm(warp(ch),.8))*.55);add(b,a*.85,1.35);y=room(norm(b,.8),.5,1.6);save('v/'+n,fade(norm(y,.85),.004,.4),64,2);dur[n]=round(len(a)/SR+1.35,2)
# him: a friendly shop voice with something under it
GV=[('g1',"Can I help you find something?",.80),('g2',"Hello. Welcome in.",.76),('g3',"Did you find everything you were looking for?",.80),('g4',"We are closed.",.72),('g5',"There you are.",.72),('g6',"No running in the store.",.84),('g7',"Let me help you with that.",.80),('g8',"Come back.",.70)]
for n,tx,sp in GV:
    a=norm(say(tx,sp,'am_michael'),1);x=np.arange(len(a))/SR;lo=np.interp(np.arange(0,len(a),.72),np.arange(len(a)),a);w=np.interp(np.clip(np.arange(len(a))+SR*.004*np.sin(2*np.pi*4.3*x)+SR*.003*np.sin(2*np.pi*.9*x),0,len(a)-1),np.arange(len(a)),a)
    m=np.r_[w*(1+.35*np.sin(2*np.pi*27*x)),np.zeros(int(.6*SR))];add(m,lo[:len(m)],.025,.6);m=soft(norm(lp(m,4200),1),1.7);save('v/'+n,fade(room(norm(m,.85),.22,1.2),.03,.3),72);dur[n]=round(len(a)/SR,2)
json.dump(dict(dur=dur,text={n:x for n,x,_ in PA+GV}),open('voice.json','w'));print(dur)
# doors, lights, the box you hide in
a=bp(nz(int(1.7*SR)),200,1500)*np.sin(np.pi*t(1.7)[:int(1.7*SR)]/1.7)**.7*.4;add(a,lp(nz(9000),260)*env(9000,.002,.04)*6,1.55);add(a,sheet(.5,120,20,.1,3000,.6),1.55);save('doors',fade(room(norm(a,.7),.4)),72)
a=np.zeros(int(.7*SR));[add(a,bp(nz(2600),260,2200)*env(2600,.006,.018)*R(.4,1),float(R(0,.5))) for _ in range(9)];save('box',fade(norm(a,.6)),64)
x=t(1.6);z=np.sin(2*np.pi*np.cumsum(np.interp(x,[0,1.6],[118,31]))/SR)*np.interp(x,[0,.1,1.6],[.8,.7,0]);a=norm(sheet(1.6,70,50,.35,4200,.7),1)*.9+z*.7;add(a,hp(nz(9000),2500)*env(9000,.0005,.02),0.,1.2);save('dark',fade(room(norm(a,.85),.4,1.6)),80)
