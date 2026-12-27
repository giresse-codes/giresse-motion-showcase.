"""Vidéo 2 : mix complet et mix sans musique, plus la feuille de sons.
À gauche : son étouffé (passe-bas, décalé à gauche). À droite : clair. Tout vient de sons/banque/.
python3 outils/g27-02/son.py   (depuis la racine du dépôt)"""
import json, re, subprocess, os, tempfile
import numpy as np
SR = 48000; DUREE = 1856/30; N = int(DUREE*SR)
def net(w): return re.sub(r'[.,?…:]', '', w.lower())
M = json.load(open('src/videos/g27/v02/mots.json'))
def q(p):
    p = [net(w) for w in p.split()]
    return next(M[i]['s'] for i in range(len(M)) if [net(m['w']) for m in M[i:i+len(p)]] == p)
T = {k: q(v) for k, v in re.findall(r'(\w+): q\("([^"]+)"\)', open('src/videos/g27/v02/temps.ts').read())}
def lit(f, filtre='anull', ch=2):
    b = subprocess.run(['ffmpeg', '-v', 'error', '-i', f, '-af', filtre, '-ac', str(ch), '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True).stdout
    return np.frombuffer(b, np.float32).reshape(-1, ch).astype(float).copy()
ETOUFFE = 'lowpass=f=420,lowpass=f=700'
PIC = {k: float(v) for k, v in re.findall(r'"?([\w-]+)"?: ([\d.]+),', open('src/audio/Sfx.tsx').read().split('PIC')[1].split('};')[0])}
def pan(x, p):  # p de -1 (gauche) à 1 (droite)
    g = (np.sin((1+p)*np.pi/4)*2**.5, np.cos((1+p)*np.pi/4)*2**.5); return x*np.array([g[1], g[0]])

# (instant, effet, volume, durée, panoramique, étouffé, description)
C = [
 (1.1, 'tick', .5, .25, 0, 0, 'Chrono : 2'), (2.2, 'tick', .5, .25, 0, 0, 'Chrono : 1'),
 (T['onLogo']-.02, 'whoosh-rapide', .4, 1, 0, 0, 'Le logo grossit'),
 (T['onLogo']+.17, 'impact-grave-1', .34, 1.1, 0, 0, 'Il écrase le chrono'),
 (T['watch']+.05, 'whoosh-rapide', .4, 1, 0, 0, 'Retour aux deux pubs'),
 (T['two'], 'pop', .45, 1, -.5, 0, 'Pub 1'), (T['two']+.16, 'pop', .45, 1, .5, 0, 'Pub 2'),
 (T['salon'], 'pop', .3, 1, 0, 0, 'Même salon'), (T['song'], 'pop', .3, 1, 0, 0, 'Même chanson'), (T['day'], 'pop', .3, 1, 0, 0, 'Même jour'),
 (T['left']+.05, 'whoosh-lent', .7, 1.6, -.6, 1, 'La pub de gauche prend la place (étouffé)'),
 (T['spins']+.2, 'whoosh-lent', .7, 1.6, -.6, 1, 'Le logo tourne (étouffé)'),
 (T['sparkles']+.4, 'scintillement', .5, 1.3, -.6, 1, 'Il brille (étouffé)'),
 (T['more']+.35, 'papier', .8, .45, -.6, 1, 'Premiers pouces (étouffé)'), (T['more']+.75, 'papier', .8, .45, -.4, 1, 'Pouces (étouffé)'),
 (T['and']+.45, 'papier', .9, .5, -.7, 1, 'Pouces (étouffé)'), (T['and']+1.0, 'papier', .9, .5, -.4, 1, 'Pouces (étouffé)'),
 (T['and']+1.45, 'papier', .9, .5, -.6, 1, 'Derniers pouces (étouffé)'),
 (T['gone']+.3, 'impact-grave-2', .3, 1.2, -.5, 1, 'Compteur à 0, plus personne'),
 (T['right']+.1, 'whoosh-rapide', .5, 1.2, .4, 0, "La droite prend tout l'écran, son clair"),
 (T['noLogo']+.45, 'swoosh-texte', .3, .9, .5, 0, 'Le logo est jeté'),
 (T['half']+.4, 'swoosh-texte', .25, .9, 0, 0, 'La ligne entre les deux moitiés'),
 (T['want']+.72, 'frappe', .4, .9, 0, 0, 'WAIT…'),
 (T['people']+.05, 'whoosh-rapide', .4, 1, 0, 0, 'Barre de chargement'), (T['people']+.45, 'erreur', .22, .5, 0, 0, 'Bloquée à 90 %'),
 (T['when'], 'swoosh-texte', .32, .9, 0, 0, 'Puzzle'), (T['isnt']+.44, 'swoosh-texte', .32, .9, 0, 0, 'Tasse au bord'),
 (T['logoFini']+.35, 'impact-grave-2', .16, .9, 0, 0, 'Le logo fini'),
 *[(T['years']+.24*i, 'tick', .32, .2, 0, 0, f'Année {2020+i}') for i in range(1, 7)],
 (T['fix']+.1, 'whoosh-lent', .4, 1.6, 0, 0, 'La ligne de montage monte'),
 (T['prend'], 'clic', .7, 1, -.4, 0, 'La main attrape le logo'), (T['move']+.2, 'swoosh-texte', .35, .9, 0, 0, 'Il traverse la piste'),
 (T['end']+.16, 'toggle', .65, 1, .5, 0, 'Déposé à la fin'), (T['survive']+.45, 'pop', .22, 1, .5, 0, 'Il rebondit'),
 (T['open'], 'clic', .5, 1, -.4, 0, 'La pub repart du début'),
 (T['before'], 'swoosh-texte', .35, .9, 0, 0, 'BEFORE'), (T['mistake']+.12, 'pop', .5, 1, 0, 0, 'La tache : MISTAKE'),
 (T['fall'], 'swoosh-texte', .3, .9, 0, 0, 'ABOUT TO FALL'), (T['toFall']+.12, 'riser', .16, .5, 0, 0, 'La tasse bascule, arrêt'),
 (T['here']+.15, 'papier', .8, .4, 0, 0, 'Le pouce fait défiler'), (T['here']+.6, 'papier', .8, .4, 0, 0, 'Encore'), (T['here']+1.05, 'papier', .8, .4, 0, 0, 'Encore'), (T['here']+1.5, 'papier', .7, .4, 0, 0, 'Encore'),
 (T['stops']+.02, 'clic', .6, 1, 0, 0, "Il s'arrête"), (T['stops']+.06, 'ping', .16, .9, 0, 0, 'Il se pose'),
 (T['there']+.2, 'whoosh-lent', .45, 2, 0, 0, 'La caméra part pour un tour complet'),
 (T['theOther'], 'scintillement', .24, 1.6, 0, 0, 'La coiffure terminée'),
 (T['show']+.4, 'pop', .4, 1, 0, 0, 'Le logo, petit et propre'),
 (T['read'], 'swoosh-texte', .35, .9, 0, 0, 'NOW THEY READ IT'),
 (T['send']+.05, 'whoosh-rapide', .42, 1, 0, 0, 'Genesis Studio'), (T['ad'], 'pop', .35, 1, 0, 0, 'La pub arrive'),
 (T['first'], 'tick', .5, .25, 0, 0, '1'), (T['first']+.36, 'tick', .5, .25, 0, 0, '2'), (T['first']+.72, 'tick', .6, .25, 0, 0, '3'),
 (T['whats']+.05, 'pop', .5, 1, 0, 0, 'WhatsApp'),
]
fx = np.zeros((N+SR*8, 2)); cache = {}
for t, e, v, d, p, et, _ in C:
    if (e, et) not in cache: cache[e, et] = lit(f'sons/banque/effets/{e}.mp3', ETOUFFE if et else 'anull')
    s = cache[e, et]; a = t-PIC.get(e, 0); k = 0
    if a < 0: k = int(-a*SR); a = 0
    s = s[k:k+int(d*SR+PIC.get(e, 0)*SR)].copy(); n = min(len(s), int(.35*SR)); s[-n:] *= np.linspace(1, 0, n)[:, None]
    i = int(a*SR); fx[i:i+len(s)] += pan(s*v, p)
fx = fx[:N]

# voix : compressée, centrée
voix = np.zeros((N, 2)); v = lit('videos/g27-02/voix.wav', 'highpass=f=70,acompressor=threshold=-24dB:ratio=2.6:attack=8:release=160:makeup=1,loudnorm=I=-16:TP=-2:LRA=9', 2)[:N]; voix[:len(v)] = v
# présence de la voix (pour baisser la musique)
env = np.abs(voix[:, 0]); h = int(.02*SR); e = np.array([env[i:i+h].max() for i in range(0, N, h)])
parle = np.convolve((e > .03).astype(float), np.ones(21)/21, 'same').clip(0, .5)*2
parle = np.interp(np.arange(N)/h, np.arange(len(parle)), parle)

F = 'sons/banque/musiques/minimal-tech.mp3'
clair = lit(F); sourd = lit(F, ETOUFFE+',volume=1dB'); L = len(clair)
t = np.arange(N)/SR
def lig(*pts): return np.interp(t, [a for a, _ in pts], [b for _, b in pts])
# position de lecture : le temps fort du morceau tombe sur « Right side » puis sur « The other half »
pos = np.where(t < T['right'], 5.27+t, np.where(t < T['theOther'], 62.62+t-T['right'], 102.28+t-T['theOther']))
# le pouce ralentit : la musique ralentit avec lui, comme une bande
a, b = T['slows'], T['stops']; u = ((t-a)/(b-a)).clip(0, 1)
pos = np.where((t >= a) & (t < T['theOther']), 62.62+a-T['right']+(b-a)*(u-u*u/2), pos)
g_sourd = lig((0, .55), (T['left']-.1, .55), (T['left']+.2, 1), (T['and'], 1), (T['gone']+.4, .0), (T['fix']-.1, 0), (T['fix']+.1, 1), (T['end'], 1), (T['open'], 0))
g_clair = lig((0, .6), (T['left']-.1, .6), (T['left']+.15, 0), (T['right']-.03, 0), (T['right'], 1), (T['still']-.25, 1), (T['still']-.1, 0), (T['people']-.05, 0), (T['people'], .9),
              (T['fix']-.1, .9), (T['fix']+.1, 0), (T['end'], 0), (T['open'], .9), (T['stops']-.15, .9), (T['stops'], 0), (T['theOther']-.02, 0), (T['theOther'], 1.25), (T['show'], 1), (60.6, 1), (DUREE-.02, 0))
def joue(x): return np.stack([np.interp(pos*SR, np.arange(L), x[:, c]) for c in (0, 1)], 1)
mus = pan(joue(sourd), -.55)*g_sourd[:, None]+pan(joue(clair), 1)*0
droite = np.where(t < T['left'], .55, 0.)[:, None]
jc = 1.6*joue(clair)*g_clair[:, None]; mus += jc*(1-droite)+pan(jc, .55)*droite
mus *= (.30-.175*parle)[:, None]
entree = np.minimum(1, t/.02)[:, None]
def ecrit(x, f):
    p = subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', '-', '-c:a', 'pcm_f32le', f], input=(x*entree).astype(np.float32).tobytes(), check=True)
with tempfile.TemporaryDirectory() as d:
    for nom, x in (('mix', voix+fx*.8+mus), ('mix-sans-musique', voix+fx*.8)):
        ecrit(x, f'{d}/{nom}.wav'); subprocess.run(['python3', 'outils/g27-01/7-master.py', f'{d}/{nom}.wav', f'public/g27-02/{nom}.wav'], check=True)
L_ = ['# Vidéo G27-02 : feuille de sons', '', 'Instants calculés sur les mots de la voix (`outils/g27-02/son.py`). Tout vient de `sons/banque/`.', '',
      'Musique `minimal-tech` : étouffée à gauche, claire à droite, coupée pendant le chuchotement, ralentie avec le pouce, relancée sur « The other half ».', '', '| Temps | Son | Ce qui se passe |', '|---|---|---|']
L_ += [f'| {c[0]:.2f} s | {c[1]} | {c[6]} |' for c in sorted(C)]
open('videos/g27-02/sons.md', 'w').write('\n'.join(L_)+'\n')
