#!/bin/bash
# usage: sheet.sh <url> <name>  — print at 100% in Firefox, rasterize, one contact sheet
set -e
cd "$(dirname "$0")"
SHRINK=0 timeout 120 node bidi-print.mjs "$1" "$2.pdf" 1900 1000 ${WAIT:-12000}
rm -f "$2"-*.png
pdftoppm -r ${RES:-40} -png "$2.pdf" "$2"
n=$(ls "$2"-*.png | wc -l | tr -d ' ')
cols=$(( (n + 1) / 2 ))
magick montage "$2"-*.png -tile ${cols}x2 -geometry +4+4 -background gray "$2-sheet.png"
echo "$n pages -> $PWD/$2-sheet.png"
