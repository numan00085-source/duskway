#!/usr/bin/env python3
"""Duskway static site generator. Run: python3 build.py  (no dependencies)
Add a game: put its files in embed/<slug>/, add an entry to games.json, run this script."""
import json, os, html, datetime
SITE = dict(
    name="Duskway",
    url=os.environ.get("SITE_URL", "https://duskway.vercel.app").rstrip("/"),   # <- change when you get a domain
    tagline="Free 3D browser games",
    year=datetime.date.today().year,
    owner="Duskway",
)
GAMES = json.load(open("games.json"))
E = html.escape

def head(title, desc, path, og="assets/og-image.png", extra="", ld=""):
    url = SITE["url"] + path
    return f'''<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{E(title)}</title><meta name="description" content="{E(desc)}"><link rel="canonical" href="{url}">
<meta name="theme-color" content="#fff7f1"><link rel="icon" href="/assets/icon.svg" type="image/svg+xml"><link rel="apple-touch-icon" href="/assets/icon-180.png">
<meta property="og:type" content="website"><meta property="og:site_name" content="{SITE['name']}"><meta property="og:title" content="{E(title)}"><meta property="og:description" content="{E(desc)}"><meta property="og:url" content="{url}"><meta property="og:image" content="{SITE['url']}/{og}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="{E(title)}"><meta name="twitter:description" content="{E(desc)}"><meta name="twitter:image" content="{SITE['url']}/{og}">
<link rel="stylesheet" href="/assets/site.css">{extra}{ld}</head><body>'''

def nav(cur=""):
    items = [("/", "Home", "home"), ("/games/", "Games", "games"), ("/about/", "About", "about")]
    links = "".join(f'<a href="{h}"{" aria-current=page" if k==cur else ""}>{t}</a>' for h, t, k in items)
    return f'''<header class="top"><div class="wrap"><a class="brand" href="/"><img src="/assets/icon.svg" alt="" width="34" height="34">{SITE['name']}</a><div class="right"><nav class="main" aria-label="Main">{links}</nav><span class="region" title="Region">🇺🇸 United States</span></div></div></header><main>'''

def foot():
    return f'''</main><footer class="foot"><div class="wrap"><div class="cols"><div><b style="color:#fff">{SITE['name']}</b><br>{SITE['tagline']}. Play instantly, nothing to install.</div>
<div><a href="/games/">Games</a><a href="/about/">About</a><br><a href="/privacy/">Privacy</a><a href="/terms/">Terms</a><a href="/dmca/">DMCA</a><a href="#" data-privacy-choices>Your privacy choices</a></div></div>
<p style="margin-top:18px;font-size:13px">© {SITE['year']} {SITE['owner']}. Vehicles, locations and brands shown in games are fictional or used under open licenses. Duskway is not affiliated with any car maker.</p></div></footer>
<div id="consent" role="dialog" aria-label="Privacy notice"><p>We use cookies and similar technology to run the site and show ads. You can opt out of ad personalization and ad tracking at any time. See our <a href="/privacy/">Privacy Policy</a>.</p><button data-out>Do not sell or share my info</button><button class="pri" data-ok>OK</button></div>
<script src="/assets/ads-config.js"></script><script src="/assets/site.js"></script></body></html>'''

def ad(kind):
    sizes = {"leaderboard": "min-height:90px", "rectangle": "min-height:250px"}
    return f'<aside class="ad" data-ad="{kind}" aria-label="Advertisement"><small>Advertisement</small></aside>'

def gcard(g):
    return f'''<a class="gcard" href="/play/{g['slug']}/"><img src="/{g['thumb']}" alt="{E(g['title'])} screenshot" width="640" height="360" loading="lazy"><div class="in"><b>{E(g['title'])}</b><span>{E(g['short'])} · {E(g['genre'])}</span></div></a>'''

def mapcards(g):
    return '<div class="maps">' + "".join(f'<div class="mapcard"><img src="/{m["img"]}" alt="{E(m["name"])} map" loading="lazy" width="640" height="360"><div class="tx"><small>{E(m["tag"])}</small><b>{E(m["name"])}</b><p>{E(m["text"])}</p></div></div>' for m in g["maps"]) + "</div>"

def write(path, content):
    if path.endswith(".html"):
        open(path.strip("/"), "w").write(content); return
    d = os.path.join(".", path.strip("/"))
    os.makedirs(d, exist_ok=True)
    open(os.path.join(d, "index.html"), "w").write(content)

