# Playbook: how this guide was built, and how to build the next one

Read this before starting a guide for another city. It's a running document. Add to it whenever a feature ships or a lesson is learned.

## The idea
A pocket guide for one family on one trip. Not every sight: the right ones for the people going, with the facts you need while standing on the street. It has to work with no signal, one-handed, for three generations.

What made it better than a list of links:
- **It knows the trip.** Dates, flights, where we sleep and what's booked, unlocked by a four-digit family code.
- **It works offline.** Photos, maps, trains and phrases are saved on the phone.
- **Every page answers "so what do I do?"** Directions, call, show the driver, how to order.
- **It has opinions.** A 1 to 5 score on everything, and a reason.
- **It tells stories.** Places mean more when you know what happened there.

## Ask these first
1. Who's going? Ages, legs, diets, obsessions. Ours shaped everything: stationery, watches, vintage, pop culture.
2. Dates, flights, where you sleep. What's booked, what isn't.
3. What's on during those exact dates? Festivals, sports, markets, closures, holidays.
4. What needs booking, and when do tickets open, in home time?
5. What confuses a first-timer there? In Japan: train cards, bullet trains, cash, trash, shoes.
6. What can't you do at which age?

## The features, and where each came from
| Feature | The thought behind it | Where |
| --- | --- | --- |
| Today page | One screen for "what now": countdown, plan, both clocks, weather | `app.js` today |
| Explore, place pages | Search, filters, tap to call, map, website, Save | `data/places.js`, `more.js` |
| Show the driver | A taxi driver needs the address in Japanese, large | `data-taxi` |
| Set-up guides | Train card, bullet train, tax refund, as tick-off steps | `data/guide.js` SETUP |
| Train finder | Knows where you are, suggests as you type, works underground | `route()` in `app.js`, `data/lines.js` |
| Real maps | Google shows local names, so we ship our own English map | `mapview.js`, `map/*.pmtiles` |
| Phrases | Tap to hear it, or show it in huge type | `PHRASES` |
| Food, street food, drinks | What it is, how to eat it, and the closest thing at home | `FOOD`, `STREET`, `DRINKS` |
| Convenience stores | All three chains, evenly | `KONBINI` |
| Shopping by obsession | Themes, not districts | `SHOPTHEMES` |
| Fun at 18, pop culture | The teenager gets his own pages, with the real age rules | `EIGHTEEN`, `POP` |
| Local finds | Places regulars send friends, each checked as still open | `data/gems.js` |
| Festivals | What lines up with our dates | private pack, `events` |
| Home bases, flights | Photos, maps, seats, check-in times | private pack |
| Etiquette | Short yes and no cards | `ETIQUETTE` |
| Season theme | Cherry blossom colors, and where the early trees are | `styles.css`, `BLOOM` |
| Scores, 1 to 5 | So you can tell a must-do from a maybe | `data/scores.js` |
| Check-ins and Our score | See what you've done, and what five-star things are left | `plan.js` stats |
| Roll the dice | For when nobody can decide | `plan.js` dice |
| What's near me | You're here anyway: what else is close, open and not done? | `plan.js` near |
| Design my day | A whole day around hours, travel, meals, rain and what's left | `plan.js` day |
| The story here | What's the deal with this neighborhood? What happened on this corner? | `plan.js` around, `data/around.js` |
| Photos to get | About 20 shots worth planning for, each with a spot, a light and a way to fit everyone in | `plan.js` photos, `data/photos.js` |
| On the plane | A reel everyone swipes through on the flight: the app, landing, logistics, manners, phrases, a short quiz. Photos drift, and small drawings act out the gate, the bow, the chopsticks | `plane.js`, `data/plane.js` |
| Weird and wonderful | The stories you retell: odd museums, strange shrines, a cursed head. Found by reading the city's whole Atlas Obscura list and dropping what had closed | `data/weird.js`, mark `wd:1` |
| Boutiques, and filters on Shopping | The long page needed a way down: pick a kind of shop, a city, or nearest first. Filter rows stay under the back bar | `data/shops.js`, `app.js` shop |
| Medicine and ailments | What to buy by symptom, with the pack's picture to show the shop. No doses: the box and the pharmacist give those | `data/meds.js`, `app.js` ill |
| Linked pictures | Shops and medicine packs rarely have a free photo, so we link the shop's or maker's own and save it on the phone for offline | `data/pics.js`, `sw.tpl.js` |
| Live opening hours | Holidays and odd closing days; our hours are typed in once | `live.js`, needs `private/google-key.txt` |
| Rainy-day page | Best things under a roof, with the week's rain | `live.js` rain |
| Our journal | Photos and a line on each check-in, saved as one file to keep | `journal.js` |
| Back button that stays | Long pages shouldn't mean scrolling up to leave | `app.js` topbar |
| Tour pictures | The listing's own picture, loaded from Viator, with one of ours behind it for offline | `TOURPICS` in `data/scores.js` |
| Self-updating app | The family never has to reinstall | `sw.tpl.js`, `tools/build.mjs` |

## How it's made
- Plain HTML, CSS and JavaScript. No framework, nothing to install, nothing to keep paying for. GitHub Pages hosts it.
- **Content lives in `data/`, code lives outside it.** A new city is mostly new data.
- Each page is one function: `V('name', state => html)`. Buttons carry `data-` attributes, and one click handler reads them.
- The phone remembers saves, check-ins and plans in local storage, under `tabi.`.
- Private details are encrypted into `data/trip.enc.json`. A four-digit code is easy for a family and only a speed bump for an attacker, so nothing that could change a booking goes in.
- Photos are from Wikimedia Commons, cut to about 760 pixels as WebP, with credits in the app.

