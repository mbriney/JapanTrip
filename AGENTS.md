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
