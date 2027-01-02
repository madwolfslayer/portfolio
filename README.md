# Dhruv Sharma: fraud strategy portfolio

My portfolio site. I'm a fraud strategy leader (banking, fintech and retail,
including JPMorgan Chase and Navan) learning Python, Pandas, NumPy and Matplotlib
in public. The site holds my fraud case studies, my Pandas, NumPy and Matplotlib guides, my
SQL-to-Pandas practice and my learning log.

Live site: https://madwolfslayer.github.io/portfolio/

It's plain HTML and CSS, with one small JavaScript file (`site.js`) that lets
Escape close the glossary definition pop-ups. Every page works without it.
No frameworks, no build step. GitHub Pages
serves it from the `main` branch under the `/portfolio/` path, so every internal
link is relative.

## Files

| File | What it is |
|---|---|
| `index.html` | Home: intro and resume at a glance, results at JPMorgan Chase, featured case studies, leadership, experience, skills, about, what I'm building now, contact |
| `fraudlab.html`, `fraudlab.js`, `fraudlab-data.js` | Fraud Lab: an interactive review simulator for the night-time rule, on simulated data (no external calls) |
| `projects.html` | Featured decisions, all case studies, the 23% / 84% readout, and links to the learning pages |
| `project1.html` | Case study: Night-time fraud rule, finding the right amount threshold |
| `project2.html` | Case study: adding merchant category to the night-time rule |
| `project3.html` | Case study: velocity (time since the card's last purchase) as a priority signal |
| `project4.html` | Case study: joining card details to transactions (gender, new cards, age) |
| `project5.html` | Case study: card testing, comparing each card's first fraud with the ones after it |
| `project6.html` | Case study: tuning a velocity rule, one time window vs each card's own pace |
| `project7.html` | Case study: a 24-hour spend window per card, and a leaderboard of every rule |
| `project8.html` | Case study: every rule scored by merchant category, and an exclusion list tested on a second file |
| `project9.html` | Case study: bootstrap ranges around every rule's precision, and which gaps between rules are real |
| `project10.html` | Case study: the rule scorecard as three charts, with card-level ranges and what the chosen rule misses |
| `project11.html` | Case study: the seven rules ranked by money after review and false-alarm costs, with the break-even false-alarm cost |
| `project12.html` | Case study: a daily fraud spike alarm, why a Poisson line on the fraud count cries wolf, and alarming on newly compromised cards instead |
| `guides.html` | Guides hub: one card per guide (Pandas, NumPy, Matplotlib, Math, Statistics), linked from the nav |
| `pandas.html` | Pandas guide: one topic per article, mapped from SQL |
| `numpy.html` | NumPy guide: arrays, broadcasting, random sampling, sorting and dot products |
| `matplotlib.html` | Matplotlib guide: figures and axes, bar charts, histograms, time series, styling for the web |
| `math.html` | Math guide: probability and Bayes, expected value, spread and error bars, logs and odds, gradient descent |
| `stats.html` | Statistics guide: quantile cutoffs, IQR and skew, Seaborn, correlation, binomial and Poisson, confidence intervals, hypothesis tests |
| `practice.html` | SQL to Pandas practice questions, plus SQL questions solved live on YouTube |
| `lessons.html` | Learning log: Python basics through fraud examples |
| `glossary.html` | Fraud glossary: terms in alphabetical order, with plain-English definitions |
| `style.css` | The whole design system: color, type, spacing, radius and shadow tokens, then components |
| `site.js` | Escape closes glossary definition pop-ups (optional extra) |
| `Dhruv_Sharma_Resume.pdf` | Resume for the Connect download button (city and LinkedIn only; no street address, phone or email) |
| `hero-beach.jpg` | Home page hero background photo (cropped, no location data) |
| `precision_recall_tradeoff.png` | Project 1 chart, produced by `Project 1.py` (kept outside this repo) |
| `daily_frauds.png` | Pandas guide chart: frauds per day with a 7-day average, made with Matplotlib from Session 4's daily table |
| `project10_*.png` | Project 10 charts (trade-off, gaps, misses), made with Matplotlib by `Project 10.py` (kept outside this repo) |
| `project11_*.png` | Project 11 charts (value vs false-alarm cost, extra vs average alerts), made by `Project 11.py` (kept outside this repo) |
| `project12_*.png` | Project 12 charts (daily alarm timeline, Poisson fit, breaches caught), made by `Project 12.py` (kept outside this repo) |
| `mpl_*.png` | Matplotlib guide charts, from my Matplotlib sessions |
| `stats_*.png` | Statistics guide charts (amount shapes, category rates with Wilson intervals), made from my Stats sessions |
| `og-image.png` | 1200x630 preview image used when a page is shared on LinkedIn and other sites |
| `apple-touch-icon.png` | Icon used when the site is saved to a phone's home screen |

The data in the case studies and the guides comes from a public, simulated
Kaggle dataset ([kartik2112/fraud-detection](https://www.kaggle.com/datasets/kartik2112/fraud-detection)).

## Preview locally

The simplest way: open the `website` folder and double-click `index.html`. It opens
in your browser, and every link works.

To preview it through a web server, the way GitHub Pages serves it, open a terminal
in the `website` folder and run:

```
py -m http.server 8000
```

Then go to http://localhost:8000/ in your browser. Press Ctrl + C in the terminal
to stop the server.

To check dark mode, switch Windows to dark (Settings > Personalization > Colors)
and refresh. To check phone layout, press F12 in the browser, then Ctrl + Shift + M.

## How to add a glossary term

### 1. Add the entry to `glossary.html`

Find the section for the term's first letter (each starts with a comment like
`<!-- ================= V ================= -->`) and paste this inside its
`<div class="term-list">`, in alphabetical order:

```html
<article class="term-entry brick-red" id="your-term">
    <span class="card-label">Fraud type</span>
    <h3>Your term <span class="term-expand">&ndash; What it stands for</span></h3>
    <p class="term-def">One or two plain sentences saying what it means.</p>
    <p class="term-why"><strong>Why it matters in fraud:</strong> one sentence.</p>
    <p class="term-used"><strong>Used in:</strong> <a href="project1.html#step-2">Project 1, Step 2</a></p>
</article>
```

- `id`: lowercase, words joined with hyphens (`account-takeover`). This becomes the
  link: `glossary.html#account-takeover`.
- Brick color and label: `brick-red` + "Fraud type", `brick-yellow` + "Payments",
  or `brick-blue` + "Measurement", "Rules", "Models" or "Data".
- Leave out the `term-expand` span if there's no short form to expand.
- Leave out the "Used in" line if no page uses the term yet.

**If the letter is new** (no section for it yet), copy a whole
`<section class="letter-group">` block, including its comment line, change the
letter in the comment and the `<h2>`, and put it in alphabetical order with the
other letters. There's nothing else to update.

### 2. Link it from an article (optional)

Link only the **first** time the term appears on a page, and keep it to about
5 linked terms per page. Wrap the word like this:

```html
<span class="term-wrap"><a class="term" href="glossary.html#your-term" aria-describedby="tip-your-term">your term</a><span class="term-tip" role="tooltip" id="tip-your-term">The short definition, one sentence.</span></span>
```

- Use the same id three times: in `href` after the `#`, and in `aria-describedby`
  and `id` after `tip-`.
- The pop-up text is usually the first sentence of the glossary definition.
- Don't put a term link inside a table or inside a card that is itself a link: the
  pop-up gets cut off, and links can't sit inside links.
- If that page doesn't load `site.js` yet, add `<script src="site.js" defer></script>`
  just before `</head>`, so Escape closes the pop-up.

## Publishing

Commit the changes inside this folder and push to `main`. GitHub Pages rebuilds the
site in about a minute.
