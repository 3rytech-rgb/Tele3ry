# Tele3ry

A tiny, static publishing tool in the spirit of [Telegraph](https://telegra.ph/) — except it renders your CSS.

Real Telegraph sanitizes posts down to a fixed whitelist of tags and drops `<style>`, `class`, and every `style` attribute. Tele3ry keeps a post as three fields — title, HTML, CSS — and applies the stylesheet after the base theme, so pages look the way you wrote them.

Live: <https://3rytech-rgb.github.io/Tele3ry/>

## Features

- Telegraph-style reading experience: 640px serif column, light/dark aware, no account.
- **Write** (`write.html`): title, author, HTML content, CSS; live sandboxed preview as you type.
- **Publish without a backend**: posts are saved in `localStorage` and opened at `post.html?s=<slug>`.
- **Share links**: a post can be encoded into the URL fragment (`post.html#p=…`), so anyone with the link can read it.
- **Sanitized content**: scripts, event handlers, `javascript:` URLs, `<style>` tags and embeds are stripped; CSS is applied as a stylesheet, not executable code.
- Two built-in posts, including a **CSS Render Demo** (gradients, grid, custom properties, hover transitions, dark-mode overrides).

## How it works

| Piece | Role |
| --- | --- |
| `index.html` | Home: lists built-in + local posts |
| `write.html` | Editor with live preview (sandboxed iframe) |
| `post.html` | Renders a post by `?s=` slug or `#p=` shared payload |
| `css/base.css` | Telegraph-style base theme; post CSS loads after it |
| `js/store.js` | Seed posts, sanitizer, localStorage store, share encode/decode |

No build step, no dependencies, no server. Run locally:

```sh
python3 -m http.server 8080
# open http://localhost:8080/
```

## Notes and limits

- Posts in `localStorage` are per browser and device; delete site data to clear them.
- Share links put the whole post in the URL. Long posts make long links; anyone with the link can read it; it is not private or encrypted.
- Scripts never run from post content, by design.
