# Videonun altına müzik koyar: müziğin <ritim> saniyesi videonun <an> saniyesine denk gelir, müzik asıl, oyun sesleri üstünde duyulur. python3 -I arac/muzik.py <video> <müzik> <ritim> <an> <çıktı>  (999 999: müzik baştan, sabit düzeyde)
import subprocess, sys
v, m, r, a, c = sys.argv[1:]; r, a = float(r), float(a); t = float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', v])); b = max(0, r - a); g = max(0, a - r)
MZ, OY = (2.1, .6) if a > t else (1.9, .85)
f = f"[1:a]atrim={b:.3f}:{b + t - g:.3f},asetpts=PTS-STARTPTS,adelay={int(g * 1000)}:all=1,aresample=48000,volume='if(lt(t,{a - .15:.3f}),{MZ},if(lt(t,{a:.3f}),1.9-(t-{a - .15:.3f})/0.15*0.95,0.95))':eval=frame,afade=t=in:d=0.5,afade=t=out:st={t - 1.6:.3f}:d=1.6[m];[0:a]aresample=48000,volume='if(lt(t,{a:.3f}),{OY},0.6)':eval=frame[o];[m][o]amix=2:normalize=0,alimiter=limit=0.89:level=0,aformat=channel_layouts=stereo[s]"
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', v, '-i', m, '-filter_complex', f, '-map', '0:v', '-map', '[s]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '256k', '-t', f'{t:.3f}', '-movflags', '+faststart', c], check=True)
