# The Affordable Pocket Watch, 1850s–1870s slide's pictures

Each picture keeps its own licence (`README.md` at the repo root, "License").
Each has its credit on it (`docs/slide-patterns.md`, "A photo's credit").

- `vest.jpg`: a gold pocket watch held on its chain in front of a pinstriped
  vest, by Sam Mgrdichian, 2018:
  [Unsplash](https://unsplash.com/photos/person-holding-round-gold-colored-pocket-watch-MiyP6ezrPfw).
  Under the [Unsplash License](https://unsplash.com/license), as it stood when
  the file was downloaded on 2026-12-17. The 7000 × 4665 px file, cropped to the
  slide's shape, 4401 × 2479 px at 2445, 1092, so that the watch is larger, the
  blurred background on the left is gone, and the watch's ring is below the
  title. Then it is scaled to 1080 px tall, with its metadata removed (JPEG
  quality 85):
  `magick original.jpg -crop 4401x2479+2445+1092 +repage -resize x1080 -strip -quality 85 vest.jpg`.
- `jeans.jpg`: the small watch pocket of a pair of blue jeans, with its rivets,
  from rawpixel: [image 5910411](https://www.rawpixel.com/image/5910411). CC0.
  The 3200 × 2210 px file, scaled to 1080 px tall, with its metadata removed
  (JPEG quality 85). The slide crops its top and bottom, to cover the slide.
