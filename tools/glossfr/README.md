# French interlinear glosses (`data/glossfr/H.json.gz`, `data/glossfr/G.json.gz`)

Each file maps an English STEPBible word gloss (TAHOT for Hebrew/Aramaic, TAGNT for Greek, as stored in
`data/ch/*.json.gz`, plus the short lexicon glosses in `data/lex/`) to a French gloss. Entries whose French equals the English
(e.g. many names) are left out; the app falls back to the English string.

How they are made (`build.py`):

1. `manual.tsv`: hand-written French for the most frequent glosses and for spot-checked passages
   (Genesis 1, Psalm 23, John 1), using Louis Segond 1910 vocabulary (l’Éternel, la Parole, les ténèbres, l’étendue…).
   `markers.tsv` translates the contents of supplied-word markers (`[is]` → `[est]`, `<obj.>` stays `<obj.>`), and
   `names.tsv` fixes proper names to their LSG spelling.
2. Everything else is split into markers and plain text; plain text is machine-translated offline with
   Helsinki-NLP `opus-mt-en-fr` (CC BY 4.0) through CTranslate2, then markers, `and`-prefixes (`et`),
   possessive suffixes (`name his` → `son nom`), plural markers (`[s]`, `<s>`) and French punctuation spacing are put back.
3. In the app, the Greek article (`the`) is chosen from the parsing (case and number; singular stays `le/la` because Greek
   and French genders differ).

The result is approximate and labelled so in the app. Derived from STEPBible data (CC BY 4.0, www.STEPBible.org).

Rebuild: `python3 -m venv venv && venv/bin/pip install ctranslate2 transformers sentencepiece torch`, convert the model with
`ct2-transformers-converter --model Helsinki-NLP/opus-mt-en-fr --output_dir ct2-enfr-f32`, set `REPO` in `build.py`, run it,
then gzip `out/H.json` / `out/G.json` into `data/glossfr/`.
