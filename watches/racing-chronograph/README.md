# The Racing Chronograph slide's photo

The photo is in the public domain, so it is not under this repository's licences
(`README.md` at the repo root, "License"). It has its credit on it
(`docs/slide-patterns.md`, "A photo's credit"). The slide's watch is a private
photo (`docs/slide-patterns.md`, "Borrowed assets"). Why each was chosen:
`tasks/2026-12-18-wristwatch-pictures/PLAN.md`, section 16.

- `aldrin-apollo-11-1969.webp`: Buzz Aldrin on the Moon, 21 July 1969, with an
  Omega Speedmaster on a black strap on his right wrist, outside his suit. By
  Neil Armstrong, NASA photo AS11-40-5903. Public domain (NASA). From
  [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Aldrin_Apollo_11_original.jpg)
  (3912 × 3936), the original frame, with no black sky added above the helmet.
  Cropped to the figure, in the shape of its room on the slide, and made smaller
  (1500 × 1590):
  `magick Aldrin_Apollo_11_original.jpg -crop 2198x2330+976+0 +repage -resize 1500x -quality 85 -strip aldrin-apollo-11-1969.webp`.
