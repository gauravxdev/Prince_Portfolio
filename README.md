# Portfolio website: editing guide

Plain HTML, CSS and JavaScript, with no build step. Open `index.html` in a browser to view it.

```
index.html      all text and images
css/style.css   colours, fonts, layout, animation
js/main.js      arrows, scroll reveals, phone carousel
assets/img/     images used by the site
assets/icons/   tool icons and favicon
reference/      your 15 design images + original hero photo (do not upload)
```

## Change an image

**Easiest way:** save your new image over the old file in `assets/img/` with the same name. No code changes needed.

**Different file name or format (.jpg, .png):** put it in `assets/img/`, then change `src="..."` on the line below. If its shape is different, also update `width` and `height` on that line. Update `alt` to describe the new image.

| Image | Line | File | Current size (px) |
|---|---|---|---|
| Hero person | [index.html:76](index.html#L76) | `assets/img/person.webp` | 953 × 1380 |
| Skills feed grid | [index.html:127](index.html#L127) | `assets/img/feed-grid.webp` | 279 × 345 |
| Instagram profile | [index.html:185](index.html#L185) | `assets/img/instagram-profile.webp` | 241 × 405 |
| Instagram reel insights | [index.html:187](index.html#L187) | `assets/img/instagram-insights.webp` | 221 × 364 |
| Facebook planner | [index.html:217](index.html#L217) | `assets/img/facebook-planner.webp` | 379 × 177 |
| Facebook analytics | [index.html:219](index.html#L219) | `assets/img/facebook-analytics.webp` | 229 × 324 |
| YouTube analytics | [index.html:228](index.html#L228) | `assets/img/youtube-analytics.webp` | 614 × 372 |
| LinkedIn analytics | [index.html:258](index.html#L258) | `assets/img/linkedin-analytics.webp` | 473 × 346 |
| Calendar spreadsheet | [index.html:279](index.html#L279) | `assets/img/calendar-sheet.webp` | 611 × 344 |
| Weekly calendar | [index.html:284](index.html#L284) | `assets/img/calendar-week.webp` | 640 × 365 |
| Post insights | [index.html:306](index.html#L306) | `assets/img/post-insights.webp` | 640 × 461 |
| Comments | [index.html:310](index.html#L310) | `assets/img/comments.webp` | 478 × 564 |
| Meta Ads Manager | [index.html:330](index.html#L330) | `assets/img/meta-ads.webp` | 615 × 371 |
| Google Ads | [index.html:333](index.html#L333) | `assets/img/google-ads.webp` | 612 × 318 |
| Poster 1 | [index.html:383](index.html#L383) | `assets/img/poster-1.webp` | 247 × 246 |
| Poster 2 (starts inside the phone) | [index.html:385](index.html#L385) | `assets/img/poster-2.webp` | 237 × 246 |
| Poster 3 | [index.html:387](index.html#L387) | `assets/img/poster-3.webp` | 247 × 246 |
| Poster 4 | [index.html:389](index.html#L389) | `assets/img/poster-4.webp` | 247 × 246 |
| Poster 5 | [index.html:391](index.html#L391) | `assets/img/poster-5.webp` | 247 × 246 |

The current screenshots are small crops from the design images. For sharp results use images at least **2× the size shown**, in the same proportions. The hero photo needs a pure white or transparent background. Posters should be square.

## Change your details

| Text | Starts at |
|---|---|
| Browser tab title | [index.html:6](index.html#L6) |
| Your name | [index.html:67](index.html#L67) |
| About me | [index.html:72](index.html#L72) |
| Education | [index.html:82](index.html#L82) |
| Certificates | [index.html:90](index.html#L90) |
| Software and tools | [index.html:100](index.html#L100) |
| Email and Instagram (hero) | [index.html:114](index.html#L114) |
| Sample caption | [index.html:359](index.html#L359) |
| Email and Instagram (footer) | [index.html:406](index.html#L406) |

- Email appears twice on its line: once in `mailto:` and once as the visible text.
- Instagram: replace `https://www.instagram.com/` with your full profile link, and `@your.handle` with your handle.
- Long name? Lower `--name-size` at [style.css:21](css/style.css#L21) (desktop) and [style.css:300](css/style.css#L300) (mobile).

## Change colours or fonts

All colours and fonts are variables starting at [style.css:3](css/style.css#L3). If you switch to another Google Font, also update the fonts link in the `<head>` of `index.html`.

Line numbers move if you add or remove lines. Search for `IMAGE:` or `TEXT:` in `index.html` to find every spot.

## Before publishing

- Fill in every placeholder (`Your Name`, `20XX`, `Certificate name`, `hello@example.com`, `@your.handle`).
- Replace the sample screenshots with your own work. They show other brands' accounts and results.
- Replace the posters. Poster 2 and poster 5 include the original designer's handle, and poster 2 their photo.
- Upload everything except `reference/`.
