from mh import *
V0,VT,F,FT,G=load()
R=['root','sp1','sp2','sp3','chest','neck1','neck2','head','jaw','eyeL','eyeR']
for s in 'LR':
    R+=[a+s for a in('clav','arm','fore','hand')]+[f'f{i}{j}{s}' for i in range(1,6) for j in range(1,4)]+[a+s for a in('thigh','shin','foot','toe')]
def red(b):
    p=b.split('.');n=p[0];s=p[1] if len(p)>1 else ''
    m={'root':'root','pelvis':'root','spine05':'sp1','spine04':'sp2','spine03':'sp3','spine02':'chest','spine01':'chest','breast':'chest','neck01':'neck1','neck02':'neck1','neck03':'neck2','jaw':'jaw','special04':'jaw','oris01':'jaw','oris02':'jaw','oris06' if s else '_':'jaw','oris07':'jaw'}
    if n in m:return m[n]
    if n.startswith('tongue'):return 'jaw'
    if n=='eye':return 'eye'+s
    if n.startswith('finger'):return 'f'+n[6]+n[8]+s
    for a,q in[('clavicle','clav'),('shoulder','clav'),('upperarm','arm'),('lowerarm','fore'),('wrist','hand'),('metacarpal','hand'),('upperleg','thigh'),('lowerleg','shin'),('foot','foot'),('toe','toe')]:
        if n.startswith(a):return q+s
    return 'head'
FIRST={'root':'root','sp1':'spine05','sp2':'spine04','sp3':'spine03','chest':'spine02','neck1':'neck01','neck2':'neck03','head':'head','jaw':'jaw','eyeL':'eye.L','eyeR':'eye.R'}
PAR={'root':None,'sp1':'root','sp2':'sp1','sp3':'sp2','chest':'sp3','neck1':'chest','neck2':'neck1','head':'neck2','jaw':'head','eyeL':'head','eyeR':'head'}
for s in'LR':
    FIRST.update({f'clav{s}':f'clavicle.{s}',f'arm{s}':f'upperarm01.{s}',f'fore{s}':f'lowerarm01.{s}',f'hand{s}':f'wrist.{s}',f'thigh{s}':f'upperleg01.{s}',f'shin{s}':f'lowerleg01.{s}',f'foot{s}':f'foot.{s}',f'toe{s}':f'toe2-1.{s}'})
    PAR.update({f'clav{s}':'chest',f'arm{s}':f'clav{s}',f'fore{s}':f'arm{s}',f'hand{s}':f'fore{s}',f'thigh{s}':'root',f'shin{s}':f'thigh{s}',f'foot{s}':f'shin{s}',f'toe{s}':f'foot{s}'})
    for i in range(1,6):
        for j in range(1,4):FIRST[f'f{i}{j}{s}']=f'finger{i}-{j}.{s}';PAR[f'f{i}{j}{s}']=f'hand{s}' if j==1 else f'f{i}{j-1}{s}'
W=weights(V0,F,G,red,R)
def stretch(V,J,items):
    """items: bone -> (length factor, thickness factor); children follow"""
    M={}
    for b in R:
        P=M.get(PAR[b],np.eye(4)) if PAR[b] else np.eye(4)
        S=np.eye(3)
        if b in items:
            l,t=items[b][:2];a=unit(items[b][2](J) if len(items[b])>2 else J[b+'_t']-J[b]);S=t*np.eye(3)+(l-t)*np.outer(a,a)
        A=np.eye(4);A[:3,:3]=S;A[:3,3]=J[b]-S@J[b]
        M[b]=(P@A) # vertices of b
    # children must not inherit the scale, only the move
    M2={}
    def go(b,off):
        A=np.eye(3);
        if b in items:
            l,t=items[b][:2];a=unit(items[b][2](J) if len(items[b])>2 else J[b+'_t']-J[b]);A=t*np.eye(3)+(l-t)*np.outer(a,a)
        M2[b]=(A,J[b]-A@J[b]+off)
        for c in R:
            if PAR[c]==b:go(c,A@J[c]+M2[b][1]-J[c])
    go('root',np.zeros(3))
    O=np.zeros_like(V)
    for k,b in enumerate(R):
        A,o=M2[b];O+=W[:,k:k+1]*(V@A.T+o)
    return O
def joints(V):
    J={b:joint(V,FIRST[b]) for b in R}
    e={'root':'sp1','sp1':'sp2','sp2':'sp3','sp3':'chest','chest':'neck1','neck1':'neck2','neck2':'head'}
    for s in'LR':e.update({f'clav{s}':f'arm{s}',f'arm{s}':f'fore{s}',f'fore{s}':f'hand{s}',f'hand{s}':f'f31{s}',f'thigh{s}':f'shin{s}',f'shin{s}':f'foot{s}',f'foot{s}':f'toe{s}'});e.update({f'f{i}{j}{s}':f'f{i}{j+1}{s}' for i in range(1,6) for j in(1,2)})
    for b in R:J[b+'_t']=J[e[b]] if b in e else joint(V,FIRST[b],'tail')
    return J
sm=lambda a,b,x:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))
BODY=np.array(sorted({i for f,g in zip(F,G) if g=='body' for i in f}))
