#!/bin/bash
# fetch_leaves.sh <out dir> <item id> <leaf>...: each leaf's page image, as
# <id>-<leaf>.jpg, from the item's _jp2.zip on archive.org.
out=$1; id=$2; shift 2
zip=$(curl -s --max-time 20 "https://archive.org/metadata/$id/files" | python3 -c "import json,sys; print([x['name'] for x in json.load(sys.stdin)['result'] if x['name'].endswith('_jp2.zip')][0])")
base=${zip%.zip}; pre=${base%_jp2}
q() { python3 -c "import urllib.parse,sys;print(urllib.parse.quote(sys.argv[1], safe=sys.argv[2]))" "$1" "$2"; }
for leaf in "$@"; do
  L=$(printf %04d "$leaf")
  curl -sL --max-time 60 -o "$out/$id-$L.jpg" "https://archive.org/download/$id/$(q "$zip" /)/$(q "$base/${pre}_$L.jp2" '')&ext=jpg" &
done
wait
