# DoL Save Editor

A static, in-browser save editor for [Degrees of Lewdity](https://vrelnir.blogspot.com/) and the DoL Plus (localStorage) fork. It is meant to make edits understandable: every listed field has a plain-English explanation, the valid range, and the new-game default taken from the game’s own variable init.

**Nothing is uploaded.** Files and pasted strings never leave your browser.

This is a fan-made helper. It is not affiliated with, endorsed by, or officially supported by Vrelnir or the Degrees of Lewdity project.

## What it does

- Loads a `.save` file (from “Save to file”) or a pasted string (from “Get Save Data” / “Copy Text Area”).
- Understands SugarCube 2 saves used by DoL Plus and vanilla DoL 0.4 / 0.5: LZ-String `compressToBase64` JSON, including the later “data + short metadata trailer” export format, older single-blob exports, and multi-moment / delta-encoded history.
- Edits only the **latest history moment**. Earlier moments in the same save are left intact.
- Re-encodes a new `.save` you can download or copy back into the game.
- Shows a **diff of changes** before you export.
- Lets you **reset any field** to the value that was in the file, or revert every edit at once.
- Keeps an **automatic copy of the original** in memory (and, when the browser allows it, in local storage on this machine) and offers “Download original backup”.

Dictionary-compressed slot saves (rare if you used “Get Save Data”) are expanded when the included DoL dictionaries can read them. If one still fails, export the save again from the game with “Get Save Data” or “Save to file”.

## Categories

Fields are grouped and searchable. DoL Plus-only values are marked **Plus**.

| Category | Examples |
| --- | --- |
| Character | Name, gender, eye and hair colour, hair length, skin colour, body sizes, birthday |
| Stats & skills | Beauty, physique, willpower, the four school subjects, swimming, athletics, skulduggery, dancing, tending, housekeeping, cool, delinquency |
| Traits & mental state | Stress, trauma, arousal, control, pain, tiredness, awareness, purity, promiscuity, exhibitionism, deviancy |
| Money & inventory | Money and black money (stored in pence: 100 = £1.00), plus a list of worn item names |
| Time & calendar | `$timeStamp`, the clock the game builds `Time.date` from |
| Location | `$location`, `$bus`, indoors / outdoors |
| Reputation & fame | `$fame.*` categories, current crime levels, Plus town / public rumour scores, school rumour step |
| Relationships | Named adult NPCs: love (or the game’s own label such as respect or affection), interest, dominance, trust |
| Transformations | Wolf, cat, cow, bird, fox, angel, demon, Plus forms (bunny, bee, sheep, and so on), and `$transformPreferred` |
| Continence | Plus hunger, thirst, bladder, bowels, continence rank (Leaky–Steel) and XP |
| Settings & flags | Debug, ironman (with a warning), tutorial, adult shop unlocked, image and audio toggles |
| Advanced | A type-aware JSON tree of every other variable on the latest moment |

Relationship editing **excludes school students and Danny**. That is intentional.

## How to use

1. Open `index.html` in a modern browser, or from this folder run `python3 -m http.server 4173` and visit `http://localhost:4173`.
2. Keep a backup of your real save.
3. Load a file or paste a string.
4. Download the original backup, then edit the fields you care about.
5. Read the change list. Download the edited `.save` or copy the string.
6. In the game, use “Load from file” or “Load Save Data”.

## Limits and warnings

- Bad values can still confuse the game even when they pass a range check. Prefer small, deliberate edits.
- Ironman saves are integrity-checked by the game. Changing them can make the official loader reject the file.
- Clothing, wardrobe, pregnancy, and other large objects are visible in Advanced, not as a full shop UI.
- The editor does not include any game images, audio, or other assets.

## Development

```bash
npm test
```

Tests cover decode / encode round-trips (including history), student exclusion, and the ranges taken from the game source. A headless check against the local DoL Plus build is in `tests/roundtrip-game.test.mjs` when that game HTML is available.

## Credits and licence

- *Degrees of Lewdity* is created by Vrelnir and contributors. This tool is unofficial.
- The SugarCube 2 story format is © Thomas M. Edwards (BSD-2-Clause). A small Diff helper from SugarCube is vendored to read delta-encoded history.
- LZ-string is © Pieroxy (WTFPL).
- Optional compressor dictionaries come from Degrees of Lewdity and are included only so some compressed saves can be opened.
- This editor’s own code is released under the MIT License (see `LICENSE`).

Proposed public repo and site (not created yet):

- GitHub: `https://github.com/redcommand025/dol-save-editor`
- Pages: `https://redcommand025.github.io/dol-save-editor/`
