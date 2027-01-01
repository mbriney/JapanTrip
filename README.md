# Tabi, our Japan guide

Mobile guide to Tokyo and Kyoto. Live at https://japan.mattbriney.com

Plain HTML, CSS and JavaScript. No build dependencies, no trackers, works offline once installed.

## Put it on an iPhone
Open the site in Safari, tap Share, then Add to Home Screen. Open it once on Wi-Fi and wait for "Ready offline".

## Editing
| What | Where |
| --- | --- |
| Places, shops, restaurants, day trips | `data/places.js` |
| Setup steps, trains, food, phrases, etiquette, stories | `data/guide.js` |
| Museums, nightlife, more shops, street food, drinks, pop culture, tours | `data/more.js` |
| Local finds and insider tips | `data/gems.js` |
| Subway lines and stations | `data/lines.js` |
| Dates, flights, addresses, bookings, daily plan, events | `private/trip.json` (never committed) |

After any change:

```
node tools/seal.mjs     # only if private/trip.json changed
node tools/build.mjs    # always: refreshes the offline cache version
git add -A && git commit -m "Update guide" && git push
```

Installed phones check for a new version when opened, when they come back to the front and every hour, then refresh the pages, photos and trip details by themselves.

## Maps
`map/*.pmtiles` are small OpenStreetMap extracts (via Protomaps) of Tokyo and Kyoto with English labels, drawn by MapLibre in `mapview.js`. The subway map is our own drawing from station data, so it works offline.

## Private trip details
This repo is public, so dates and addresses are encrypted (AES-GCM, key from a short family code via PBKDF2) into `data/trip.enc.json`. The code lives in `private/code.txt`, which git ignores. Anyone with the family link can read the trip, so share it with care. A short code slows down a determined stranger but won't stop one, so nothing that would let someone change a booking goes in the file. Photos of where we stay sit in `private/home` and are sealed in the same pack. To change the code, edit `private/code.txt`, then seal, build and push.

## Credits
Photos are from Wikimedia Commons; photographers and licenses are listed in the app under Settings and in `data/credits.js`. Some place details © OpenStreetMap contributors, ODbL.