# ---------------- home ----------------
g0 = GAMES[0]
ld_site = f'<script type="application/ld+json">{json.dumps({"@context":"https://schema.org","@type":"WebSite","name":SITE["name"],"url":SITE["url"]})}</script>'
home = head(f"{SITE['name']} — Free 3D Browser Racing & Driving Games", "Play free 3D browser games on Duskway. Drive photoreal cars through a big-city avenue at golden hour. No download, runs on school Chromebooks.", "/", ld=ld_site) + nav("home") + f'''
<section class="hero"><div class="wrap grid"><div><span class="eyebrow">New · Free to play</span><h1>Free 3D games you can <em>play right now</em>.</h1>
<p class="lead">{E(g0['tagline'])} Runs right in your browser, on laptops, Chromebooks, phones and tablets.</p>
<div class="cta"><a class="btn" href="/play/{g0['slug']}/">▶ Play {E(g0['title'].split(':')[0])}</a><a class="btn ghost" href="/games/">All games</a></div>
<div class="chips">{"".join(f'<span class="chip">{E(b)}</span>' for b in g0['badges'])}</div></div>
<a class="heroimg" href="/play/{g0['slug']}/"><img src="/{g0['hero']}" alt="{E(g0['title'])} gameplay: a red concept car driving down a city avenue at sunset" width="1600" height="900" fetchpriority="high"></a></div></section>
<div class="wrap">{ad("leaderboard")}</div>
<section class="block"><div class="wrap"><h2>Pick your road</h2><p>Zenith Avenue has two maps. Choose one in the game menu.</p>{mapcards(g0)}</div></section>
<section class="block"><div class="wrap"><h2>Play now</h2><div class="cards">{"".join(gcard(g) for g in GAMES)}<div class="gcard soon"><div><b style="font-size:18px">More games coming soon</b><br><span>New browser games land here regularly.</span></div></div></div></div></section>
<section class="block"><div class="wrap prose"><h2>Why Duskway</h2><ul><li><b>Instant play.</b> Open a game and drive. No installs, no sign-ups.</li><li><b>Built for school laptops.</b> Low, Medium and High graphics, plus Auto mode that keeps the frame rate smooth.</li><li><b>Two real-feeling places.</b> Drive New York City or Michigan, your pick.</li><li><b>Real feel, fair play.</b> Earn in-game dollars, buy new vehicles and upgrade them. The money is play money only.</li><li><b>Safe and simple.</b> No accounts, no chat, no personal data collected by the games.</li></ul></div></section>''' + foot()
write("/", home)

# ---------------- games index ----------------
write("/games/", head(f"All Games — {SITE['name']}", "Browse every free 3D browser game on Duskway.", "/games/") + nav("games") + f'''<div class="wrap"><div class="crumbs"><a href="/">Home</a> › Games</div><h1 style="font-size:40px">All games</h1><p class="lead">Every Duskway game is free and plays in your browser.</p>{ad("leaderboard")}<div class="cards" style="margin-top:18px">{"".join(gcard(g) for g in GAMES)}</div></div>''' + foot())

