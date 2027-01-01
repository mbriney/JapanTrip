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
| Dates, addresses, bookings, daily plan, events | `private/trip.json` (never committed) |

After any change:

```
node tools/seal.mjs     # only if private/trip.json changed
node tools/build.mjs    # always: refreshes the offline cache version
git add -A && git commit -m "Update guide" && git push
```

Phones pick up the new version the next time they open the guide with a signal.

## Private trip details
This repo is public, so dates and addresses are encrypted (AES-GCM, key from a passphrase via PBKDF2) into `data/trip.enc.json`. The passphrase lives in `private/code.txt`, which git ignores. Anyone with the family link can read the trip, so share it with care. To change the code, edit `private/code.txt`, then seal, build and push.

## Credits
Photos are from Wikimedia Commons; photographers and licenses are listed in the app under Settings and in `data/credits.js`. Some place details © OpenStreetMap contributors, ODbL.
