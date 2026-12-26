import cv2,numpy as np,json,subprocess
R='/home/user/giresse-motion-showcase./public/g27-01/'
def fr(n):
    subprocess.run(['ffmpeg','-v','error','-y','-i','V1.mp4','-vf',f'select=eq(n\\,{n})','-frames:v','1','a/f.png'],check=True);return cv2.imread('a/f.png')
P1=cv2.imread('plate1.png');P=cv2.resize(P1,(1440,2560),interpolation=cv2.INTER_CUBIC)
def matte(A,poly=None):
    s=cv2.resize(A,(756,1344),interpolation=cv2.INTER_AREA)
    d=np.linalg.norm(cv2.GaussianBlur(s,(0,0),.8).astype(float)-P1,axis=2);d[945:]=0
    m=np.where(d>95,cv2.GC_FGD,np.where(d>30,cv2.GC_PR_FGD,cv2.GC_BGD)).astype(np.uint8)
    cv2.grabCut(s,m,None,np.zeros((1,65)),np.zeros((1,65)),3,cv2.GC_INIT_WITH_MASK)
    M=((m==1)|(m==3)).astype(np.uint8);c,_=cv2.findContours(M,cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE)
    M[:]=0
    for q in c:
        if cv2.contourArea(q)>300: cv2.drawContours(M,[q],-1,1,-1)
    a=cv2.GaussianBlur(cv2.resize(M.astype(np.float32),(1440,2560),interpolation=cv2.INTER_CUBIC),(0,0),2.2)
    return np.clip((a-.5)/.4,0,1)
ex=fr(111);am=matte(ex)
m1=cv2.GaussianBlur(cv2.resize(np.load('mask1.npy').astype(np.float32),(1440,2560),interpolation=cv2.INTER_CUBIC),(0,0),2.2);m1=np.clip((m1-.5)/.4,0,1)
dm=m1.copy();dm[int(600*1.905):]=0;dd=json.load(open('dome.json'))[111]*1.90476
am=np.maximum(am,cv2.warpAffine(dm,np.float32([[1,0,0],[0,1,dd]]),(1440,2560)));low=np.arange(2560)[:,None]>1640;am=np.where(low,m1,am)
cv2.imwrite(R+'eclate.jpg',ex,[1,93])
cv2.imwrite(R+'socle-jaune.jpg',P,[1,93])
C=30;cells=[]
for r in range(2560//C):
    for c in range(1440//C):
        a=am[r*C:r*C+C,c*C:c*C+C]
        if a.mean()>.3:
            col=(ex[r*C:r*C+C,c*C:c*C+C].astype(float)*a[...,None]).sum((0,1))/a.sum()
            cells.append([c,r,int(col[2]),int(col[1]),int(col[0])])
json.dump(dict(taille=C,cases=cells),open('/home/user/giresse-motion-showcase./src/videos/g27/v01/carres.json','w'),separators=(',',':'))
print(len(cells))
L=(P.astype(np.float32)@[.114,.587,.299]);L/=np.median(L[:900])
for n,(r,g,b) in dict(bleu=(24,72,226),vert=(26,186,84)).items():
    k=np.clip(L,0,2)[...,None]**1.15;q=np.array([b,g,r],np.float32)*k
    q=q+np.clip(k-1,0,1)*60
    cv2.imwrite(R+f'socle-{n}.jpg',np.clip(q,0,255).astype(np.uint8),[1,93])
I3=cv2.imread(R+'../banque-veo/I003-burger-photo-ratee.png');I3=cv2.resize(I3,(1440,2560),interpolation=cv2.INTER_CUBIC)
sat=cv2.cvtColor(I3,cv2.COLOR_BGR2HSV)[...,1];mt=np.where((np.arange(2560)[:,None]>1690)&(sat<95),0,m1).astype(np.float32);mt=np.clip((cv2.GaussianBlur(mt,(0,0),1.5)-.55)/.35,0,1)
cv2.imwrite(R+'burger-terne.png',np.dstack([I3,(mt*255).astype(np.uint8)]))
I1=cv2.resize(cv2.imread(R+'../banque-veo/I001-burger-jaune.png'),(1440,2560),interpolation=cv2.INTER_CUBIC)
cv2.imwrite(R+'burger.png',np.dstack([I1,(m1*255).astype(np.uint8)]))
cv2.imwrite(R+'pain-haut.png',np.dstack([I1,(dm*255).astype(np.uint8)]))
def on(f,bg):
    q=cv2.imread(R+f,-1).astype(float);a=q[...,3:]/255;return q[...,:3]*a+cv2.imread(R+bg)*(1-a)
cv2.imwrite('a/as.png',np.hstack([cv2.resize(z.astype(np.uint8),None,fx=.35,fy=.35,interpolation=cv2.INTER_AREA) for z in(ex*am[...,None]+(1-am[...,None])*200,on('burger.png','socle-bleu.jpg'),on('burger-terne.png','socle-bleu.jpg'),cv2.imread(R+'socle-vert.jpg'),P)])[150:750])
