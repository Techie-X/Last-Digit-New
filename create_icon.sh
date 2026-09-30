#!/bin/bash
set -e

# Create 1024x1024 master icon with exact same home page gradient background and target logo
convert -size 1024x1024 gradient:'#2A3A7C'-'#1E2A5C' /tmp/bg.png

# Create target overlay on transparent background
convert -size 1024x1024 xc:none \
  -fill '#FF6A00' -draw "circle 512,512 512,172" \
  -fill none -stroke white -strokewidth 22 -draw "circle 512,512 512,274" \
  -fill none -stroke white -strokewidth 22 -draw "circle 512,512 512,342" \
  -stroke white -strokewidth 22 -draw "line 512,206 512,818" \
  -stroke white -strokewidth 22 -draw "line 206,512 818,512" \
  -fill white -stroke none -draw "circle 512,512 512,458" \
  /tmp/target.png

# Composite target over background
convert /tmp/bg.png /tmp/target.png -composite app/src/main/res/drawable/app_logo_target_exact.png

# Generate mipmaps for all densities
BASE="app/src/main/res"
for spec in mdpi:48 hdpi:72 xhdpi:96 xxhdpi:144 xxxhdpi:192; do
  dir="$BASE/mipmap-${spec%:*}"
  size="${spec#*:}"
  mkdir -p "$dir"
  convert app/src/main/res/drawable/app_logo_target_exact.png -resize "${size}x${size}!" "PNG32:$dir/ic_launcher.png"
  radius=$((size / 2))
  convert app/src/main/res/drawable/app_logo_target_exact.png -resize "${size}x${size}!" \
    \( -size "${size}x${size}" xc:none -fill white -draw "circle $radius,$radius $radius,0" \) \
    -alpha set -compose DstIn -composite "PNG32:$dir/ic_launcher_round.png"
done

echo "Icon generation complete!"
