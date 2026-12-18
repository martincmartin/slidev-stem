#!/bin/bash
# Make candidates.jpg: a preview of each candidate in PLAN.md, labelled with
# its number there. Needs curl and ImageMagick (montage).
# Run from any directory: bash contact_sheet.sh
#
# Most candidates are in copyright, so candidates.jpg is not in the repo
# (.gitignore). This script makes it again from the sources. A source can move
# or vanish: PLAN.md gives each page that showed the image.
set -euo pipefail
here="$(cd "$(dirname "$0")" && pwd)"
work="$(mktemp -d)"
trap 'rm -rf "$work"' EXIT
font=/System/Library/Fonts/Supplemental/Arial.ttf
agent="Mozilla/5.0 (Macintosh)"

get() { # label, URL
  curl -sfL -m 60 -A "$agent" -o "$work/$1.jpg" "$2" || echo "failed: $1 $2" >&2
}
# Commons gives a preview of any width at Special:FilePath.
commons() { # label, file name
  local name
  name="$(python3 -I -c 'import sys, urllib.parse; print(urllib.parse.quote(sys.argv[1]))' "$2")"
  get "$1" "https://commons.wikimedia.org/wiki/Special:FilePath/$name?width=600"
  sleep 3 # Commons answers HTTP 429 to fast clients.
}
# A leaf of "Knowledge for War" (1916) on the Internet Archive, as JPEG.
kfw() { # label, leaf number with 4 digits
  local id=knowledgeforware00lakerich
  get "$1" "https://archive.org/download/$id/${id}_jp2.zip/${id}_jp2%2F${id}_$2.jp2&ext=jpg"
}
vws=https://vintagewatchstraps.com
rolex=https://media.rolex.com/image/upload/q_auto/f_jpg/c_limit,w_1600

get "A1 pocket watch in a wrist cup" "$vws/photos2/pocketwatchwriststrap.jpg"
commons "A2 cyclist wristlet 1893" "Henry Wood cyclist watch wristlet - 1893 advert.jpg"
get "B01 Wristlet Waltham 1914" "$vws/historypics/1914Waltham.jpg"
get "B02 every officer 1914" "$vws/historypics/VSG19140919.jpg"
get "B03 Electa poster" "$vws/historypics/Electa1918ID.jpg"
get "B04 Army protector" "$vws/historypics/TheArmyWWprotector.jpg"
kfw "B05 Thresher and Glenny 1916" 0016
kfw "B06 officer's kit 1916" 0201
get "B07 Harrods 1917" "$vws/wristwatchpics/HarrodsAdvert13June1917.jpg"
get "B08 soldier c1917" "https://www.ablogtowatch.com/wp-content/uploads/2015/11/1917-WWI-Soldier-wearing-a-wristwatch-rolexblog.jpg"
commons "B09 mesh-guard Waltham" "Wrist Watch WWI.jpg"
commons "B10 Patria on bund strap" "Patria trench watch.jpg"
get "B11a Lancet with cage" "https://cdn.shopify.com/s/files/1/1524/1342/products/ONJR22MSA082__04.jpg"
get "B11b Lancet 18k gold" "https://a.1stdibscdn.com/lancet-18kt-yellow-gold-campaign-with-kiln-fired-enamel-dial-trench-style-1915-for-sale-picture-3/j_4223/j_188123321679638704386/j_18812332_1679638705321_bg_processed.jpg"
get "B11c Lancet on bracelet" "https://cdn.shopify.com/s/files/1/0633/5355/3139/files/sellbrite_00_00e3b1e40fb6.jpg"
get "B12 NYT July 1916" "https://www.ablogtowatch.com/wp-content/uploads/2015/11/New-York-Times-1916-Wrist-Watch-Article.jpg"
commons "C1 two watches 1923" "Hamilton Watch ad 1923-11.png"
get "C2 Rolex Daily Mail 1927" "$rolex/v1777400556/rolexcom/about-rolex/oyster-story/chapter-1/landing/roller-loop/oyster-story-a-visionary-undertaking-roller-loop-1927_mercedesgleitze"
get "C3 Amphibious Oyster 1927" "$rolex/v1777298085/rolexcom/about-rolex/oyster-story/chapter-1/landing/oyster-story-a-visionary-undertaking-the-challenge-of-waterproofness-ad_defiestheelements_e_1927_0002-hd"
commons "C4 presentation 1924" "Hamilton Watch ad 1924-06.png"

# montage sorts its inputs as the shell's glob does: by label.
montage -label '%t' -font "$font" -pointsize 16 "$work"/*.jpg \
  -tile 5x -geometry 340x340+6+6 -quality 85 "$here/candidates.jpg"
echo "wrote $here/candidates.jpg"
