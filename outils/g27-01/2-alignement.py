import cv2,glob,numpy as np,json,sys
from multiprocessing import Pool
U=glob.glob('/root/.claude/uploads/*/')[0]
def ref(which):
    R=cv2.imread(glob.glob(U+which)[0]);return R
def job(a):
    d,i,which,y0,y1=a
    R=ref(which);A=cv2.imread(f'{d}/{i:03d}.png')
    mk=np.zeros(R.shape[:2],np.uint8);mk[y0:y1]=255
    o=cv2.SIFT_create(5000);k1,d1=o.detectAndCompute(R,mk);k2,d2=o.detectAndCompute(A,None)
    m=[x for x,y in cv2.BFMatcher().knnMatch(d2,d1,k=2) if x.distance<.78*y.distance]
    M,inl=cv2.estimateAffinePartial2D(np.float32([k2[x.queryIdx].pt for x in m]),np.float32([k1[x.trainIdx].pt for x in m]),ransacReprojThreshold=2.5)
    return [i,float(np.hypot(M[0,0],M[1,0])),float(np.degrees(np.arctan2(M[1,0],M[0,0]))),float((M@[640,400,1])[0]),float((M@[640,400,1])[1]),int(inl.sum())]
if __name__=='__main__':
    for d,w,a,b in(('v1','2133*',700,930),('v2','3545*',560,1200)):
        with Pool(4) as p: r=p.map(job,[(d,i,w,a,b) for i in range(1,241)])
        json.dump(r,open(d+'.json','w'))
        for x in r[::12]: print(d,[round(q,3) for q in x])
