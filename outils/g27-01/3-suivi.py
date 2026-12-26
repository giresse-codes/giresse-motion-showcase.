import cv2,glob,numpy as np,json
from multiprocessing import Pool
U=glob.glob('/root/.claude/uploads/*/')[0]
I=cv2.imread(glob.glob(U+'2133*')[0]);P=cv2.imread('plate1.png');K=1.90476
r=np.array(json.load(open('v1.json')))
x=r[:,0];w=r[:,5]
s=np.polyval(np.polyfit(x,r[:,1],3,w=w),x)
def warp(A,s,tx,ty,k=1):
    M=np.float32([[s*k,0,(tx-640*s)*k],[0,s*k,(ty-400*s)*k]]);return cv2.warpAffine(A,M,(int(756*k),int(1344*k)),flags=cv2.INTER_CUBIC,borderMode=cv2.BORDER_REPLICATE)
def job(i):
    A=cv2.imread(f'v1/{i+1:03d}.png');W=warp(A,s[i],377.8,696,2)
    T=cv2.resize(I,None,fx=2,fy=2)[2*795:2*868,2*110:2*640]
    R=cv2.matchTemplate(W[2*770:2*893,2*100:2*650],T,cv2.TM_CCOEFF_NORMED);_,v,_,l=cv2.minMaxLoc(R)
    dx=(l[0]-20)/2;dy=(l[1]-50)/2
    # position du bas du pain du haut, colonnes de gauche et de droite
    W=warp(A,s[i],377.8-dx,696-dy)
    D=np.linalg.norm(cv2.GaussianBlur(W,(0,0),1).astype(float)-P,axis=2)>42
    top=int(696-dy-400*s[i])+4
    def bas(D,cols,t):
        o=[]
        for c in cols:
            y=t
            while y<640 and not D[y:y+6,c].all(): y+=1
            while y<640 and D[y:y+3,c].any(): y+=1
            if y<640:o.append(y)
        return float(np.median(o)) if o else 999.
    D0=np.linalg.norm(I.astype(float)-P,axis=2)>42
    L=range(146,156);Rr=range(600,610)
    return [i,dx,dy,v,bas(D,L,top)-bas(D0,L,560),bas(D,Rr,top)-bas(D0,Rr,560),top]
with Pool(4) as p:o=p.map(job,range(240))
json.dump([o,s.tolist()],open('t1.json','w'))
for q in o[::8]:print([round(z,2) for z in q])
