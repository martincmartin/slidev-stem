#!/bin/bash
# Make candidates.jpg: a preview of each redistributable candidate in PLAN.md,
# labelled with its number there. Needs curl and ImageMagick (montage).
# Run from any directory: bash contact_sheet.sh
set -euo pipefail
here="$(cd "$(dirname "$0")" && pwd)"
work="$(mktemp -d)"
trap 'rm -rf "$work"' EXIT
font=/System/Library/Fonts/Supplemental/Arial.ttf
agent="image-licence-lookup/1.0"

# Commons gives a preview of any width at Special:FilePath.
commons() { # label, file name
  local name
  name="$(python3 -I -c 'import sys, urllib.parse; print(urllib.parse.quote(sys.argv[1]))' "$2")"
  curl -sfL -m 30 -A "$agent" -o "$work/$1.jpg" \
    "https://commons.wikimedia.org/wiki/Special:FilePath/$name?width=500"
  sleep 3 # Commons answers HTTP 429 to fast clients.
}
# Flickr's 640 px size ends in _z.
flickr() { # label, server/id_secret
  curl -sf -m 30 -o "$work/$1.jpg" "https://live.staticflickr.com/$2_z.jpg"
}

flickr "1a Swatch: srgpicker" 2415/2373551769_336dd5f1c1
flickr "1b Swatch: Rawlinson" 3877/14474851198_1c0a99cd55
commons "1c Swatch: Museum Biel" "Swatch Museum Biel.jpg"
commons "2a Panthere: Gisling" "Cartier Panthere lady's 2 tone watch.jpg"
flickr "3a Fossil: Jake Cook" 3820/12173986533_9be16fe1dc
flickr "3b Fossil: johndbritton" 3354/4642620403_2e334f2616
flickr "3c Fossil: Lone Ranger" 65535/49190941427_dba2081776
flickr "4a J12: relojes de lujo" 2025/2175458746_da76a5d8a6
flickr "4b J12: relojes de lujo" 2336/2175458490_d8559e3bdb
flickr "5a Kors: Carol Dantas" 5074/5906896312_f83f6d9fe6
flickr "5b Kors: McArthurGlen" 65535/52557773757_d96d7834ac
commons "6a Apple: Parkes" "Apple Watch Sport (16719970414).jpg"
commons "6b Apple: Raysonho" "AppleWatchAppleStore.jpg"
commons "6c Apple: Hook" "Apple Watch - Green Sport Band (17870207014).jpg"
commons "6d Apple: Crew" "Apple Watch user (Unsplash).jpg"
commons "7a Tank: Guy Sie" "Cartier Tank.jpg"
commons "7b Tank: EMore98" "Cartier Tank Must, 2021.jpg"
flickr "7c Tank: GuySie" 8554/8711446365_9a0e555eab
commons "8a Dress: Bulova" "Vintage Bulova Women's Manual-Wind Wrist Watch (11426517213).jpg"
commons "8b Dress: Bulova gold" "Vintage Ladies Bulova Wristwatch, 23 Jewel 5 BD Mechanical Wind-Up Movement, 10K RGP Case With Diamonds (26992891391).jpg"
commons "8c Dress: Elgin 1925" "Vintage Elgin Women's Wrist Watch, 7 Jewels, 14K White Gold Case, Serial No. 27983818, Made In USA, Circa 1925 (36291835884).jpg"
commons "8d Dress: Brecher" "Art Deco timepiece (40353715143).jpg"
flickr "8e Dress: alexkerhead" 2626/3967614573_d277b9395e
commons "8f Dress: Norris 1933" "Wearing a matching hat and dress, Miss J. Norris attended the Ascot Races, Brisbane, 1933 (8137513748).jpg"
commons "8g Dress: Stojkovic" "Woman with a golden wrist watch resting her hand on an armchair. (51633486141).jpg"

# montage sorts its inputs as the shell's glob does: by label.
montage -label '%t' -font "$font" -pointsize 18 "$work"/*.jpg \
  -tile 5x -geometry 360x360+6+6 -quality 85 "$here/candidates.jpg"
echo "wrote $here/candidates.jpg"
