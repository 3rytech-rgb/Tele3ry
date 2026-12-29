'use strict';

const STORE_KEY = 'tele3ry:posts';

/* ---------- built-in posts ---------- */

const SEED_POSTS = [
  {
    slug: 'welcome-to-tele3ry',
    title: 'Welcome to Tele3ry',
    author: 'Tele3ry',
    createdAt: '2026-12-28T12:00:00.000Z',
    content: `<p><strong>Tele3ry</strong> is a tiny, static publishing tool in the spirit of <a href="https://telegra.ph/">Telegraph</a> — open a page, write, publish, share a link. No account.</p>
<p>The difference: <strong>Tele3ry renders your CSS.</strong> Real Telegraph sanitizes pages down to a fixed tag whitelist and drops stylesheets, classes and style attributes. Here a post is three fields — title, HTML, CSS — and the stylesheet is loaded after the base theme, so it can restyle anything.</p>
<h3>What loads</h3>
<ul>
  <li><code>content</code> — arbitrary HTML, including classes and inline styles; scripts and event handlers are stripped.</li>
  <li><code>CSS</code> — a raw stylesheet applied to the page after the base theme. Full cascade access, including <code>body</code> and <code>:root</code>.</li>
</ul>
<h3>How publishing works</h3>
<p>There is no backend. Publishing stores the post in your browser's <code>localStorage</code> and opens it at <code>post.html?s=…</code>. To send it elsewhere, use <em>Copy share link</em>: the whole post is encoded into the URL fragment (<code>#p=…</code>), so anyone with the link can read it.</p>
<aside>Heads up: shared payloads live in the URL itself — anyone holding the link can read the post, and very large posts make very long URLs.</aside>
<h3>Try it</h3>
<p>Open <a href="write.html">Write</a>, paste HTML, drop some CSS in the second box, and watch the preview update live. Or open the <a href="post.html?s=css-render-demo">CSS Render Demo</a>.</p>
<hr>
<p>Built as a static site on GitHub Pages. Base theme: Telegraph-style serif column, light/dark aware.</p>`,
    css: ''
  },
  {
    slug: 'css-render-demo',
    title: 'CSS Render Demo',
    author: 'Tele3ry',
    createdAt: '2026-12-29T12:00:00.000Z',
    content: `<p class="lead">Real Telegraph strips <code>&lt;style&gt;</code>, <code>class</code> and every style attribute. Tele3ry keeps them: write HTML and CSS, publish, and the page renders exactly as you styled it.</p>

<div class="hero">
  <div class="hero-glow"></div>
  <span class="chip">Live CSS</span>
  <h3>Style is part of the text.</h3>
  <p>Custom properties, gradients, grid, hover transitions — all rendered.</p>
</div>

<div class="grid">
  <div class="card">
    <span class="num">01</span>
    <h4>Write HTML</h4>
    <p>Paragraphs, lists, figures, divs — the full markup, not a whitelist.</p>
  </div>
  <div class="card">
    <span class="num">02</span>
    <h4>Add CSS</h4>
    <p>A dedicated stylesheet rendered after the base theme.</p>
  </div>
  <div class="card">
    <span class="num">03</span>
    <h4>Publish</h4>
    <p>Saved in your browser; share links carry the whole post in the URL.</p>
  </div>
</div>

<blockquote class="quote">“Typography is the craft of endowing human language with a durable visual form.” — Robert Bringhurst</blockquote>

<p>Inline styling works too: <mark class="hl">highlighted terms</mark>, <span class="pill">pills</span>, and <span class="grad-text">gradient text</span>.</p>

<pre><code>.hero {
  background: linear-gradient(135deg,
    #6c5ce7, #00b8d4);
  border-radius: 20px;
}</code></pre>

<hr>

<aside>Tip: open <a href="write.html">Write</a> and watch the preview update live — or edit this page's source in your own post.</aside>`,
    css: `:root {
  --brand: #6c5ce7;
  --brand-2: #00b8d4;
  --ink: #14121f;
  --paper: #f7f6ff;
  --card-line: #e4e1f4;
}
body {
  background: var(--paper);
  color: var(--ink);
  font-family: "Avenir Next", "Segoe UI", system-ui, sans-serif;
}
.post-title { font-size: clamp(32px, 6vw, 52px); letter-spacing: -0.02em; }
.post-meta { color: var(--brand); }
.lead { font-size: 1.12em; color: #5b5675; }

.hero {
  position: relative;
  overflow: hidden;
  margin: 28px 0 24px;
  padding: 34px 28px;
  border-radius: 20px;
  background: linear-gradient(135deg, var(--brand), var(--brand-2));
  color: #fff;
  box-shadow: 0 18px 40px -18px rgba(108, 92, 231, .65);
}
.hero-glow {
  position: absolute;
  inset: -40% -20% auto auto;
  width: 280px;
  height: 280px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(255, 255, 255, .4), transparent 65%);
  pointer-events: none;
}
.hero h3 { margin: 14px 0 6px; font-size: 1.7em; line-height: 1.1; color: #fff; }
.hero p { margin: 0; opacity: .9; }
.chip {
  display: inline-block;
  font-size: .62em;
  font-weight: 700;
  letter-spacing: .14em;
  text-transform: uppercase;
  padding: 4px 10px;
  border-radius: 999px;
  background: rgba(255, 255, 255, .22);
  border: 1px solid rgba(255, 255, 255, .35);
}

.grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; margin: 22px 0; }
@media (max-width: 560px) { .grid { grid-template-columns: 1fr; } }
.card {
  background: #fff;
  border: 1px solid var(--card-line);
  border-radius: 14px;
  padding: 16px;
  transition: transform .2s ease, box-shadow .2s ease;
}
.card:hover { transform: translateY(-3px); box-shadow: 0 12px 28px -14px rgba(60, 50, 130, .45); }
.card .num { font-size: .62em; font-weight: 800; letter-spacing: .12em; color: var(--brand); font-family: ui-monospace, monospace; }
.card h4 { margin: 8px 0 4px; font-size: 1em; }
.card p { margin: 0; font-size: .82em; line-height: 1.45; color: #6a6584; }

.quote {
  margin: 26px 0;
  padding: 18px 20px;
  border-left: 4px solid var(--brand);
  border-radius: 0 14px 14px 0;
  background: #efedff;
  font-style: italic;
  color: #3f3a63;
}

.hl { background: linear-gradient(transparent 55%, #ffe066 55%); padding: 0 2px; color: inherit; }
.pill {
  display: inline-block;
  font-size: .78em;
  padding: 2px 10px;
  border-radius: 999px;
  background: var(--brand);
  color: #fff;
}
.grad-text {
  background: linear-gradient(90deg, var(--brand), var(--brand-2));
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  font-weight: 700;
}
pre { border-radius: 14px; }
.footer { border-color: var(--card-line); }

@media (prefers-color-scheme: dark) {
  body { background: #0e0d16; color: #e9e7f5; }
  .lead { color: #a6a2c4; }
  .card { background: #17152a; border-color: #2a2745; }
  .card p { color: #a6a2c4; }
  .quote { background: #17152a; color: #cfcbea; }
  pre { background: #17152a; }
  .footer { border-color: #2a2745; }
}`
  }
];

