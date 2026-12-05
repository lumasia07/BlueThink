#!/usr/bin/env bash
# Download the site photos from Pexels (free to use under the Pexels License: https://www.pexels.com/license/)
# and convert them to optimized WebP in public/images/.
set -euo pipefail
cd "$(dirname "$0")/.."
tmp="$(mktemp -d)"

declare -A photos=(
  [team_meeting]="https://images.pexels.com/photos/7698712/pexels-photo-7698712.jpeg"
  [film_crew]="https://images.pexels.com/photos/3062541/pexels-photo-3062541.jpeg"
  [photographer_studio]="https://images.pexels.com/photos/36697247/pexels-photo-36697247/free-photo-of-photographer-directing-model-in-studio-setting.jpeg"
  [aerial_city]="https://images.pexels.com/photos/4385247/pexels-photo-4385247.jpeg"
  [mountain_sunset]="https://images.pexels.com/photos/38409470/pexels-photo-38409470/free-photo-of-vibrant-sunset-over-majestic-mountains.jpeg"
  [glass_tower]="https://images.pexels.com/photos/2040476/pexels-photo-2040476.jpeg"
  [conference_stage]="https://images.pexels.com/photos/9275222/pexels-photo-9275222.jpeg"
  [drone_flight]="https://images.pexels.com/photos/28861949/pexels-photo-28861949/free-photo-of-drone-in-flight-over-snowy-mountains.jpeg"
  [creator_filming]="https://images.pexels.com/photos/8360497/pexels-photo-8360497.jpeg"
  [coastal_resort]="https://images.pexels.com/photos/39480610/pexels-photo-39480610/free-photo-of-aerial-view-of-malia-beachfront-hotels-and-mediterranean-sea.jpeg"
)

for name in "${!photos[@]}"; do
  curl -fsSL "${photos[$name]}?auto=compress&cs=tinysrgb&w=1800" -o "$tmp/$name.jpg"
done

python3 -I - "$tmp" public/images <<'PY'
import sys, pathlib
from PIL import Image
src, dst = map(pathlib.Path, sys.argv[1:])
for f in sorted(src.glob("*.jpg")):
    im = Image.open(f).convert("RGB")
    im.thumbnail((1600, 1600), Image.LANCZOS)
    out = dst / (f.stem + ".webp")
    im.save(out, "WEBP", quality=80, method=6)
    print(f"{out.name}: {im.size[0]}x{im.size[1]}, {out.stat().st_size // 1024} KB")
PY
rm -rf "$tmp"
