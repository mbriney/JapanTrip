# Rules for anyone, or any AI, editing this repo

More than one assistant works here (Claude and Muse, at least), sometimes on the same day. These rules keep us from undoing each other.

1. **Pull first, and again right before you push.** `git pull --rebase`. Never force-push. Never rewrite history.
2. **Edit, don't replace.** Change the lines you need. Don't regenerate a whole data file from an old copy: someone may have added a place since.
3. **If a rebase conflicts, keep both sides.** In data files, both new entries stay. `index.html` (the `TABI_V` line) and `sw.js` are generated: take either side, then run the build.
4. **Every push needs a build.** `node tools/build.mjs`. Without it, installed phones never see your change. This is the step most often missed.
5. **Run `node tools/check.mjs`.** A new place needs a score in `data/scores.js`, hours in `data/hours.js` and a photo. It still works without them (score 3, "check the hours"), but it's treated as average.
6. **This repo is public.** No family names, travel dates, addresses, flight numbers, phone numbers or the family code in any committed file, commit message or comment. They go in `private/trip.json`, which git ignores, and are encrypted by `node tools/seal.mjs`.
7. **`private/` isn't in git, so it can't be merged.** Before changing it, read the current copy on the owner's Mac, change only your part, and put it back the same day. Only the person holding the newest copy should run `seal.mjs`. Otherwise an old plan replaces a new one.
8. **Keep the docs current.** New feature: update `README.md` and add a line to the log in `PLAYBOOK.md`.

Small commits with plain messages make all of this easier.

# Adding a place, start to finish

Finish all of this before you push. A half-added place makes work for the next assistant.

1. **Check it's real.** Still open, right address, right hours, from its own site or a recent source. Check it isn't already here: `grep -in "name" data/*.js`.
2. **Add the entry** to `data/places.js`, next to others like it. Copy this shape:
   ```js
   {id:'example',c:'tokyo',k:'eat',n:'Example Ramen',j:'例ラーメン',a:'Shibuya',ad:'東京都渋谷区…',l:[35.6591,139.7006],tel:'+81312345678',w:'https://…',hr:'11:00–15:00. Closed Sun.',p:'¥1,500',f:1,
    h:'One line that makes you want to go.',
    t:['A tip nobody tells you.','What to order, or when to go.'],
    s:'Optional. The story behind it.'},
   ```
   `id` never changes once it's live, because check-ins depend on it. `c` is `tokyo`, `kyoto` or `trips`. `k` is `see`, `do`, `eat`, `shop` or `night`. `f` is how hard it is on the feet, 1 to 3. `ad` is in Japanese, for taxi drivers. Leave out `tel` or `w` if there isn't one. Never guess.
   Optional marks: `m:1` museum, `cu:1` Japanese culture, `y:1` good at 18, `sf:1` street food, `hg:1` local find, `wd:1` weird and wonderful, `age:'20 and over'`, `g:'boutique'` the kind of shop (must match a `g` in `SHOPTHEMES`), `book:` how to book.
3. **Score it** in `data/scores.js`: 5 don't miss, 4 go out of your way, 3 good if you're close, 2 if it's your thing, 1 only if you're right there. Most places are a 3. Keep fives rare.
4. **Add hours** to `data/hours.js`. The top of that file explains the short form, such as `'11-15 17-21 -Wed'`. Add `B` if it needs a booking. A visit of an unusual length goes in `MINS`. Add it to `WET` if it's no fun in rain, `MEAL` or `SNACK` if it's food, and `ADULT` if it's 20 and over.
5. **Add a photo:** `python3 tools/photo.py example "File:Name on Commons.jpg"`. Only Wikimedia Commons, so the credit is right. If it shows a similar thing and not the actual place, add the id to `LIKE` in `app.js`. If Commons has nothing, add a link to the shop's own picture in `data/pics.js` (don't copy the file), and look at it on the site first. If nothing honest exists, leave it out and say so in the commit.
6. **Food or drink?** `FOOD`, `STREET` and `DRINKS` in `data/guide.js` and `data/more.js` need a score too. Photos work the same way, using the food's id.

7. **Medicine** lives in `data/meds.js`. Check every fact against the maker's page or the package insert. Never write a dose, and never soften a warning.

**How it should read:** like a friend who's been there. Short sentences, specific, honest about what to skip. Say "someone who minds stairs" or "anyone under 20", never a person's name.

# Before every push

```sh
git pull --rebase
node tools/check.mjs     # must say 0 problems, and no gaps for anything you added
node tools/build.mjs     # must be the last step before the commit
git add -A && git commit -m "What changed, in plain words" && git push
```

Put the build in the same commit as the change. If they're pushed separately, phones miss the change until the second one arrives. Then open japan.mattbriney.com and look at what you added.

Can't run one of these? Say so in the commit message, so the next assistant knows what's left.
