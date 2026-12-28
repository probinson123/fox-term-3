"""Make downloads/fox-term-3-songs.zip: every song as an .m4a with its title, number and cover.

Run it in the website folder after a song is added or changed:
  node song-covers.js covers && python3 pack-songs.py covers /mnt/project-files/songs/v2
Then commit the zip. GitHub refuses files over 100 MB.
"""
import os, re, subprocess, sys, tempfile, zipfile
from concurrent.futures import ThreadPoolExecutor

covers, audio = sys.argv[1:3]
songs = re.findall(r'"title": "([^"]*)", "file": "videos/music/([^"]*)\.mp4"', open('songs.js', encoding='utf8').read())
tmp = tempfile.mkdtemp()

def pack(item):
    n, (title, name) = item
    out = f'{n:02d} ' + re.sub(r'[?:/]', '', title.replace('’', "'")) + '.m4a'
    tags = {'title': title, 'album': 'Fox’s Year 5, Term 3', 'artist': 'Fox’s songs', 'album_artist': 'Fox’s songs',
            'track': f'{n}/{len(songs)}', 'genre': 'Pop'}
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', f'{audio}/{name}.mp3', '-i', f'{covers}/{n:02d}.jpg',
                    '-map', '0:a', '-map', '1:v', '-c:a', 'aac', '-b:a', '128k', '-ar', '44100', '-c:v', 'copy',
                    '-disposition:v', 'attached_pic', '-map_metadata', '-1']
                   + [x for k, v in tags.items() for x in ('-metadata', f'{k}={v}')]
                   + ['-movflags', '+faststart', f'{tmp}/{out}'], check=True)
    return out

files = list(ThreadPoolExecutor(4).map(pack, enumerate(songs, 1)))
os.makedirs('downloads', exist_ok=True)
with zipfile.ZipFile('downloads/fox-term-3-songs.zip', 'w', zipfile.ZIP_STORED) as z:
    for f in files:
        z.write(f'{tmp}/{f}', "Fox's Term 3 songs/" + f)
print(len(files), 'songs,', os.path.getsize('downloads/fox-term-3-songs.zip') // 1000000, 'MB')
