"""Vidéo 2 : complète les images manquantes (caméra lente calculée 1 image sur 3 ou 4) par flux optique, puis encode les clips.
python3 outils/g27-02/fluidifie.py <dossier des images> <plan> ..."""
import cv2, numpy as np, glob, re, subprocess, sys
cv2.setNumThreads(2)
src = sys.argv[1]; W, H = 1080, 1920
dis = cv2.DISOpticalFlow_create(cv2.DISOPTICAL_FLOW_PRESET_MEDIUM)
def lit(f): return cv2.resize(cv2.imread(f), (W, H), interpolation=cv2.INTER_LANCZOS4)
def petit(x): return cv2.cvtColor(cv2.resize(x, (W//2, H//2), interpolation=cv2.INTER_AREA), cv2.COLOR_BGR2GRAY)
gx, gy = np.meshgrid(np.arange(W, dtype=np.float32), np.arange(H, dtype=np.float32))
def flux(a, b):
    f = dis.calc(petit(a), petit(b), None); return cv2.resize(f, (W, H))*2
def deplace(x, f, k): return cv2.remap(x, gx-f[..., 0]*k, gy-f[..., 1]*k, cv2.INTER_CUBIC, borderMode=cv2.BORDER_REPLICATE)
for plan in sys.argv[2:]:
    im = {int(re.search(r'(\d+)\.jpg', f)[1]): f for f in glob.glob(f'{src}/{plan}[0-9]*.jpg')}; ks = sorted(im)
    p = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'bgr24', '-s', f'{W}x{H}', '-r', '30', '-i', '-', '-vf', 'scale=out_color_matrix=bt709:out_range=tv,unsharp=5:5:0.5', '-c:v', 'libx264', '-preset', 'fast', '-crf', '14', '-g', '10', '-pix_fmt', 'yuv420p', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-color_range', 'tv', '-movflags', '+faststart', f'public/g27-02/{plan}.mp4'], stdin=subprocess.PIPE)
    a = lit(im[ks[0]]); n = 0
    for i, j in zip(ks, ks[1:]+[None]):
        p.stdin.write(a.tobytes()); n += 1
        if j is None: break
        b = lit(im[j]); d = j-i
        if d > 1:
            ab, ba = flux(a, b), flux(b, a)
            for m in range(1, d):
                k = m/d; p.stdin.write(cv2.addWeighted(deplace(a, ab, k), 1-k, deplace(b, ba, 1-k), k, 0).tobytes()); n += 1
        a = b
    p.stdin.close(); assert p.wait() == 0; print(plan, ks[0], ks[-1], n, flush=True)
