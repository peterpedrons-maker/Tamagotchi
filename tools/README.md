# Ferramentas

`compose_music.py` escreve as músicas do jogo em MIDI. Para gerar os arquivos de áudio:

```bash
pip install mido
sudo apt-get install fluidsynth fluid-soundfont-gm ffmpeg
python3 tools/compose_music.py /tmp/music
cd /tmp/music
for n in drive title win lose koto; do
  fluidsynth -ni -q -g 0.5 -r 44100 -R 1 -C 1 -o synth.reverb.room-size=0.55 -o synth.reverb.level=0.6 \
    -F $n.wav /usr/share/sounds/sf2/FluidR3_GM.sf2 $n.mid
done
# drive/title: o MIDI tem 3 passadas; recorta a do meio (+1,5 s) para o loop ficar sem emenda
ffmpeg -ss 55.652 -t 57.152 -i drive.wav -af "volume=3dB,alimiter=limit=0.94:level=false" -b:a 160k drive.mp3
ffmpeg -ss 53.3333 -t 54.8333 -i title.wav -af "volume=7dB,alimiter=limit=0.94:level=false" -b:a 160k title.mp3
```