# ---------------- game pages ----------------
for g in GAMES:
    faq_ld = {"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":q,"acceptedAnswer":{"@type":"Answer","text":a}} for q,a in g["faq"]]}
    game_ld = {"@context":"https://schema.org","@type":"VideoGame","name":g["title"],"description":g["tagline"],"genre":g["genre"],"image":SITE["url"]+"/"+g["hero"],"url":f'{SITE["url"]}/play/{g["slug"]}/',"applicationCategory":"Game","operatingSystem":"Any (web browser)","playMode":"SinglePlayer","offers":{"@type":"Offer","price":"0","priceCurrency":"USD"},"publisher":{"@type":"Organization","name":SITE["name"]}}
    ld = f'<script type="application/ld+json">{json.dumps(game_ld)}</script><script type="application/ld+json">{json.dumps(faq_ld)}</script>'
    ctrl = "".join(f"<tr><td>{E(a)}</td><td><kbd>{E(b)}</kbd></td></tr>" for a,b in g["controls"])
    veh = "".join(f"<tr><td><b>{E(a)}</b></td><td>{E(b)}</td><td>{E(c)}</td></tr>" for a,b,c in g["vehicles"])
    faq = "".join(f"<details><summary>{E(q)}</summary><p>{E(a)}</p></details>" for q,a in g["faq"])
    others = [x for x in GAMES if x["slug"] != g["slug"]]
    rel = f'<section class="block"><h2>More games</h2><div class="cards">{"".join(gcard(x) for x in others)}<div class="gcard soon"><div><b>More coming soon</b></div></div></div></section>' if others else '<section class="block"><h2>More games</h2><p>New Duskway games are on the way. Check back soon.</p></section>'
    page = head(f"{g['title']} – Play Free 3D Driving Game Online | {SITE['name']}", f"Play {g['title']} free in your browser. {g['tagline']} No download, runs on school laptops and Chromebooks.", f"/play/{g['slug']}/", og=g["hero"], ld=ld) + nav("games") + f'''
<div class="wrap"><div class="crumbs"><a href="/">Home</a> › <a href="/games/">Games</a> › {E(g['title'])}</div>
<h1 style="font-size:clamp(30px,4vw,44px)">{E(g['title'])}</h1><p class="lead" style="margin-bottom:16px">{E(g['tagline'])}</p>
{ad("leaderboard")}
<div class="layout"><div>
<div class="player" data-src="/{g['embed']}" data-title="{E(g['title'])}"><div class="poster" style="background-image:url(/{g['hero']})"><div class="pb"><button class="btn" data-play style="font-size:20px;padding:16px 34px">▶ Play now</button><small>Free · no download · keyboard, touch or gamepad</small></div></div></div>
<div class="steps"><div class="step"><b><i>1</i> Press Play</b>Then pick a map and a mode.</div><div class="step"><b><i>2</i> Choose a ride</b>Open the Vehicle tab, pick a car and a colour.</div><div class="step"><b><i>3</i> Start engine</b>Use Fullscreen for the biggest view.</div></div>
<div class="pbar"><div class="chips" style="margin:0">{"".join(f'<span class="chip">{E(b)}</span>' for b in g['badges'])}</div><button class="btn ghost" data-full>⛶ Fullscreen</button></div>
<div class="prose">
<h2>About {E(g['title'].split(':')[0])}</h2>
<p>{E(g['tagline'])} Each map is about four miles long, with traffic, oncoming lanes and USA flags along the way. Drive through New York at golden hour, or through Michigan's pine forests, along the Lake Michigan shore and across the Straits Bridge.</p>
<p>Pick <b>Time Trial</b> to chase your best time (crashes add seconds) or <b>Free Drive</b> to cruise.</p>
<h2>Maps</h2>{mapcards(g)}<h2>Controls</h2><table><tbody>{ctrl}</tbody></table>
<p style="margin-top:10px">On phones and tablets, on-screen buttons appear automatically. Most gamepads work too.</p>
{ad("rectangle")}
<h2>Vehicles and upgrades</h2><p>Earn dollars every run and spend them in the garage. Every vehicle can be upgraded with Engine and Tires, three levels each.</p>
<table><thead><tr><th>Vehicle</th><th>Type</th><th>Price</th></tr></thead><tbody>{veh}</tbody></table>
<h2>Tips for faster times</h2><ul><li>Look ahead. Lift off the gas before a bend instead of braking in the middle of it.</li><li>Use the handbrake (Space) for tight corners, then straighten up early.</li><li>Close passes earn bonus dollars but one crash costs more than it pays.</li><li>On a slow computer choose <b>Low</b> graphics. It makes a big difference.</li></ul>
<h2>Frequently asked questions</h2>{faq}
<h2>Credits</h2><p>{E(g['credits'])}</p>
</div></div>
<aside class="side"><div class="box"><h3>Quick facts</h3><p style="margin:0">Genre: {E(g['genre'])}<br>Modes: {E(", ".join(g['modes']))}<br>Price: Free<br>Platform: Any modern browser<br>Maps: New York, Michigan</p></div>{ad("rectangle")}<div class="box"><h3>Safe play</h3><p style="margin:0;font-size:14px">The game keeps your wallet and best times only in your own browser. No account is needed.</p></div></aside></div>
{rel}</div>''' + foot()
    write(f"/play/{g['slug']}/", page)

# ---------------- legal / info pages ----------------
def simple(path, title, desc, body, cur=""):
    write(path, head(f"{title} — {SITE['name']}", desc, path) + nav(cur) + f'<div class="wrap"><div class="crumbs"><a href="/">Home</a> › {E(title)}</div><div class="prose"><h1 style="font-size:40px;margin-bottom:16px">{E(title)}</h1>{body}</div></div>' + foot())
