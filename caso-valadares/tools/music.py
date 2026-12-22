"""Trims, levels and packs the recorded music. usage: python3 music.py <folder with the original tracks, one sub-folder each>   (authors and licences: README)"""
import os, subprocess, sys
from concurrent.futures import ThreadPoolExecutor
SRC, OUT = sys.argv[1], os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'public', 'som')
T = {  # name: file, start, end, fade out, loudness
    'malandros': ('trouble/Trouble Makers.mp3', 0, None, 1.5, -17), 'saul': ('saul/A_Conversation_with_Saul__Rough_Demo_0.mp3', 0, None, 3, -18), 'azedo': ('sour/Deliciously_Sour_0.mp3', 0, None, 3, -18), 'cafe': ('coffee/CoffeeBlack_0.ogg', 0, None, 2, -19),
    'labuta': ('moil/ruskerdax___moil.mp3', 0, 92, 4, -20), 'tomo': ('tome/From_Tome_to_Tome__HQ__0.ogg', 0, None, 4, -19), 'delirio': ('lurid/Lurid_Delusion_0.mp3', 0, None, 4, -19), 'manha': ('cloudy/A_Cloudy_Morning__2012__0.mp3', 0, None, 4, -18)}
def one(k):
    f, a, b, fade, I = T[k]; f = f'{SRC}/{f}'; d = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f], capture_output=True, text=True).stdout); b = b or d
    m = subprocess.run(['ffmpeg', '-hide_banner', '-nostats', '-ss', str(a), '-to', str(b), '-i', f, '-af', 'ebur128=peak=true:framelog=quiet', '-f', 'null', '-'], capture_output=True, text=True).stderr; i = float(m.split('I:')[-1].split('LUFS')[0])
    af = f'volume={I - i:.2f}dB,alimiter=limit=.93:level=disabled,highpass=f=38,afade=t=in:d=0.02,afade=t=out:st={b - a - fade:.2f}:d={fade}'
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-ss', str(a), '-to', str(b), '-i', f, '-af', af, '-ar', '44100', '-ac', '2', '-c:a', 'libmp3lame', '-b:a', '104k', '-map_metadata', '-1', '-vn', f'{OUT}/m_{k}.mp3'], check=True); return k, round(b - a, 2), round(i, 1), os.path.getsize(f'{OUT}/m_{k}.mp3') // 1024
with ThreadPoolExecutor(2) as ex:
    for r in ex.map(one, sys.argv[2:] or T): print(*r)
