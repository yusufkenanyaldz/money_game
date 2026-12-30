# reklam.cjs karelerini ve seslerini birleştirir. python3 -I arac/reklam.py <klasör> <çıktı.mp4>
import subprocess, sys, glob
C, cikti = sys.argv[1:3]; S = ['boya', 'kos', 'karga', 'koy', 'dev']; G = .23; g = []; a = ['ffmpeg', '-v', 'error', '-y']; n = [len(glob.glob(f'{C}/{s}/*.jpg')) / 30 for s in S]
for s in S: a += ['-framerate', '30', '-i', f'{C}/{s}/%04d.jpg']
for s in S: a += ['-f', 's16le', '-ar', '44100', '-ac', '1', '-i', f'{C}/{s}.raw']
v, t = '0:v', n[0]
for i in range(1, 5): g.append(f'[{v}][{i}:v]xfade=transition=fade:duration={G}:offset={t - G:.3f}[v{i}]'); v = f'v{i}'; t += n[i] - G
b = 0
for i in range(5): g.append(f'[{i + 5}:a]afade=t=out:st={n[i]:.3f}:d=0.6,adelay={int(b * 1000)}:all=1[a{i}]'); b += n[i] - G
g.append(f"[v4]format=yuv420p[son];{''.join(f'[a{i}]' for i in range(5))}amix=5:normalize=0,alimiter=limit=0.9,loudnorm=I=-16:TP=-1.5,afade=t=out:st={t - .7:.3f}:d=0.7,aformat=sample_rates=48000:channel_layouts=stereo[ses]")
subprocess.run(a + ['-filter_complex', ';'.join(g), '-map', '[son]', '-map', '[ses]', '-t', f'{t:.3f}', '-c:v', 'libx264', '-preset', 'slow', '-crf', '17', '-r', '30', '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', cikti], check=True); print(round(t, 2), 's')
