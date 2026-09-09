# Portfolio Site

Static personal portfolio — plain HTML, CSS and a little vanilla JS. No build step,
no dependencies. Open `index.html` and it runs.

## Structure

```
index.html        # all page content
css/styles.css    # design tokens at the top, responsive rules at the bottom
js/main.js        # mobile menu toggle + footer year
assets/           # screenshots, favicon, CV
GUIDE.md          # step-by-step build guide
```

## Run locally

Open `index.html` in a browser, or for live reload:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Fill in

Search the project for `TODO` — every placeholder is marked.

Priority order: your name and email → hero headline → project cards with real
links → screenshots in `assets/` → social links.

## Push to GitHub

```bash
# one-time, if you haven't set these globally
git config --global user.name  "Your Name"
git config --global user.email "you@example.com"

# create an empty repo on github.com first (no README, no .gitignore), then:
git remote add origin https://github.com/<username>/portfolio.git
git branch -M main
git push -u origin main
```

## Deploy with GitHub Pages

Repo → **Settings** → **Pages** → Source: `main`, folder `/ (root)` → Save.

Live at `https://<username>.github.io/portfolio` within a minute or two.

## Everyday git

```bash
git add -A
git commit -m "Add LOTO project card"
git push
```