simple("/about/", "About Duskway", "About Duskway, a home for free 3D browser games.", f'''<p>Duskway is a small studio and game portal making free 3D games that run right in your browser. We care about three things: games that look great, games that run on school laptops and Chromebooks, and games that respect players.</p>
<h2>What you will find here</h2><p>Driving games are first, with more genres on the way. Every game works without an install or an account.</p>
<h2>How we keep it free</h2><p>Duskway is supported by advertising shown on site pages. Ads never appear inside the games while you play.</p>
<h2>Credits</h2><p>Concept GT model: “Car Concept” by Eric Chadwick, Darmstadt Graphics Group, CC BY 4.0. Built with Three.js.</p>''', "about")
simple("/privacy/", "Privacy Policy", "How Duskway handles data, cookies and advertising.", f'''<p><i>Last updated: {datetime.date.today():%B %d, %Y}</i></p>
<h2>The short version</h2><ul><li>No accounts. We do not ask for your name, email or age to play.</li><li>Game progress (wallet, best times, settings) is stored only in your own browser using local storage.</li><li>Our site may show ads. Ads can use cookies and similar technology.</li></ul>
<h2>Information we collect</h2><p>We may receive standard technical data when you visit, such as IP address, browser type, device type and pages viewed. We use it to run, secure and improve the site.</p>
<h2>Advertising</h2><p>Duskway may show ads from third-party ad networks. These partners may use cookies, device identifiers and similar technology to deliver and measure ads and, unless you opt out, to personalize them. Ads are shown on website pages, never inside the games.</p>
<h2>Your choices</h2><p>Use the “Your privacy choices” link in the footer, or the “Do not sell or share my info” button in our privacy notice, to opt out of ad personalization and ad tracking on this site. You can also clear cookies and local storage in your browser. Residents of some US states (for example California) have rights to know, delete and opt out of the sale or sharing of personal information.  We do not collect accounts or emails, so there is nothing to request from us beyond clearing your browser data and using the privacy choices link above.</p>
<h2>Children</h2><p>Duskway is a general-audience site. We do not knowingly collect personal information from children under 13. We do not collect names, emails or accounts, and the games store progress only in the player's own browser.</p>
<h2>Changes</h2><p>We may update this policy. The date above shows the latest version.</p>
''')
simple("/terms/", "Terms of Service", "Terms of use for Duskway.", f'''<p><i>Last updated: {datetime.date.today():%B %d, %Y}</i></p>
<p>By using Duskway you agree to these terms.</p><h2>Use of the site</h2><p>Duskway and its games are provided free, as is, for personal, non-commercial entertainment. Do not copy, resell or re-host our games without permission, and do not try to disrupt or attack the site.</p>
<h2>In-game money</h2><p>Dollars in our games are play money only. They have no cash value, cannot be bought or sold, and cannot be exchanged for anything real.</p>
<h2>Third-party content</h2><p>Some assets are used under open licenses. Credits are listed on each game page.</p>
<h2>No warranty</h2><p>We do our best, but we do not promise the site will always be available or error-free. To the fullest extent allowed by law, Duskway is not liable for damages arising from use of the site.</p>
''')
simple("/dmca/", "Copyright", "Copyright information for Duskway.", f'''<p>We respect creators. Duskway's own cars, maps and code are original. One vehicle, the Concept GT, is a third-party model used under its open license (credit on the game page). Brands and real car models are not used in our games.</p><p>A way to send copyright notices will be published on this page before the site is promoted widely.</p>''')
write("/404.html", head(f"Page not found — {SITE['name']}", "Page not found.", "/404.html") + nav() + '<div class="wrap" style="text-align:center;padding:80px 0"><h1>Wrong turn.</h1><p class="lead" style="margin-inline:auto">That page is off the map.</p><a class="btn" href="/">Back to Duskway</a></div>' + foot())

# ---------------- seo files ----------------
urls = ["/", "/games/", "/about/", "/privacy/", "/terms/", "/dmca/"] + [f"/play/{g['slug']}/" for g in GAMES]
open("sitemap.xml", "w").write('<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' + "".join(f"<url><loc>{SITE['url']}{u}</loc></url>" for u in urls) + "</urlset>")
open("robots.txt", "w").write(f"User-agent: *\nAllow: /\nDisallow: /embed/\n\nSitemap: {SITE['url']}/sitemap.xml\n")
if not os.path.exists("ads.txt"):
    open("ads.txt", "w").write("# Add the ads.txt lines your ad network gives you here, one per line.\n")
print("built", len(urls), "pages")
