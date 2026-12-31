# The Claw - source

`build.py` turns `content/` (markdown parts, source tables and JSON data) into the static site at the repo root.

    CLAW_REPORT=src/content CLAW_OUT=. STRICT=1 python3 src/build.py
    CLAW_OUT=. python3 src/og.py <source count>

Footnotes are `[^key]` in the parts; keys map to URLs in `content/frag/*-sources.tsv`.
Datasets (`*-rules.json`, `*-numbers.json`) become /rules/ and /numbers/, each also published as JSON.\nThe hub's claw machine lives in `app.js` and `style.css` (`.cl`).\n`og.py` needs Pillow.\n