import cv2,glob,numpy as np
U=glob.glob('/root/.claude/uploads/*/')[0]
I=cv2.imread(glob.glob(U+'2133*')[0]); H,W=I.shape[:2]
yy,xx=np.mgrid[0:H,0:W].astype(np.float32)
# masque grossier du burger -> GrabCut
m=np.full((H,W),cv2.GC_BGD,np.uint8)
m[400:932,88:664]=cv2.GC_PR_BGD
hsv=cv2.cvtColor(I,cv2.COLOR_BGR2HSV)
# zones sures
poly=np.array([[378,425],[480,440],[580,520],[600,575],[575,610],[575,660],[610,700],[600,780],[590,880],[520,905],[378,912],[230,905],[160,870],[150,780],[150,710],[180,660],[185,610],[150,575],[165,520],[260,440]])
cv2.fillPoly(m,[poly],cv2.GC_FGD)
dist=np.linalg.norm(cv2.cvtColor(I,cv2.COLOR_BGR2LAB).astype(float)-cv2.cvtColor(cv2.GaussianBlur(I,(0,0),1),cv2.COLOR_BGR2LAB)[:, :1].astype(float).mean(axis=(0,1)),axis=2)
sub=m[400:932,88:664];d=dist[400:932,88:664]
sub[(sub==cv2.GC_PR_BGD)&(d>38)]=cv2.GC_PR_FGD
cv2.grabCut(I,m,None,np.zeros((1,65)),np.zeros((1,65)),6,cv2.GC_INIT_WITH_MASK)
M=((m==1)|(m==3)).astype(np.uint8)
n,l,s,_=cv2.connectedComponentsWithStats(M);M=(l==1+np.argmax(s[1:,4])).astype(np.uint8)
c,_=cv2.findContours(M,cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE);M[:]=0;cv2.drawContours(M,c,-1,1,-1)
np.save('mask1.npy',M)
M_=M.copy();cv2.ellipse(M_,(152,694),(26,40),0,0,360,1,-1)
D=cv2.dilate(M,np.ones((21,21)))
# fond : polynome degre 4 sur les pixels hors burger, au-dessus du socle
ok=(D==0)&(yy<835)
def base(x,y):
    x=(x-W/2)/W;y=(y-450)/900
    return np.stack([x**i*y**j for i in range(5) for j in range(5-i)],-1)
B=base(xx,yy);sel=np.random.RandomState(0).permutation(np.flatnonzero(ok))[:60000]
P=I.astype(np.float32).copy()
co,_,_,_=np.linalg.lstsq(B.reshape(-1,B.shape[-1])[sel],P.reshape(-1,3)[sel],rcond=None)
F=(B.reshape(-1,B.shape[-1])@co).reshape(H,W,3)
# morceaux de fromage oublies : ecart net au fond, colles au burger
dd=np.linalg.norm(I.astype(float)-F,axis=2)
M2=((dd>26)&(cv2.dilate(M,np.ones((41,41)))>0)&(yy<850)).astype(np.uint8)
M=cv2.morphologyEx(M|M2,cv2.MORPH_OPEN,np.ones((3,3),np.uint8))
n,l,s_,_=cv2.connectedComponentsWithStats(M);M=(l==1+np.argmax(s_[1:,4])).astype(np.uint8)
np.save('mask1.npy',M)
M_=M.copy();cv2.ellipse(M_,(152,694),(26,40),0,0,360,1,-1)
# correction douce : le residu du bord est diffuse dans le trou
D=cv2.dilate(M_,np.ones((9,9)));R=(P-F);w=((D==0)&(yy<838)).astype(np.float32)[...,None]
acc=np.zeros_like(R);left=np.ones((H,W,1),np.float32)
for sg in (6,14,35,90,250):
    n_=cv2.GaussianBlur(R*w,(0,0),sg);d_=cv2.GaussianBlur(w,(0,0),sg)[...,None]
    k=np.clip(d_/.25,0,1);acc+=left*k*n_/np.maximum(d_,1e-4);left=left*(1-k)
F=F+acc
# dessus du socle : ellipse
E=((xx-378)/301)**2+((yy-895)/53)**2
gl=I[890:900,92:110].mean((0,1));gr=I[888:898,640:662].mean((0,1))
t=np.clip((xx-100)/(650-100),0,1)[...,None];t=(t*t*(3-2*t)*.5+t*.5)*.6
T=gl*(1-t)+gr*t + (( yy-895)/53*2.5)[...,None]
top=np.clip((1-np.sqrt(E))*53/1.2+.5,0,1)[...,None]
fill=F*(1-top)+T*top
r=np.random.RandomState(1).normal(0,1.0,(H,W,1)).astype(np.float32)
a=cv2.GaussianBlur(cv2.dilate(M_,np.ones((7,7))).astype(np.float32),(0,0),2.2)[...,None]
a=np.maximum(a,cv2.dilate(M,np.ones((5,5)))[...,None])
# ombre de contact autour du pain : rebord visible -> on remplace tout le dessus derriere y<930
inner=np.clip((.93-E)*18,0,1)[...,None]
a=np.maximum(a,inner)
P=P*(1-a)+(fill+r)*a
cv2.imwrite('plate1.png',np.clip(P,0,255).astype(np.uint8))
g=I.copy();g[M==0]=(200,60,30)
cv2.imwrite('a/p.png',np.hstack([np.clip(P,0,255).astype(np.uint8),g]))
