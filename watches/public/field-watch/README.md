# The Field Watch slide's clip

Each file keeps its own licence (`README.md` at the repo root, "License"). The
clip has its credit on the slide (`docs/slide-patterns.md`, "A photo's credit").
The slide's watch, an Elgin A-11, is a private photo (`docs/slide-patterns.md`,
"Private photos"). The candidates, and why each was chosen:
`tasks/2026-12-18-wristwatch-pictures/PLAN.md`.

- `san-pietro-1945.mp4`: six seconds of _The Battle of San Pietro_, directed by
  John Huston for the U.S. Army Pictorial Service, 1945: soldiers set their
  watches together.
  [The Internet Archive's copy](https://archive.org/details/the-battle-of-san-pietro-1945),
  uploaded by the National Film Preservation Foundation, has the
  [Public Domain Mark](https://creativecommons.org/publicdomain/mark/1.0/). Cut
  by the user from
  <https://dn710901.ca.archive.org/0/items/the-battle-of-san-pietro-1945/the-battle-of-san-pietro-1945-hbr.mp4>.
  Changed: no sound; the repeated frames of the video transfer are dropped,
  which leaves the film's 24 frames a second; and it is brighter, with more
  contrast, because the film is too dark for a projector (640 × 480, H.264):
  `ffmpeg -i clip.mp4 -an -map_metadata -1 -vf "decimate,colorlevels=rimin=0.06:gimin=0.06:bimin=0.06:rimax=0.62:gimax=0.62:bimax=0.62,format=gray,format=yuv420p" -c:v libx264 -preset veryslow -crf 21 -movflags +faststart san-pietro-1945.mp4`.
- `san-pietro-1945.jpg`: that file's first frame, which shows before the clip
  plays and in print:
  `ffmpeg -i san-pietro-1945.mp4 -frames:v 1 -q:v 3 san-pietro-1945.jpg`.
