# Dhruv Sharma: fraud strategy portfolio

My portfolio site. I'm a fraud strategy leader (9+ years in fraud across banking,
fintech and retail, including JPMorgan Chase and Navan) learning Python and Pandas
in public. The site holds my fraud case studies, my Pandas guide, my SQL-to-Pandas
practice and my learning log.

Live site: https://madwolfslayer.github.io/portfolio/

It's plain HTML and CSS: no frameworks, no build step, no JavaScript. GitHub Pages
serves it from the `main` branch under the `/portfolio/` path, so every internal
link is relative.

## Files

| File | What it is |
|---|---|
| `index.html` | Home: value line, key figures, case studies, learning in public, about, contact |
| `project1.html` | Case study: Night-time fraud rule, finding the right amount threshold |
| `pandas.html` | Pandas guide: one topic per article, mapped from SQL |
| `practice.html` | SQL to Pandas practice questions, plus SQL questions solved live on YouTube |
| `lessons.html` | Learning log: Python basics through fraud examples |
| `style.css` | The whole design system: color, type, spacing, radius and shadow tokens, then components |
| `precision_recall_tradeoff.png` | Project 1 chart, produced by `Project 1.py` (kept outside this repo) |
| `og-image.png` | 1200x630 preview image used when a page is shared on LinkedIn and other sites |
| `apple-touch-icon.png` | Icon used when the site is saved to a phone's home screen |

The data in the case studies and the Pandas guide comes from a public, simulated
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

## Publishing

Commit the changes inside this folder and push to `main`. GitHub Pages rebuilds the
site in about a minute.
