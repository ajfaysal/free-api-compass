#!/bin/bash
# Assemble the Free API Compass demo video from real app screenshots,
# Helio male-voice narration segments and title/end cards.
# All visuals are real screenshots of the live app at localhost:3300
# (2026-12-10); no mockups.
set -e
cd /home/hatch/workspace/hackathons/aws-amplify/video
FPS=25
V=libx264

python3 make_cards.py

zoompan() { # $1=png $2=dur $3=out
  ffmpeg -hide_banner -loglevel error -y -loop 1 -framerate $FPS -i "$1" \
    -vf "zoompan=z='1+0.00012*on':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=1:s=1920x1080:fps=$FPS,format=yuv420p" \
    -t "$2" -an -c:v $V -preset medium -crf 20 -r $FPS "$3"
}

# Segment durations = narration durations (measured with ffprobe)
zoompan title.png 15.64 seg1.mp4
zoompan ../public/screenshots/02-live-check.png 21.96 seg2.mp4
zoompan ../public/screenshots/03-compare.png 17.64 seg3.mp4
zoompan end.png 28.64 seg4.mp4

printf "file 'seg1.mp4'\nfile 'seg2.mp4'\nfile 'seg3.mp4'\nfile 'seg4.mp4'\n" > vlist.txt
ffmpeg -hide_banner -loglevel error -y -f concat -safe 0 -i vlist.txt -c copy video-only.mp4

# Full narration: segments joined with 0.35s silence between them.
# NOTE: do NOT use a filter_complex concat with a shared anullsrc [sil]
# label — reusing one anullsrc output silently inflates the result.
# Join via the concat demuxer with a real 0.35s silence file instead.
ffmpeg -hide_banner -loglevel error -y -f lavfi -i "anullsrc=r=44100:cl=stereo" -t 0.35 -c:a libmp3lame -b:a 128k sil.mp3
printf "file 's1-intro.mp3'\nfile 'sil.mp3'\nfile 's2-check.mp3'\nfile 'sil.mp3'\nfile 's3-compare.mp3'\nfile 'sil.mp3'\nfile 's4-close.mp3'\n" > join-list.txt
ffmpeg -hide_banner -loglevel error -y -f concat -safe 0 -i join-list.txt -c:a libmp3lame -b:a 128k narration-full.mp3

cp narration-full.mp3 ../narration.mp3

# Final: video-only is 83.88s, narration 84.93s — pad the last frame 1.1s
# so -shortest does not clip the final words.
ffmpeg -hide_banner -loglevel error -y -i video-only.mp4 -i narration-full.mp3 \
  -vf "tpad=stop_duration=1.1:stop_mode=clone,ass=captions.ass,format=yuv420p" \
  -c:v $V -preset medium -crf 20 -pix_fmt yuv420p -r $FPS \
  -c:a aac -b:a 128k -ar 44100 -ac 2 -movflags +faststart -shortest ../demo-video.mp4

ffprobe -v error -show_entries format=duration,size -show_entries stream=codec_name,width,height -of default=nw=1 ../demo-video.mp4
echo "build done"
