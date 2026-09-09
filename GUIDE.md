# Build Your Portfolio Page — Step by Step

A working template lives in this repo (`index.html`, `css/styles.css`, `js/main.js`).
**Don't just open it and edit.** Work through the steps below and write each part
yourself first, then diff yours against the template to see what you missed. That's
the only version of this where you actually learn the CSS.

Budget: **one working day** for a solid v1. Don't spend a week on it — the projects
you link to matter far more than the page linking to them.

---

## Step 0 — Setup (15 min)

```
portfolio/
├── index.html
├── css/styles.css
├── js/main.js
├── assets/          ← screenshots, favicon, CV pdf
└── README.md
```

Why separate files instead of one big HTML file? Because the browser caches CSS
separately, and because you'll have three pages eventually and won't want to copy
the styles into each one.

Open `index.html` in a browser. Install the **Live Server** extension in VS Code so
it reloads on save — you'll do this loop several hundred times today.

---

## Step 1 — The HTML skeleton (30 min)

Write the whole page's *structure* before writing a single line of CSS. No colours,
no layout. It will look like a Word document from 1996. That is correct.

The three `<meta>`/`<title>` lines in the head are not decoration:

- `charset="UTF-8"` — stops apostrophes and dashes rendering as `â€™`
- `viewport` — **without this the page renders zoomed-out on every phone.** The
  single most common reason a beginner's site "isn't responsive" is a missing
  viewport tag, not the CSS.
- `<title>` and `<meta name="description">` — this is what Google and LinkedIn show.
  Make it `Your Name — Unity Developer, Training Simulations`, not `My Portfolio`.

Use real semantic tags, not `<div>` for everything:

| Tag | Use it for |
|---|---|
| `<header>` | top bar |
| `<nav>` | the link menu |
| `<main>` | everything between header and footer — **exactly one per page** |
| `<section>` | About, Skills, Projects, Contact |
| `<article>` | one self-contained thing: a project card |
| `<footer>` | bottom bar |

This isn't pedantry. Screen readers navigate by these landmarks, and search engines
weight them. It also costs you nothing — they're the same characters.

**Heading order matters:** one `<h1>` on the page (your hero line), `<h2>` for each
section, `<h3>` inside them. Never skip a level to get a smaller size — that's what
CSS is for.

**Your turn:** write the full skeleton with placeholder text, all four sections,
before continuing.

---

## Step 2 — Design tokens (20 min)

Open `css/styles.css` and look at `:root` first. Every colour and spacing value in
this template is a variable:

```css
:root {
  --bg:      #0f1115;
  --text:    #e7e9ee;
  --accent:  #5b8cff;
  --space-3: 1.5rem;
}
```

used as `background: var(--bg);`

Do this before anything else. It means changing your accent colour is one edit
instead of forty, and it stops the drift where you end up with `#5b8cff`,
`#5b8dff` and `#5c8cff` scattered through the file.

**Pick a real palette.** One accent colour, one dark background, two text greys.
Coolors.co if you want to generate one. Resist adding a second accent — two accent
colours is the fastest way to make a page look amateur.

Then the base rules directly under it:

```css
*, *::before, *::after { box-sizing: border-box; }
```

Without this, `width: 300px; padding: 20px` gives you an element **340px** wide.
With it, 300px means 300px. Every real project sets this on line one.

```css
img { max-width: 100%; display: block; }
```
Stops a large screenshot from blowing out your layout on mobile.

---

## Step 3 — The container (10 min)

```css
.container {
  width: 100%;
  max-width: 1140px;
  margin-inline: auto;
  padding-inline: 1.5rem;
}
```

Four lines that do most of the responsive work on the whole site: content is
centred, never wider than 1140px on a big monitor, and always has breathing room
at the edges on a phone. Wrap every section's content in one.

---

## Step 4 — Header and nav with flexbox (45 min)

The wireframe wants: logo left, nav right, socials far right, vertically centred.

```css
.header-inner {
  display: flex;
  align-items: center;   /* vertical centring — the whole reason flexbox exists */
  gap: 1.5rem;
}
.nav { margin-left: auto; }   /* pushes nav + everything after it to the right */
```

`margin-left: auto` on a flex child is the trick worth memorising: it eats all the
free space to the left of that element, shoving it right. No floats, no positioning.

Make it sticky so nav is always reachable:

```css
.site-header { position: sticky; top: 0; z-index: 50; }
```

`z-index` matters — without it, cards scrolling past will render *over* your header.

**Anchor links:** `<a href="#about">` jumps to `<section id="about">`. Add
`html { scroll-behavior: smooth; }` to make it glide instead of snap. That's the
whole mechanism — no JavaScript needed for the navigation itself.

---

## Step 5 — The hero with CSS Grid (45 min)

Flexbox is for one dimension (a row of things). Grid is for two (rows *and*
columns). A hero is two columns, so: grid.

```css
.hero-inner {
  display: grid;
  grid-template-columns: 1.05fr .95fr;   /* text slightly wider than image */
  gap: 2.5rem;
  align-items: center;
}
```

`fr` = fraction of the leftover space. `1fr 1fr` is a even split; `2fr 1fr` is
two-thirds/one-third. Much easier to reason about than percentages, because `gap`
is subtracted for you.

**The headline is the most important text on the site.** Yours is already decided —
it's on your Trello card:

> Interactive training simulations, built in Unity.

with the subhead underneath. Don't write "Welcome to my portfolio" or "Hi, I'm X".
Say what you build.

Two things to steal from the template:

