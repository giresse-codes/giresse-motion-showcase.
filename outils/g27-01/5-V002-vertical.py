import cv2,glob,numpy as np,json,sys,subprocess
from multiprocessing import Pool
U=glob.glob('/root/.claude/uploads/*/')[0]
K=1080/756;OW,OH=1080,1920
R=cv2.imread(glob.glob(U+'3545*')[0]);Iu=cv2.resize(R,(OW,OH),interpolation=cv2.INTER_CUBIC).astype(np.float32)
r=np.array(json.load(open('v2.json')));x=np.arange(240.)
def fit(v,d):
    ok=r[:,5]>14
    for _ in range(4):
        p=np.polyfit(x[ok],v[ok],d);e=np.abs(np.polyval(p,x)-v);ok=ok&(e<3*np.median(e[ok])+1e-6)
    return np.polyval(p,x)
s=fit(r[:,1],5);tx=fit(r[:,3],8);ty=fit(r[:,4],6)
yy=np.arange(OH,dtype=np.float32)[:,None]
def frame(i,stab=.6):
    # la camera glisse de gauche a droite : on garde une partie de ce mouvement
    A=cv2.imread(f'v2/{i+1:03d}.png');A=cv2.addWeighted(A,1.7,cv2.GaussianBlur(A,(0,0),1.4),-.7,0)
    sc=s[i]*K;X=(tx[i]-640*s[i])*K;Y=(ty[i]-400*s[i])*K
    V=cv2.warpAffine(A,np.float32([[sc,0,X],[0,sc,Y]]),(OW,OH),flags=cv2.INTER_CUBIC,borderMode=cv2.BORDER_REPLICATE).astype(np.float32)
    y0,y1=Y,Y+720*sc
    B=Iu
    for ye,sg in((y0+12,1),(y1-16,-1)):
        ye=int(np.clip(ye,0,OH-12));d=(B[ye:ye+8]-V[ye:ye+8]).mean(0)[None]
        c=np.clip(cv2.GaussianBlur(d,(0,0),260)[0],-45,45)
        f=np.clip(1-np.abs(yy-ye)/300,0,1);V=V+(f*f*(3-2*f))[...,None]*c[None]
    fe=60
    a=np.clip((yy-y0-4)/fe,0,1)*np.clip((y1-6-yy)/fe,0,1);a=(a*a*(3-2*a))[...,None]
    return np.clip(B*(1-a)+V*a,0,255).astype(np.uint8)
if __name__=='__main__':
    if len(sys.argv)>1: cv2.imwrite('a/d.png',np.hstack([cv2.resize(frame(int(k)),None,fx=.4,fy=.4,interpolation=cv2.INTER_AREA) for k in sys.argv[1:]]))
    else:
        w=subprocess.Popen('ffmpeg -v error -y -f rawvideo -pix_fmt bgr24 -s 1080x1920 -r 30 -i - -vf scale=out_color_matrix=bt709:out_range=tv -c:v libx264 -crf 15 -preset veryfast -g 5 -pix_fmt yuv420p -colorspace bt709 -color_primaries bt709 -color_trc bt709 V2.mp4'.split(),stdin=subprocess.PIPE)
        with Pool(4) as p:
            for q in p.imap(frame,range(240),chunksize=4): w.stdin.write(q.tobytes())
        w.stdin.close();w.wait()
