"""The sound of the night train from inside, made from nothing: a rumble under the floor, wheels over the joints of the rails
(two bogies, two axles each), glasses and a coupling that answer now and then. python3 rails.py"""
import os, tempfile, numpy as np, soundfile as sf
from scipy import signal
import score
SR, SEC = 44100, 10.4; n = int(SEC * SR); g = np.random.default_rng(57)
def band(x, lo, hi, o=2): return signal.sosfilt(signal.butter(o, [lo, hi], 'band', fs=SR, output='sos'), np.r_[x, x])[len(x):]    # run twice: the end meets the beginning
t = np.arange(n) / SR; sw = lambda f, p=0: np.sin(2 * np.pi * round(f * SEC) / SEC * t + p); noise = g.normal(0, 1, n)
y = 1.0 * band(noise, 32, 95) * (1 + .22 * sw(.6)) + .34 * band(g.normal(0, 1, n), 95, 380) * (1 + .25 * sw(.9, 1)) + .05 * band(g.normal(0, 1, n), 900, 3200) * (1 + .5 * sw(.4, 2)); y /= np.sqrt((y ** 2).mean())
def hit(a, k, f, d, cl):
    m = int(.34 * SR); u = np.arange(m) / SR; x = sum(h * np.sin(2 * np.pi * f * r * u * (1 - .06 * u) + g.uniform(0, 6)) * np.exp(-u * d * q) for r, h, q in ((1, 1., 1.), (1.62, .5, 1.5), (2.4, .28, 2.2))); x += cl * signal.sosfilt(signal.butter(2, [700, 4200], 'band', fs=SR, output='sos'), g.normal(0, 1, m)) * np.exp(-u * 62); i = (int(a * SR) + np.arange(m)) % n; y[i] += k * x
P = SEC / 6
for j in range(6):
    for a, k in ((0, 1.), (.155, .82), (.80, .62), (.955, .50)): hit(j * P + a + g.normal(0, .004), 2.1 * k * g.uniform(.9, 1.1), g.uniform(74, 82), 17, .9); hit(j * P + a + .012, .7 * k, g.uniform(180, 205), 30, .4)
for a in (2.31, 6.9, 8.75):
    for q in range(3): m = int(.5 * SR); u = np.arange(m) / SR; f = g.uniform(2500, 3900); i = (int((a + q * g.uniform(.05, .09)) * SR) + np.arange(m)) % n; y[i] += .10 * np.sin(2 * np.pi * f * u) * np.exp(-u * 15)
y = band(y, 34, 6500); y *= 10 ** (-23 / 20) / np.sqrt((y ** 2).mean()); y = np.tanh(y * 1.05); m = int(.25 * SR); z = np.r_[y[-m:], y, y[:m]]; q = tempfile.mktemp('.wav'); sf.write(q, z, SR); score.save('trilho', q, 72, True); os.remove(q); print('trilho', SEC, 'peak', np.abs(y).max().round(2))