```css
h1 { font-size: clamp(2.4rem, 5vw, 3.6rem); }
```
`clamp(min, preferred, max)` scales the text with the viewport but never below
2.4rem or above 3.6rem. Fluid type in one line, no media queries.

```css
.lead { max-width: 46ch; }
```
`ch` ≈ the width of one character. 45–75 characters per line is the readable range.
Full-width paragraphs on a wide monitor are genuinely hard to read.

---

## Step 6 — Cards that lay themselves out (45 min)

The projects and skills grids use one rule that handles every screen size:

```css
.projects-grid {
  display: grid;
  gap: 1.5rem;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
}
```

Read it as: *fit as many columns as you can, each at least 280px, sharing the space
evenly.* Three across on a laptop, two on a tablet, one on a phone — **with no
media query at all.** This is the single most useful line of modern CSS. Learn it.

For the project cards themselves:

```css
.project-card { overflow: hidden; }   /* keeps the thumbnail's corners rounded */
.project-thumb { aspect-ratio: 16 / 9; }  /* every card the same height, no jitter */
```

`aspect-ratio` reserves the space before the image loads, so the page doesn't jump
around as things come in.

### What goes in a project card

Order matters, because a hiring manager gives you about 30 seconds:

1. **Screenshot** — 1600×900, the most visually interesting moment
2. **Title** — what it is, not a cute codename
3. **Tech tags** — Unity, C#, WebGL. These are what recruiters filter on.
4. **Two sentences** — what problem it solves, what you built
5. **Links** — *live demo first*, then writeup, then code

Since these are your own builds, write them as **project breakdowns, not fake case
studies**: problem → approach → what you'd change. Don't invent client outcomes.
Anyone experienced spots it instantly and it costs you more than it gains.

---

## Step 7 — Contact (20 min)

Be aware of this: **a plain `<form>` on a static site does nothing.** There's no
server to receive the POST. The submit button will appear to work and the message
goes nowhere.

Two honest options:

- **Just a mailto link.** `<a href="mailto:you@example.com">`. Zero moving parts,
  never breaks. Perfectly professional.
- **A form service.** Formspree or Web3Forms give you an endpoint URL: paste it into
  `action=""` and the form emails you. Free tier is plenty.

The template includes both — delete whichever you don't use. Don't ship a form that
silently drops messages from people trying to hire you.

---

## Step 8 — Responsive (45 min)

Everything so far was the desktop layout. Now, at the **bottom** of the stylesheet:

```css
@media (max-width: 860px) {
  .hero-inner, .about-grid { grid-template-columns: 1fr; }
  .nav-toggle { display: block; }
  .header-inner .socials { display: none; }
}
```

Media queries go last because CSS reads top to bottom — later rules win.

Pick your breakpoint by **where the layout actually breaks**, not by device names.
Drag your browser window narrower until the hero looks cramped; that number is your
breakpoint. Chasing "iPhone width" is a treadmill.

**Test it properly:** Chrome DevTools → the phone icon → check 375px width. The one
thing to verify: **nothing scrolls sideways.** Horizontal scroll on mobile is the
most obvious tell that a page wasn't tested, and it's usually one element with a
fixed width or an unwrapped long string.

The hamburger menu is the only JavaScript on the page — about 12 lines in
`js/main.js`. Read it; it's just adding and removing a class called `is-open`,
with the CSS doing the actual showing and hiding.

---

## Step 9 — Polish (30 min)

- **Favicon** — `<link rel="icon" href="assets/favicon.png">`. Its absence is
  weirdly noticeable in a browser tab.
- **`alt` text on every image.** Describe the content: `alt="Trainee applying a
  lockout device to an isolation switch"`, not `alt="screenshot"`. Required for
  accessibility, read by search engines.
- **Keep `:focus-visible`.** Tab through your page. If you can't see where you are,
  a keyboard user can't use your site. Never do `outline: none` without a
  replacement.
- **Transitions on hover only.** `transition: transform .15s ease` is polish.
  Anything over 300ms feels sluggish.
- **`prefers-reduced-motion`** — one media query that respects users who get motion
  sick. Two lines, already in the template.

---

## Step 10 — Deploy (20 min)

**GitHub Pages** — free, and the URL doubles as proof you use git:

1. Push this repo to GitHub (commands in `README.md`)
2. Repo → Settings → Pages → Source: `main`, folder `/root`
3. Live at `https://<username>.github.io/<repo>` in about a minute

**Netlify** is the alternative — drag the folder onto their dashboard, done, and
you get form handling built in.

Then buy a domain (~£10/yr, Namecheap or Cloudflare). `yourname.dev` on a CV reads
significantly better than a github.io subdomain, and it's the cheapest credibility
you will ever buy.

---

## Final checklist before you send the link to anyone

- [ ] No "Lorem ipsum" or `TODO` left anywhere — search the file for both
- [ ] Every link works, especially the live project demos
- [ ] Your email is correct and clickable
- [ ] No horizontal scroll at 375px
- [ ] Loads in under 2 seconds — compress screenshots at squoosh.app first
- [ ] Read every word aloud once. Typos on a developer portfolio cost more than they should.
- [ ] Tab through the whole page with the keyboard
- [ ] Open it on your actual phone, not just DevTools

---

## Two things to deliberately not do

**Don't add skill percentage bars.** "C# 82%" is meaningless and technical people
read it as a beginner tell. List technologies grouped by theme instead.

**Don't build it in React.** A static portfolio in a framework signals you reach for
tooling before you need it. Plain HTML/CSS that loads instantly is the stronger
signal — and it's one less thing to break in front of a client.
