"""Détection du tempo et des drops d'une musique (librosa).

usage : python3 outils/tempo.py sons/banque/musiques/trap-sombre.mp3 [sortie.json]
Affiche le BPM, les premiers temps, et les « retours de basse » (drops) :
instants où les basses reviennent après au moins 0,6 s de coupure.
"""
import json, sys
import librosa, numpy as np

f = sys.argv[1]
y, sr = librosa.load(f, sr=22050)
tempo, beats = librosa.beat.beat_track(y=y, sr=sr)
bt = librosa.frames_to_time(beats, sr=sr)
hop = 551
S = np.abs(librosa.stft(y, hop_length=hop))
fr = librosa.fft_frequencies(sr=sr)
lo = 20 * np.log10(S[fr < 150].sum(0) + 1e-9)
t = np.arange(len(lo)) * hop / sr
fort = lo > lo.max() - 30
drops, coupe = [], 0.0
for i in range(1, len(lo)):
    if not fort[i]:
        coupe += hop / sr
    else:
        if coupe >= 0.6:
            drops.append({"t": round(float(t[i]), 2), "coupure": round(coupe, 2)})
        coupe = 0.0
res = {"bpm": round(float(np.atleast_1d(tempo)[0]), 2), "temps": [round(float(x), 3) for x in bt], "drops": drops}
print("BPM", res["bpm"], "| drops :", drops)
if len(sys.argv) > 2:
    json.dump(res, open(sys.argv[2], "w"), indent=0)
