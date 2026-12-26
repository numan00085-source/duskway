import numpy as np,json,kokoro_onnx,sys
sys.argv=['x'];src=open('sfx.py').read().split('# ---- the player')[0];exec(src)
V=OUT+'v/';os.makedirs(V,exist_ok=True)
L=[ # id, text, speed
('n1a',"Radio check. This is Mara, at the desk. You're in the crawl shafts above Ward Six.",1.0),
('n1b',"The junction boxes are down. Fix them, and the intake hatch will open. Should be an easy night.",1.0),
('n1c',"And stay quiet up there. The old staff always said the ducts carry sound. All of it.",.96),
('n2a',"Me again. They want the dry floor back on. Three boxes this time.",1.0),
('n2b',"The last technician left his tools up there. He never came back for them.",.94),
('n3a',"Listen to me. Last night, you answered the radio, and I wasn't at the desk.",.95),
('n3b',"If you hear my voice inside the ducts... that isn't me.",.88),
('n4a',"The main line is dead. You'll have almost no light tonight.",.97),
('n4b',"It doesn't see well. It listens. Hold your breath when it's close.",.94),
('n5a',"This is the last shift. The intake is on the far side. After that, they seal it.",.96),
('n5b',"Whatever is in there, it knows it too.",.90),
('nxa',"They unsealed it. I'm sorry. They're asking for you.",.94),
('box1',"I'm getting power on that line. Good work.",1.02),
('box2',"That's another one. Keep going.",1.02),
('box3',"Lights are coming up on my board.",1.0),
('all',"That's all of them. The hatch is unlocked. Get out of there.",1.06),
('see',"What was that? I heard something on your end.",1.04),
('hide',"Get into a side duct. Close the grille. Don't breathe.",1.06),
('low',"Your torch is getting weak. Look for a battery.",1.0),
('out1',"I see you on the camera. You're out. You're out.",.98),
('out5',"They're welding it shut now. Go home. Please.",.92),
('dead1',"Hello? ... Are you still there?",.90),
('dead2',"Come in. Please, come in.",.92),
('dead3',"I can still hear you crawling.",.86)]
M=[('m1',"I'm over here.",.80),('m2',"It's only me.",.78),('m3',"Radio check.",.80),('m4',"Come closer.",.74),('m5',"Are you still there?",.80),('m6',"Don't turn on the light.",.78),('m7',"I can hear you breathing.",.76)]
k=kokoro_onnx.Kokoro('/tmp/tts/kokoro-v1.0.onnx','/tmp/tts/voices-v1.0.bin');dur={}
def say(tx,sp,v='af_heart'):
    a,r=k.create(tx,voice=v,speed=sp,lang='en-us');a=np.asarray(a,float);return resample_poly(a,SR,r)
def sv(n,x,k_=48):save('v/'+n,x,k_)
for n,tx,sp in L:
    a=norm(say(tx,sp),1);a=bp(a,420,3100,4);a=np.tanh(a*3.2);e=lp(np.abs(a),12);noise=bp(nz(len(a)),700,3600)*.045*(1+1.2*e);a=a*.8+noise
    pre=np.zeros(int(.16*SR));sq=bp(nz(int(.09*SR)),900,3400)*.35;a=np.r_[pre+bp(nz(len(pre)),700,3600)*.045,a,bp(nz(int(.12*SR)),700,3600)*.045];a=np.r_[sq*np.linspace(.6,1,len(sq)),a,sq*np.linspace(1,0,len(sq))];sv(n,fade(norm(bp(a,380,3400),.8)));dur[n]=round(len(a)/SR,2)
for n,tx,sp in M: # the same voice, but from a throat that is not made for it
    a=norm(say(tx,sp),1);lo=np.interp(np.arange(0,len(a),.80),np.arange(len(a)),a);x=np.arange(len(a))/SR;wob=np.interp(np.clip(np.arange(len(a))+SR*.0045*np.sin(2*np.pi*5.1*x)+SR*.003*np.sin(2*np.pi*1.3*x),0,len(a)-1),np.arange(len(a)),a);m=wob*.9;m=m*(1+.55*np.sin(2*np.pi*31*x))
    m=np.r_[m,np.zeros(int(.4*SR))];add(m,lo[:len(m)],.03,.55);r=rattle(len(m)/SR,30,9,.1)[:len(m)] if False else 0;m=norm(m,1)
    rev=fftconvolve(m[::-1],IR)[:len(m)+20000][::-1];rev=norm(rev,.35);o=np.zeros(len(rev));o+=rev;o[-len(m):]+=m*.8;sv(n,fade(norm(wet(lp(o,3600),.6,1.2),.8),.05,.3));dur[n]=round(len(o)/SR,2)
json.dump(dict(dur=dur,text={n:t for n,t,_ in L}),open('/home/claude/horror/game/src/voice.json','w'),indent=0);print(dur)
