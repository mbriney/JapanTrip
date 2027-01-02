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
| Weird and wonderful places | `data/weird.js` |
| Boutiques | `data/shops.js` |
| Medicine by ailment | `data/meds.js` |
| Linked pictures (shops, medicine packs) | `data/pics.js` |
| Our 1 to 5 scores for everything | `data/scores.js` |
| Opening hours and visit lengths the planner can read | `data/hours.js` |
| Neighborhood stories and historic spots | `data/around.js` |
| Photos to get: where to stand, when, and the rules | `data/photos.js` |
| Subway lines and stations | `data/lines.js` |
| Dates, flights, addresses, bookings, daily plan, events | `private/trip.json` (never committed) |

After any change:

```
node tools/seal.mjs     # only if private/trip.json changed
node tools/check.mjs    # finds missing scores, hours, photos and broken links between files
python3 tools/photo.py ID "File:Name.jpg"   # a Commons photo, with its credit
node tools/build.mjs    # always: refreshes the offline cache version
git add -A && git commit -m "Update guide" && git push
```

Installed phones check for a new version when opened, when they come back to the front and every hour, then refresh the pages, photos and trip details by themselves.

## What it does
`app.js` is the guide: pages, search, train finder, phrases, money, sign-in. `mapview.js` draws the maps. `plan.js` holds check-ins, Our score, Roll the dice, What's near me, Design my day, The story here and Photos to get. `live.js` holds live opening hours and the rainy-day page. `journal.js` holds photos and notes on check-ins, and Our journal. `plane.js` is the swipe-through guide for the flight; its words are in `data/plane.js`. `data/weird.js` holds the weird and wonderful places.

Check-ins live on each phone (`tabi.been`). They drive the stats page and keep finished places out of the dice, the nearby list and day plans.

## More to read
- `PLAYBOOK.md`: how and why this was built, and how to make the next city guide from it. Update it with every feature.
- `AGENTS.md`: rules for the AI assistants that edit this repo.

## Maps
`map/*.pmtiles` are small OpenStreetMap extracts (via Protomaps) of Tokyo and Kyoto with English labels, drawn by MapLibre in `mapview.js`. The subway map is our own drawing from station data, so it works offline.

## Private trip details
This repo is public, so dates and addresses are encrypted (AES-GCM, key from a short family code via PBKDF2) into `data/trip.enc.json`. The code lives in `private/code.txt`, which git ignores. Anyone with the family link can read the trip, so share it with care. A short code slows down a determined stranger but won't stop one, so nothing that would let someone change a booking goes in the file. Photos of where we stay sit in `private/home` and are sealed in the same pack. To change the code, edit `private/code.txt`, then seal, build and push.

Two optional files go in the same encrypted pack when `tools/seal.mjs` runs:

- `private/google-key.txt`: a Google Maps key for live opening hours. Use one limited to this site's address and to Places API (New), with a low daily quota. Without it, the app links to Google's listing instead. Google's hours are never stored, and never shown beside our own map.
- `private/album.txt`: the link to a shared Google Photos album. Without it, the album button stays hidden.

Journal photos stay on the phone that added them. Save or share the journal from one phone, then add that file on another to join them.

## Credits
Photos are from Wikimedia Commons; photographers and licenses are listed in the app under Settings and in `data/credits.js`. Some place details © OpenStreetMap contributors, ODbL.
