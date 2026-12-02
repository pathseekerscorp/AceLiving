#!/usr/bin/env bash
# Downloads the real images/icons from the Ace Senior Living Figma file
# into public/images, replacing the grey placeholders.
#
# Run from the project root:  npm run fetch-assets
#
# NOTE: Figma asset links expire 7 days after they were generated
# (generated Nov 30, 2026). If they've expired, ask Claude to regenerate
# this script, or export the images from Figma manually using the
# filenames below.
set -euo pipefail
cd "$(dirname "$0")/../public/images"

HOME_P="https://www.figma.com/api/mcp/asset/c50bad95-7e30-4cb7-9349-8c1fee3ec1a0"
ABOUT_P="https://www.figma.com/api/mcp/asset/f8c3088c-0898-48d9-99ef-2ab11154587b"
SERV_P="https://www.figma.com/api/mcp/asset/af62365a-722f-4f66-93c4-f102c44751f3"
CONT_P="https://www.figma.com/api/mcp/asset/045be2f6-f931-4465-b4fa-fda02077aa87"

get() { echo "  $2"; curl -fsSL -o "$2" "$1"; }

echo "Downloading photos..."
get "$HOME_P/15cf9.png" hero.png && magick hero.png -resize "1600x1600>" -strip -quality 80 hero.jpg && rm hero.png
get "$HOME_P/8266b.png" avatar-1.png && magick avatar-1.png -resize "1600x1600>" -strip -quality 80 avatar-1.jpg && rm avatar-1.png
get "$HOME_P/384e2.png" avatar-2.png && magick avatar-2.png -resize "1600x1600>" -strip -quality 80 avatar-2.jpg && rm avatar-2.png
get "$HOME_P/80f4d.png" avatar-3.png && magick avatar-3.png -resize "1600x1600>" -strip -quality 80 avatar-3.jpg && rm avatar-3.png
get "$HOME_P/61863.png" about-1.png && magick about-1.png -resize "1600x1600>" -strip -quality 80 about-1.jpg && rm about-1.png
get "$HOME_P/1a33f.png" about-2.png && magick about-2.png -resize "1600x1600>" -strip -quality 80 about-2.jpg && rm about-2.png
get "$HOME_P/c14ee.png" care-team.png && magick care-team.png -resize "1600x1600>" -strip -quality 80 care-team.jpg && rm care-team.png
get "$HOME_P/c7f90.png" care-1.png && magick care-1.png -resize "1600x1600>" -strip -quality 80 care-1.jpg && rm care-1.png
get "$HOME_P/78c00.png" care-2.png && magick care-2.png -resize "1600x1600>" -strip -quality 80 care-2.jpg && rm care-2.png
get "$HOME_P/39d1c.png" care-3.png && magick care-3.png -resize "1600x1600>" -strip -quality 80 care-3.jpg && rm care-3.png
get "$HOME_P/1b49d.png" care-4.png && magick care-4.png -resize "1600x1600>" -strip -quality 80 care-4.jpg && rm care-4.png
get "$HOME_P/643ac.png" icon-care-1.png
get "$HOME_P/1eb01.png" icon-care-2.png
get "$HOME_P/7b8ed.png" icon-care-3.png
get "$HOME_P/b2a32.png" icon-care-4.png
get "$HOME_P/9b425.png" why.png && magick why.png -resize "1600x1600>" -strip -quality 80 why.jpg && rm why.png
get "$HOME_P/73f09.png" values-1.png && magick values-1.png -resize "1600x1600>" -strip -quality 80 values-1.jpg && rm values-1.png
get "$HOME_P/daf26.png" values-2.png && magick values-2.png -resize "1600x1600>" -strip -quality 80 values-2.jpg && rm values-2.png
get "$HOME_P/3ef6e.png" pricing.png && magick pricing.png -resize "1600x1600>" -strip -quality 80 pricing.jpg && rm pricing.png
get "$HOME_P/0715e.png" faq.png && magick faq.png -resize "1600x1600>" -strip -quality 80 faq.jpg && rm faq.png
get "$HOME_P/cbfcb.png" life-1.png && magick life-1.png -resize "1600x1600>" -strip -quality 80 life-1.jpg && rm life-1.png
get "$HOME_P/76707.png" life-2.png && magick life-2.png -resize "1600x1600>" -strip -quality 80 life-2.jpg && rm life-2.png
get "$HOME_P/100a0.png" life-3.png && magick life-3.png -resize "1600x1600>" -strip -quality 80 life-3.jpg && rm life-3.png

echo "Downloading icons..."
get "$ABOUT_P/03c6d.svg" svc-1.svg
get "$ABOUT_P/32569.svg" svc-2.svg
get "$ABOUT_P/27b29.svg" svc-3.svg
get "$ABOUT_P/b5a97.svg" svc-4.svg
get "$SERV_P/c5593.svg" svc-5.svg
get "$SERV_P/c7597.svg" svc-6.svg
get "$CONT_P/7eee4.svg" icon-phone.svg
get "$CONT_P/ac9de.svg" icon-email.svg
get "$CONT_P/b398f.svg" icon-location.svg
get "$CONT_P/c4045.svg" map.svg
get "$CONT_P/c4437.svg" map-pin.svg

echo "Done. All Figma assets are in public/images."
