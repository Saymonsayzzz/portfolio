# Interview decks — 3 cases

HTML presentation for hiring interviews, deepened from `portfolio-3cases.html`.

## Open

```bash
python3 -m http.server 8765 --bind 127.0.0.1
```

Open [http://127.0.0.1:8765/interview/](http://127.0.0.1:8765/interview/).

## Sections

Three switchable chapters in the header (also keys `1` / `2` / `3`, `0` = overview):

1. **Касса**
2. **Ежедневный челлендж**
3. **Partner Home**

Inside a chapter: `←` `→`, click, swipe. `F` = fullscreen.

## Content

- Source narrative: Project store `docs/portfolio-3cases.html`
- Structured data: `content.json`
- Visuals: `media/{kassa,challenge,home}-NN.*` extracted from that HTML
- Chrome UI: RU/EN; case body keeps the full Russian write-up from the source

## Note on partner site assets

This folder does **not** write into `assets/img/cases/` on the portfolio site, so it won’t conflict with parallel Figma→site image work.
