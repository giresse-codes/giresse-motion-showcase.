# Mix final : voix + bruitages (+ musique) a -14 LUFS, crete -1 dBTP
import subprocess,json,re,sys
def lufs(f):
    o=subprocess.run(['ffmpeg','-hide_banner','-i',f,'-af','loudnorm=print_format=json','-f','null','-'],capture_output=True,text=True).stderr
    j=json.loads(o[o.rindex('{'):]);return float(j['input_i']),float(j['input_tp'])
src,dst=sys.argv[1:3];g=-14-lufs(src)[0]
for _ in range(5):
    subprocess.run(['ffmpeg','-v','error','-y','-i',src,'-af',f'volume={g}dB,aresample=192000,alimiter=limit=0.82:level=0:attack=4:release=80,aresample=48000','-c:a','pcm_s16le',dst],check=True)
    i,tp=lufs(dst)
    if abs(i+14)<.1:break
    g+=-14-i
print(dst,'LUFS',i,'dBTP',tp)
