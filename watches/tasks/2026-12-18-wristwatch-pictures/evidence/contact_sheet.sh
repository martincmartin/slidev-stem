#!/bin/bash
# Make candidates.jpg: a preview of each candidate in PLAN.md, labelled with
# its number there. Needs curl, Python 3 and ImageMagick (montage).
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
# A Shopify shop's product: its first photo, from the product's JSON record.
shopify() { # label, shop, handle
  local src
  src="$(curl -sfL -m 60 -A "$agent" "$2/products/$3.json" |
    python3 -I -c 'import json, sys; print(json.load(sys.stdin)["product"]["images"][0]["src"])')" &&
    get "$1" "$src" || echo "failed: $1 $3" >&2
}
pp=https://www.periodpaper.com

shopify "S1 Hamilton 1937" $pp 1937-ad-hamilton-wrist-pocket-watch-models-clarissa-original-advertising-053021-sep4-757
shopify "S2 Gruen Curvex 1938" $pp 1938-ad-gruen-curvex-wrist-watches-jewelers-pricing-original-advertising-078690-esq1-195
shopify "S3 Gruen Quadron 1930" $pp 1930-ad-gruen-quadron-pocket-wrist-watch-time-piece-original-advertising-056981-f3a-428
shopify "S4 Elgin Christmas 1936" $pp 1936-ad-elgin-wristwatches-christmas-gifts-accessories-original-advertising-079288-esq1-577
shopify "S5 Elgin graduation 1928" $pp 1928-ad-elgin-national-watch-illinois-graduation-jewelry-advertisement-graduate-184246-sca6-047
get "W1 Waltham A-11 1942" "https://commons.wikimedia.org/wiki/Special:FilePath/Waltham%20Type%20A-11%20Hack%20Navigational%2C%201942.jpg?width=800"
shopify "W2 Elgin A-11 1944" https://www.ima-usa.com original-u-s-wwii-1944-type-a-11-usaaf-wrist-watch-by-elgin-fully-functional
get "W3 Waltham A-11 Henry Ford" "https://collections-media.thehenryford.org/CollectionImages/_detail/photos/thf173071.jpg"
laco=https://www.laco.de/media
r55=laco-fliegeruhr-replika-55-laco-fliegeruhr-replika-55-baumuster
get "B1a Laco Replika 55 Type A" "$laco/66/2d/c3/1792075629/$r55-A-soldat.webp"
get "B1b Laco Replika 55 Type B" "$laco/15/ee/56/1792075664/$r55-B-soldat.webp"
get "B2 Laco Replika 55 A and B" "$laco/18/ae/56/1792057686/$r55-A-B-1E2A3667.webp"
get "B3 Laco Replika 55 lume" "$laco/07/29/7e/1792057686/$r55-A-B-1E2A2982.webp"
get "B4 Lange Type B 1941" "https://images3.bonhams.com/image?src=Images%2Flive%2F2019-05%2F15%2F24863714-68-1.jpg&width=800"

# W1 is a CMYK JPEG with no colour profile, which montage shows with its
# colours inverted; and Laco's files are WebP, B1's with a transparent
# background. Each file a JPEG in sRGB, on white, first.
magick mogrify -format jpg -background white -alpha remove -colorspace sRGB "$work"/*.jpg
# montage sorts its inputs as the shell's glob does: by label.
montage -label '%t' -font "$font" -pointsize 16 "$work"/*.jpg \
  -tile 4x -geometry 340x340+6+6 -quality 85 "$here/candidates.jpg"
echo "wrote $here/candidates.jpg"