/* ---------- sanitizer ---------- */

function sanitizeHTML(html) {
  const doc = new DOMParser().parseFromString(String(html == null ? '' : html), 'text/html');
  doc.querySelectorAll('script, style, link, meta, base, object, embed, iframe, frame, frameset, form, input, button, select, textarea').forEach((el) => el.remove());
  doc.querySelectorAll('*').forEach((el) => {
    for (const attr of Array.from(el.attributes)) {
      const name = attr.name.toLowerCase();
      if (name.startsWith('on')) {
        el.removeAttribute(attr.name);
        continue;
      }
      if (/(^|:)href$|^src$|^action$|^formaction$|^poster$|^data$/.test(name) &&
          /^\s*(javascript|vbscript|data:text\/html)/i.test(attr.value)) {
        el.removeAttribute(attr.name);
      }
    }
  });
  return doc.body.innerHTML;
}

/* ---------- storage ---------- */

function loadLocalPosts() {
  try {
    const parsed = JSON.parse(localStorage.getItem(STORE_KEY) || '[]');
    return Array.isArray(parsed) ? parsed.filter((p) => p && typeof p === 'object' && typeof p.slug === 'string') : [];
  } catch {
    return [];
  }
}

function saveLocalPosts(posts) {
  localStorage.setItem(STORE_KEY, JSON.stringify(posts));
}

function allPosts() {
  const local = loadLocalPosts();
  const localSlugs = new Set(local.map((p) => p.slug));
  const merged = [...local, ...SEED_POSTS.filter((p) => !localSlugs.has(p.slug))];
  return merged.sort((a, b) => String(b.createdAt || '').localeCompare(String(a.createdAt || '')));
}

function getPost(slug) {
  return allPosts().find((p) => p.slug === slug) || null;
}

function newSlug() {
  const alphabet = 'abcdefghijklmnopqrstuvwxyz0123456789';
  const bytes = new Uint8Array(10);
  crypto.getRandomValues(bytes);
  let out = '';
  for (const b of bytes) out += alphabet[b % alphabet.length];
  return out;
}

function publishPost({ title, author, content, css }) {
  const posts = loadLocalPosts();
  const used = new Set([...posts.map((p) => p.slug), ...SEED_POSTS.map((p) => p.slug)]);
  let slug = newSlug();
  while (used.has(slug)) slug = newSlug();
  const now = new Date().toISOString();
  const post = {
    slug,
    title: String(title || '').trim() || 'Untitled',
    author: String(author || '').trim() || 'Anonymous',
    content: sanitizeHTML(content || ''),
    css: String(css || ''),
    createdAt: now,
    updatedAt: now
  };
  posts.push(post);
  saveLocalPosts(posts);
  return post;
}

/* ---------- share links (#p=<base64 utf-8 json>) ---------- */

function bytesToBase64(bytes) {
  let bin = '';
  for (const b of bytes) bin += String.fromCharCode(b);
  return btoa(bin);
}

function base64ToBytes(b64) {
  const bin = atob(b64);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return bytes;
}

function encodePost(post) {
  const payload = {
    v: 1,
    title: post.title,
    author: post.author,
    createdAt: post.createdAt,
    content: post.content,
    css: post.css
  };
  return bytesToBase64(new TextEncoder().encode(JSON.stringify(payload)));
}

function decodePost(token) {
  try {
    const data = JSON.parse(new TextDecoder().decode(base64ToBytes(token)));
    if (!data || typeof data !== 'object' || typeof data.title !== 'string' || typeof data.content !== 'string') return null;
    return {
      slug: '',
      title: data.title,
      author: typeof data.author === 'string' ? data.author : 'Anonymous',
      createdAt: typeof data.createdAt === 'string' ? data.createdAt : '',
      content: sanitizeHTML(data.content),
      css: typeof data.css === 'string' ? data.css : ''
    };
  } catch {
    return null;
  }
}

/* ---------- helpers ---------- */

function escapeHTML(value) {
  return String(value == null ? '' : value).replace(/[&<>"']/g, (ch) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[ch]));
}

function formatDate(iso) {
  if (!iso) return '';
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return '';
  return date.toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' });
}
