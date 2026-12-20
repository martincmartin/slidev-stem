# The World War II: Field Watch slide's clip and picture

Each file keeps its own licence (`README.md` at the repo root, "License"). The
Questions slide in `slides.md` credits them. In the room, the slide shows an
Elgin A-11, a private photo; this Waltham shows where there is none, as on the
publish run (`docs/slide-patterns.md`, "Borrowed assets"). The candidates, and
why each was chosen: `tasks/2026-12-18-wristwatch-pictures/PLAN.md`.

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
- `waltham-a11-1942-transparent.webp`: a Waltham Type A-11 of 1942 on an olive
  canvas strap, by Waltham International SA, 2011:
  [File:Waltham Type A-11 Hack Navigational, 1942.jpg](https://commons.wikimedia.org/wiki/File:Waltham_Type_A-11_Hack_Navigational,_1942.jpg)
  on Wikimedia Commons.
  [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/). **Changed
  from the original, so this file is under CC BY-SA 3.0 too:** its white
  background is cut away, so that the watch stands on the slide's paper. The
  2857 × 4294 px file is CMYK with no colour profile. It is converted to sRGB
  through macOS's Generic CMYK Profile: a plain conversion (`-colorspace sRGB`)
  gave the steel case and the crystal a green cast. Then it is scaled to 1800 px
  tall, the white is made transparent by a flood fill from each corner (the
  strap divides the white into a left part and a right part), and the metadata
  is removed (WebP quality 85):
  `magick original.jpg -profile "/System/Library/ColorSync/Profiles/Generic CMYK Profile.icc" -profile "/System/Library/ColorSync/Profiles/sRGB Profile.icc" -resize x1800 rgb.png`,
  then
  `magick rgb.png -alpha set -fuzz 6% -fill none -draw "color 0,0 floodfill" -draw "color 1197,0 floodfill" -draw "color 0,1799 floodfill" -draw "color 1197,1799 floodfill" cut.png`,
  then `magick cut.png -strip -quality 85 waltham-a11-1942-transparent.webp`.
