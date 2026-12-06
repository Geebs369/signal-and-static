#!/usr/bin/env python3
"""Wrap src/*.html bodies in the shared header/footer. Run: python3 tools/build.py"""
import pathlib,re
root=pathlib.Path(__file__).resolve().parent.parent
SITE="https://geebs369.github.io/signal-and-static/"
NAV=[("index.html","Bridge"),("signal-room.html","Signal Room"),("chrono-atlas.html","Chrono-Atlas"),("simulation.html","Simulation?"),("navigator.html","Navigator")]
MARK='''<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="18" fill="none" stroke="currentColor" stroke-width="1.4"/><circle cx="20" cy="20" r="11" fill="none" stroke="currentColor" stroke-width=".8" opacity=".6"/><path d="M4 20h5l3-7 4 14 4-18 4 16 3-9 2 4h7" fill="none" stroke="#ffb547" stroke-width="1.6" stroke-linejoin="round"/></svg>'''
for f in sorted((root/"src").glob("*.html")):
    s=f.read_text()
    m=re.match(r"<!--\s*title:(.*?)\|desc:(.*?)\|js:(.*?)\s*-->\n",s,re.S)
    title,desc,js=[x.strip() for x in m.groups()]; body=s[m.end():]
    nav="".join(f'<li><a href="{h}"{" aria-current=\"page\"" if h==f.name else ""}>{t}</a></li>' for h,t in NAV)
    scripts="".join(f'<script defer src="{j}"></script>' for j in js.split(",") if j)
    full=f'''<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="theme-color" content="#05080d">
<title>{title}</title>
<meta name="description" content="{desc}">
<link rel="canonical" href="{SITE}{'' if f.name=='index.html' else f.name}">
<meta property="og:type" content="website"><meta property="og:site_name" content="Signal &amp; Static">
<meta property="og:title" content="{title}"><meta property="og:description" content="{desc}">
<link rel="icon" href="favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="styles.css">
<script defer src="common.js"></script>{scripts}
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header class="bar"><div class="bar-in">
<a class="brand" href="index.html">{MARK}<span>Signal <b>&amp;</b> Static</span></a>
<button class="navbtn" type="button" aria-expanded="false" aria-controls="topnav">Menu</button>
<nav class="top" id="topnav" aria-label="Modules"><ul>{nav}</ul></nav>
</div></header>
<main id="main">
{body}
</main>
<footer class="foot"><div class="foot-in">
<span>Built by 3Th3R3al1 and Geebs</span>
<span>Sister station: <a href="https://geebs369.github.io/realaether/">RealAether</a> · <a href="https://geebs369.github.io/stone-and-sky/">Stone &amp; Sky</a> · v1</span>
</div></footer>
</body>
</html>
'''
    (root/f.name).write_text(full); print("built",f.name)
