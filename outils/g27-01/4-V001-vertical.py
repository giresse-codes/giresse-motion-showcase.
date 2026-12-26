import cv2,glob,numpy as np,json,sys,subprocess
from multiprocessing import Pool
U=glob.glob('/root/.claude/uploads/*/')[0]
K=1080*4/3/756; OW,OH=1440,2560
up=lambda a:cv2.resize(a,(OW,OH),interpolation=cv2.INTER_CUBIC)
I=np.clip(up(cv2.imread(glob.glob(U+'2133*')[0])),0,255).astype(np.float32)
P=up(cv2.imread('plate1.png')).astype(np.float32)
Mb=cv2.GaussianBlur(up(np.load('mask1.npy').astype(np.float32)),(0,0),1.6)
Mb=np.clip((Mb-.35)/.45,0,1)
Yb=np.arange(OH)[:,None]/K
dome=Mb*(Yb<600)                      # pain du haut seul
o,s=json.load(open('t1.json'));o=np.array(o);s=np.array(s)
x=np.arange(240.)
def sm(v,k): return np.convolve(np.pad(v,k,mode='edge'),np.hanning(2*k+3)[1:-1]/np.hanning(2*k+3).sum(),'valid')
dx=sm(o[:,1],6);dy=sm(o[:,2],4)
r=o[:,5].copy();r[:10]=np.linspace(0,-1,10)
r=sm(cv2.medianBlur(r.astype(np.float32),5).ravel(),1);r[0]=0
yy=np.arange(OH,dtype=np.float32)[:,None]
larg=dome.sum(1)
def cale(i):  # apres l'atterrissage : meme largeur de pain au raccord
    A=cv2.imread(f'v1/{i+1:03d}.png').astype(np.float32);sc=s[i]*K
    L=[]
    for row in range(18,50,4):
        bg=np.median(np.r_[A[row,150:260],A[row,1040:1130]],axis=0)
        w=(np.linalg.norm(A[row]-bg,axis=1)>45).sum()*sc
        yv=(696-dy[i]-400*s[i])*K+row*sc
        c=np.argmax(larg>=w);L.append((yv-c)/K)
    return float(np.median(L))
import os
if os.path.exists('r2.npy'): r[141:]=np.load('r2.npy')

def frame(i):
    A=cv2.imread(f'v1/{i+1:03d}.png');A=cv2.addWeighted(A,1.35,cv2.GaussianBlur(A,(0,0),1.3),-.35,0)
    tx=(377.8-dx[i]-640*s[i])*K;ty=(696-dy[i]-400*s[i])*K;sc=s[i]*K
    V=cv2.warpAffine(A,np.float32([[sc,0,tx],[0,sc,ty]]),(OW,OH),flags=cv2.INTER_CUBIC,borderMode=cv2.BORDER_REPLICATE).astype(np.float32)
    y0=ty;y1=ty+720*sc
    B=P.copy()
    if True:
        d=np.float32([[1,0,0],[0,1,r[i]*K]])
        a=cv2.warpAffine(dome,d,(OW,OH))[...,None];Id=cv2.warpAffine(I,d,(OW,OH),borderMode=cv2.BORDER_REPLICATE)
        T=P*(1-a)+Id*a
    else: T=P
    # bas : l'image fixe (socle, dessous du pain)
    B=np.where(yy[...,None]<(y0+y1)/2,T,I)
    # raccord de couleur au bord haut et bas (basse frequence, fond seulement)
    for ye,sg in((y0+10,1),(y1-14,-1)):
        ye=int(np.clip(ye,0,OH-12));dif=(B[ye:ye+8]-V[ye:ye+8]).mean(0)
        ok=(np.abs(dif).max(1)<30).astype(np.float32)[:,None]
        n=cv2.GaussianBlur((dif*ok)[None],(0,0),40)[0];w=cv2.GaussianBlur(ok[None],(0,0),40)[0].reshape(-1,1)
        c=n/np.maximum(w,.45)
        f=np.clip(1-np.abs(yy-ye)/260,0,1);f=f*f*(3-2*f)
        V=V+f[...,None]*c[None]
    fe=26 if i<141 else 44
    a=np.clip((yy-y0-3)/fe,0,1)*np.clip((y1-4-yy)/fe,0,1);a=(a*a*(3-2*a))[...,None]
    return np.clip(B*(1-a)+V*a,0,255).astype(np.uint8)
if __name__=='__main__':
    if len(sys.argv)>1:
        f=[frame(int(k)) for k in sys.argv[1:]]
        cv2.imwrite('a/c.png',np.hstack([cv2.resize(q,None,fx=.4,fy=.4,interpolation=cv2.INTER_AREA)[250:830] for q in f]))
    else:
        w=subprocess.Popen('ffmpeg -v error -y -f rawvideo -pix_fmt bgr24 -s 1440x2560 -r 30 -i - -vf scale=out_color_matrix=bt709:out_range=tv -c:v libx264 -crf 15 -preset veryfast -g 5 -pix_fmt yuv420p -colorspace bt709 -color_primaries bt709 -color_trc bt709 V1.mp4'.split(),stdin=subprocess.PIPE)
        with Pool(4) as p:
            for q in p.imap(frame,range(240),chunksize=4): w.stdin.write(q.tobytes())
        w.stdin.close();w.wait()
        json.dump((r).tolist(),open('dome.json','w'))