### How Design my day decides
Start with the timed things already promised. Then fill each gap with the best-scoring place that is open for the whole visit and can be reached in time. A place scores higher if it's rated well, saved, like something you loved, a kind you haven't tried, or special that day. It scores lower if it's far, the same kind as the last stop, or already in another day's plan. Lunch and dinner get their own windows. If none of our restaurants is close, it says so and searches the map.

## Making the next city guide
Plan on most of the time going to research, not code.

1. **Copy the repo** to a new one. Delete what's in `img/`, `map/` and `private/`.
2. **Ask the questions above.** Write `private/trip.json`: `start`, `end`, `homeTz`, `stays`, `book`, `events`, `plan`, `flights`, `limits` (hours you actually have on travel days).
3. **Places.** 60 good ones beat 200. For each: name, local name, address in local script, coordinates, phone, website, hours, price, effort 1 to 3, one line that makes you want to go, two to four tips nobody tells you, and a story if there is one.
4. **Scores and hours** in the same sitting, while you remember. Keep fives rare: about one in eight.
5. **Neighborhoods.** 10 to 20, each with a one-line answer to "what's the deal here?", two or three short paragraphs, and things to spot on the street.
6. **Trains.** Line, color, station number and coordinates, in order. Skip this if it's a driving trip.
7. **Map.** Cut a small area from a Protomaps build. Around 5 to 15 MB per city is fine to save on a phone.
8. **Language, food, etiquette, emergencies.** Replace all of it. Get the emergency numbers from the government's own page.
9. **Change what's Japan-only.** Search the code for `Asia/Tokyo`, `tokyo`, `kyoto`, `JPY`, `ja-JP`, `Airbnb`, `CITY`, `CITYN`, `KMID` and `TST`.
10. **Photos to get.** About 20, no more. For each: where to stand, which light, framing, phone and camera settings, how to get the whole family in, and the rule people break there. Look the rules up fresh: they change every year. Change the sunrise place in `TST` and `KMID`.
11. **Look.** Pick one thing from the place and season and carry it through. Ours is a station sign in blossom time.
12. **Pictures last,** once the list has settled.
13. **Test** light and dark, with the network off, and on a real phone.

## Lessons
- Check every place is still open. Good lists on the web are full of closed shops.
- Read hours twice. Closed on Monday, unless Monday is a holiday, in which case Tuesday.
- Coordinates from memory can be off by a street. Compare with a second source.
- Say when a photo shows a similar thing and not the actual shop.
- Link maps in English (`hl=en`) and by name, with coordinates as the backup.
- iPhone apps saved to the Home Screen start signed out. Put the code in the link so it carries over.
- A phone that has the app installed only updates when the service worker file changes. So: always build.
- Sunrise and sunset can be worked out on the phone in a few lines, so they work offline for any date.
- Some famous photo lanes now ask for permission first. We list where not to shoot next to where to shoot.
- When Commons search is down, its categories still load.
- Commons and Wikipedia slow you down if you ask for too much. Ask in batches and wait.
- The planner was tested by making hundreds of days and checking each one for closed doors, impossible travel and repeats. Then read a few by eye. The eye found two dinners in one evening; the test didn't.
- When two assistants share a repo, rules about what not to do aren't enough. Give them a recipe and a script for each step.
- Write like a friend who's been there. Short, specific and honest about what to skip.

## Ideas not built yet
- Saves and check-ins shared between the family's phones (needs a small private store online).
- Hot springs, more hikes, packing and laundry.

## Log
Newest first. One line for each release.
- **2027-01-02** Medicine and ailments guide with 26 products. 17 boutiques, and filters on the Shopping page. 32 more weird places after a pass through all of Atlas Obscura's Tokyo and Kyoto lists, plus tiny things to spot. Linked pictures, saved for offline.
- **2027-01-02** On the plane: a swipe-through guide for the flight. Weird and wonderful: 16 new odd places, a filter in Explore and a choice on the dice.
- **2027-01-02** Live opening hours (waiting for a Google key), rainy-day page, photos and notes on check-ins, Our journal. Roll the dice picks by type and by the city you're in. The back button stays as you scroll. Pictures on tours and classes. `tools/check.mjs` now catches two scripts using the same name.
- **2027-01-02** Step-by-step for adding a place in `AGENTS.md`, and `tools/photo.py` for photos.
- **2027-01-02** Photos to get: 22 shots with sunrise and sunset times, in What's near me, Design my day and Our score.
- **2027-01-01** Tabelog download link in Apps worth having. Hikiniku to Come (added by Muse) given a score and hours.
- **2027-01-01** Scores for everything, check-ins, Our score, Roll the dice, What's near me, Design my day, The story here. Added this playbook, `AGENTS.md` and `tools/check.mjs`. Photos for five places Muse added.
- **2027-01-01** (Muse) Nakiryu ramen, Kinosaki Onsen, Takeda Castle, Kobe, and the self-drive night tour.
- **2027-01-01** Local finds and what locals know.
- **2026-12-31** English maps, subway map, train finder, home bases, flights, museums, nightlife, drinks, pop culture, street food, slideshows, quick start, self-update.
- **2026-12-31** Cherry blossom theme. First version.
