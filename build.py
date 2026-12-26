#!/usr/bin/env python3
"""Duskway static site generator. Run: python3 build.py  (no dependencies)
Add a game: put its files in embed/<slug>/ (entry index.html), add an entry to games.json, run this script.
games.json entry: {slug,title,short,tagline,category,thumb,hero,embed,badges[],controls[[a,b]],faq[[q,a]],credits}"""
import re, json, os, html, datetime, shutil, sys
CFG = json.load(open("site-config.json"))
VERIFY = "".join(f'<meta name="{html.escape(m["name"])}" content="{html.escape(m["content"])}" />' for m in CFG.get("verify_meta",[]))   # ownership tags for ad networks
GA4 = str((CFG.get("analytics") or {}).get("ga4","")).strip()
SITE = dict(name=CFG["site"]["name"], url=os.environ.get("SITE_URL", "https://duskwaygames.com").rstrip("/"),
            tagline=CFG["site"]["tagline"], year=datetime.date.today().year, owner=CFG["site"]["name"])
CATS = [("simulator","Simulator","simulator"),("car","Car & Racing","car"),("bike","Bike & Moto","bike"),("flying","Flying","flying"),
        ("sports","Sports","sports"),("action","Action","action"),("puzzle","Puzzle","puzzle"),("strategy","Strategy","strategy"),
        ("adventure","Adventure","adventure"),("casual","Casual","casual")]
GAMES = [g for g in json.load(open("games.json")) if not g.get("hidden")]
E = html.escape
if os.path.isdir("play"): shutil.rmtree("play")
if os.path.isdir("category"): shutil.rmtree("category")

import hashlib, os
def ic(n, size=28, cls="ico"):
    return f'<img class="{cls}" src="/assets/ic/{n}.svg?v={ver(f'assets/ic/{n}.svg')}" alt="" width="{size}" height="{size}" loading="lazy">'
def ver(f):
    try: return hashlib.md5(open(f,"rb").read()).hexdigest()[:8]
    except Exception: return "0"

GA_TAG = f'<script>window.DUSKWAY_GA={json.dumps(GA4)}</script><script src="/assets/stats.js?v={ver("assets/stats.js")}"></script>' if GA4 else ""
# ---------- app icons: every game installs as its own app with its own icon ----------
# assets/icons/<slug>/{192,512,maskable,180}.png + icon.webp  (drawn by game-src/icons/render.py; a new game without a drawn icon gets one made from its picture here)
ICON_FILES=("192.png","512.png","maskable.png","180.png","icon.webp")
ICON_NOTES=[]
def ensure_icon(g):
    d=f"assets/icons/{g['slug']}"
    if all(os.path.exists(f"{d}/{f}") for f in ICON_FILES): return
    os.makedirs(d,exist_ok=True)
    try:
        from PIL import Image, ImageDraw
        src=g.get("icon") or g["hero"]
        im=Image.open(src.lstrip("/")).convert("RGB"); w,h=im.size; k=min(w,h)
        sq=im.crop(((w-k)//2,(h-k)//2,(w-k)//2+k,(h-k)//2+k)).resize((1024,1024),Image.LANCZOS)
        m=Image.new("L",(1024,1024),0); ImageDraw.Draw(m).rounded_rectangle((0,0,1023,1023),230,fill=255)
        ro=sq.convert("RGBA"); ro.putalpha(m)
        ro.resize((192,192),Image.LANCZOS).save(d+"/192.png"); ro.resize((512,512),Image.LANCZOS).save(d+"/512.png"); ro.resize((256,256),Image.LANCZOS).save(d+"/icon.webp",quality=88)
        sq.resize((512,512),Image.LANCZOS).save(d+"/maskable.png"); sq.resize((180,180),Image.LANCZOS).save(d+"/180.png")
        ICON_NOTES.append(f"{g['slug']}: icon made from its picture (draw a proper one in game-src/icons)")
    except Exception as e:
        for f in ICON_FILES:
            if not os.path.exists(f"{d}/{f}"): shutil.copy(f"assets/icons/duskway-site/{f}",f"{d}/{f}")
        ICON_NOTES.append(f"{g['slug']}: using the Duskway icon for now ({e.__class__.__name__})")
for g in GAMES: ensure_icon(g)
def icon(slug,f): return f"/assets/icons/{slug}/{f}?v={ver(f'assets/icons/{slug}/{f}')}"
def app_manifest(slug,name,desc,id_,start,scope,color):
    return {"id":id_,"name":name,"short_name":name,"description":desc,"start_url":start,"scope":scope,"display":"standalone","background_color":color,"theme_color":"#0e1120","lang":"en-US","categories":["games","entertainment"],
      "icons":[{"src":icon(slug,"192.png"),"sizes":"192x192","type":"image/png","purpose":"any"},{"src":icon(slug,"512.png"),"sizes":"512x512","type":"image/png","purpose":"any"},{"src":icon(slug,"maskable.png"),"sizes":"512x512","type":"image/png","purpose":"maskable"}]}
def app_head(slug,title,kind):
    info=json.dumps({"k":kind,"s":slug,"t":title,"i":icon(slug,"icon.webp")}).replace("<","\\u003c")
    return (f'<link rel="apple-touch-icon" href="{icon(slug,"180.png")}"><meta name="apple-mobile-web-app-title" content="{E(title)}"><meta name="mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-status-bar-style" content="black">'
      f'<script>window.DWAPP={info};document.documentElement.classList.add("k-{kind}");addEventListener("beforeinstallprompt",function(e){{e.preventDefault();window.DWDP=e;dispatchEvent(new Event("dwdp"))}});'
      'if(matchMedia("(display-mode: standalone)").matches||matchMedia("(display-mode: fullscreen)").matches||navigator.standalone||/[?&]app=1/.test(location.search))document.documentElement.classList.add("inapp",location.pathname.indexOf("/play/")===0?"gameapp":"siteapp")</script>')

def head(title, desc, path, og="assets/og-image.png", ld="", noindex=False, man="/manifest.webmanifest", app=None):
    url = SITE["url"] + path
    rb = '<meta name="robots" content="noindex,follow">' if noindex else ""
    return f'''<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{E(title)}</title><meta name="description" content="{E(desc)}"><link rel="canonical" href="{url}">{rb}
{VERIFY}<meta name="theme-color" content="#0e1120"><link rel="manifest" href="{man}"><link rel="icon" href="/assets/favicon.svg?v=2" type="image/svg+xml">{app or app_head("duskway-site","Duskway","site")}
<meta property="og:type" content="website"><meta property="og:site_name" content="{SITE['name']}"><meta property="og:title" content="{E(title)}"><meta property="og:description" content="{E(desc)}"><meta property="og:url" content="{url}"><meta property="og:image" content="{SITE['url']}/{og}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="{E(title)}"><meta name="twitter:description" content="{E(desc)}"><meta name="twitter:image" content="{SITE['url']}/{og}">
<link rel="stylesheet" href="/assets/site.css?v={ver('assets/site.css')}">{ld}</head><body>'''

def banner():
    b=CFG.get("banner",{})
    if not b.get("on") or not b.get("text"): return ""
    t=E(b["text"]); l=b.get("link","")
    return f'<div class="notice">{("<a href=%s>%s</a>" % (chr(34)+E(l)+chr(34), t)) if l else t}</div>'

def acats():
    a=[c for c in CATS if any(g.get('category')==c[0] for g in GAMES)]
    return a or CATS

def nav(cur=""):
    items = [("/", "Home", "home"), ("/games/", "All games", "games"), ("/about/", "About", "about")]
    links = "".join(f'<a href="{h}"{" aria-current=page" if k==cur else ""}>{t}</a>' for h, t, k in items)
    side = '<a class="sb-brand" href="/" aria-label="Duskway home"><img src="/assets/icon.svg" alt="" width="48" height="48"></a><a class="sb" href="/games/" title="All games" aria-label="All games">' + ic("controller",28) + '</a>' + "".join(f'<a class="sb" href="/category/{s}/" title="{E(n)}" aria-label="{E(n)}">{ic(i,28)}</a>' for s,n,i in acats()[:8])
    return f'''<aside class="side-nav" aria-label="Categories">{side}</aside><div class="shell"><header class="top"><div class="wrap"><a class="brand" href="/"><img src="/assets/icon.svg" alt="" width="38" height="38">{SITE['name']}</a><div class="right"><nav class="main" aria-label="Main">{links}</nav><a class="getapp" href="/?install=1" data-getapp title="Install Duskway as an app">{gi('dl')}<span>Get the app</span></a><span class="region" title="Region"><img class="ico" src="/assets/ic/flag.svg" alt="" width="20" height="20"> United States</span></div></div></header>{banner()}<main>'''

def foot():
    cats = "".join(f'<a href="/category/{s}/">{n}</a>' for s,n,_ in acats()[:6])
    return f'''</main><footer class="foot"><div class="wrap"><div class="cols"><div><b style="color:var(--txt)">{SITE['name']}</b><br>{SITE['tagline']}. Play instantly, nothing to install.</div>
<div><b style="color:var(--txt)">Browse</b><br>{cats}</div>
<div><b style="color:var(--txt)">Site</b><br><a href="/about/">About</a><a href="/privacy/">Privacy</a><a href="/terms/">Terms</a><a href="/dmca/">Copyright</a><a href="#" data-privacy-choices>Your privacy choices</a></div></div>
<p style="margin-top:18px;font-size:13px">© {SITE['year']} {SITE['owner']}. Names and brands mentioned on this site belong to their owners.</p></div></footer></div>
<div id="consent" role="dialog" aria-label="Privacy notice"><p>We use cookies and similar technology to run the site and show ads. You can opt out of ad personalization and ad tracking at any time. See our <a href="/privacy/">Privacy Policy</a>.</p><button data-out>Do not sell or share my info</button><button class="pri" data-ok>OK</button></div>
<script src="/assets/ads-config.js?v={ver('assets/ads-config.js')}"></script><script src="/assets/site.js?v={ver('assets/site.js')}"></script><script src="/assets/install.js?v={ver('assets/install.js')}"></script>{GA_TAG}</body></html>'''


ICO={"up":'<path d="M7 11v9H4v-9zM7 11l4-8c1.5 0 2.5 1 2.5 2.5V9H19a2 2 0 0 1 2 2.3l-1.3 7A2 2 0 0 1 17.7 20H7"/>',
"down":'<path d="M7 13V4H4v9zM7 13l4 8c1.5 0 2.5-1 2.5-2.5V15H19a2 2 0 0 0 2-2.3l-1.3-7A2 2 0 0 0 17.7 4H7"/>',
"dl":'<path d="M12 4v11M7 11l5 5 5-5M5 20h14"/>',
"share":'<path d="M13 4l7 6-7 6v-4c-5 0-8 1.5-10 6 .5-6 3.5-10 10-10z"/>',
"full":'<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>'}
def gi(n): return f'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">{ICO[n]}</svg>'
def rbadge(sl,r):
    i="rb"+re.sub(r"[^a-z0-9]","",sl)
    t=E(r.upper())
    return (f'<svg viewBox="0 0 64 76" width="46" height="55" role="img" aria-label="{E(r)}"><defs>'
      f'<linearGradient id="{i}g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="{"#ffc06a" if r=="Teen" else "#3ee0b0"}"/><stop offset="1" stop-color="{"#d9622b" if r=="Teen" else "#0f8f7a"}"/></linearGradient>'
      f'<clipPath id="{i}c"><rect x="3" y="2" width="58" height="72" rx="15"/></clipPath></defs>'
      f'<rect x="3" y="2" width="58" height="72" rx="15" fill="url(#{i}g)"/>'
      f'<rect x="3" y="2" width="58" height="72" rx="15" fill="none" stroke="#fff" stroke-opacity=".9" stroke-width="2.4"/>'
      f'<rect x="8" y="7" width="48" height="62" rx="11" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="1.2"/>'
      +('<g fill="#fff"><rect x="28" y="14" width="8" height="33" rx="2"/><rect x="17" y="14" width="30" height="7.5" rx="2"/></g>' if r=="Teen" else '<g fill="#fff"><rect x="19" y="14" width="8" height="33" rx="2"/><rect x="19" y="14" width="26" height="7.5" rx="2"/><rect x="19" y="27.2" width="21" height="7.5" rx="2"/><rect x="19" y="39.5" width="26" height="7.5" rx="2"/></g>')+
      f''
      f'<g clip-path="url(#{i}c)"><rect x="0" y="52" width="64" height="22" fill="#0b1626"/></g>'
      f'<text x="32" y="65" text-anchor="middle" font-family="Inter,Arial,sans-serif" font-weight="800" font-size="8.4" letter-spacing=".8" fill="#fff">{t}</text></svg>')
def gbar(g,title=False):
    r=g.get("rating","Everyone")
    return f'''<div class="gbar" data-slug="{g['slug']}" data-title="{E(g['title'])}"><div class="gb-l"><span class="rate" title="{"Best for ages 13 and up" if r=="Teen" else "Suitable for all ages"}">{rbadge(g['slug'],r)}</span><span class="gb-sep"></span>{("<div class=\"gt\"><h1>"+E(g["title"])+vip(g)+"</h1><span class=\"by\">"+E(g.get("by","Duskway"))+"</span></div>") if title else "<span class=\"by\">"+E(g.get("by","Duskway"))+"</span>"}</div>
<div class="gb-r"><div class="gpill"><button type="button" class="gb-like" aria-label="Like" aria-pressed="false">{gi('up')}<span class="n" data-n></span></button><i class="gdiv"></i><button type="button" class="gb-dis" aria-label="Dislike" aria-pressed="false">{gi('down')}</button></div>
<div class="gpill"><button type="button" class="gb-dl" aria-label="Install {E(g['title'])} as an app" title="Install this game">{gi('dl')}</button><button type="button" class="gb-sh" aria-label="Share" title="Share">{gi('share')}</button><button type="button" class="gb-fs" data-full aria-label="Full screen" title="Full screen">{gi('full')}</button></div></div></div>'''

def nat():
    n=CFG["ads"].get("native",{})
    if not n.get("enabled") or not n.get("id"): return ""
    return f'<div class="nat" data-native><small>Advertisement</small><div id="{n["id"]}"></div></div>'
def cards_with_nat(gs,at=8):
    out=[gcard(g) for g in gs]
    if len(out)>at: out.insert(at,nat())
    elif out: out.append(nat())
    return "".join(out)
def ad(kind):
    return f'<aside class="ad" data-ad="{kind}" aria-label="Advertisement"><small>Advertisement</small></aside>'

# ---------- VIP emblem: only for MIVOXERA, shown next to its name everywhere on the site ----------
VIP=("mivoxera",); _vn=[0]
def vip(g):
    if g["slug"] not in VIP: return ""
    _vn[0]+=1; i="vip%d"%_vn[0]; star="M0-6Q.9-.9 6 0Q.9.9 0 6Q-.9.9-6 0Q-.9-.9 0-6Z"
    return (f'<i class="vip" role="img" aria-label="Duskway VIP game" title="Duskway VIP game"><svg viewBox="0 0 64 64" aria-hidden="true"><defs><linearGradient id="{i}a" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#7b4be6"/><stop offset="1" stop-color="#2a0f63"/></linearGradient>'
      f'<linearGradient id="{i}b" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff0b8"/><stop offset=".45" stop-color="#ffc24d"/><stop offset="1" stop-color="#e8872c"/></linearGradient><linearGradient id="{i}s" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".95"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>'
      f'<clipPath id="{i}c"><path d="M32 3 57.5 17.5V46.5L32 61 6.500 46.5V17.5Z"/></clipPath></defs>'
      f'<path d="M32 3 57.5 17.5V46.5L32 61 6.500 46.5V17.5Z" fill="url(#{i}a)" stroke="url(#{i}b)" stroke-width="5.500" stroke-linejoin="round"/><path d="M32 16 47 46H38.500L32 33.500 25.500 46H17Z" fill="#fff"/><path d="M32 37.500 36.500 46H27.500Z" fill="url(#{i}b)"/>'
      f'<g clip-path="url(#{i}c)"><rect class="vs" x="-26" y="-10" width="22" height="84" fill="url(#{i}s)"/></g>'
      f'<g fill="#fff6d2"><g transform="translate(55 11) scale(1.350)"><path class="vt" d="{star}"/></g><g transform="translate(9 52)"><path class="vt v2" d="{star}"/></g></g></svg></i>')
def gcard(g):
    cat = next((n for s,n,_ in CATS if s==g.get("category")), "Game")
    return f'''<a class="gcard" href="/play/{g['slug']}/" data-cat="{E(g.get('category',''))}" data-title="{E(g['title'].lower())}"><img src="/{g['thumb']}" alt="{E(g['title'])} screenshot" width="640" height="360" loading="lazy"><div class="in"><b>{E(g['title'])}{vip(g)}</b><span>{E(g['short'])} · {E(cat)}</span></div></a>'''

# ---------- Google sign-in for MIVOXERA: texts and the /signin/ page follow the client ID in game-src/mivoxera/src/core/gid.ts ----------
GID=re.search(r"GOOGLE_ID = '([^']*)'", open("game-src/mivoxera/src/core/gid.ts").read()).group(1)
assert not GID or re.fullmatch(r"[0-9]+-[a-z0-9]+\.apps\.googleusercontent\.com", GID), "GOOGLE_ID does not look like a Google client ID"
GOOGLE_PRIVACY="""<h2>Google sign-in</h2><p>If you are 13 or older you can log in to MIVOXERA with your Google account instead of a password. Google then sends us your Google account number together with your name, email address and profile picture link. We use only the account number, to recognise you the next time, and we store it only in scrambled (hashed) form. We do not save your Google name, email address or picture, we cannot see your password, and we get no access to your mail, contacts or files. You can remove the connection in your Google account settings, and deleting your MIVOXERA account deletes the scrambled number too.</p>\n""" if GID else ""
if GID:
    for _g in GAMES:
        if _g["slug"]=="mivoxera":
            for _q in _g["faq"]:
                if _q[0]=="Do I need an account?": _q[1]="Yes, a free one. Players who are 13 or older can use their Google account: one button creates the account and opens it again on any device. A username and password work too. You get a lasting player ID such as MVX-482K-917R."

def write(path, content):
    # pictures carry their own version, so a new banner shows at once instead of after a day in the browser's store
    content = re.sub(r'(/assets/games/([\w.-]+\.(?:jpg|webp|png)))(?![\w?])', lambda m: m.group(1)+"?v="+ver("assets/games/"+m.group(2)), content)
    if path.endswith(".html"):
        open(path.strip("/"), "w").write(content); return
    d = os.path.join(".", path.strip("/")); os.makedirs(d, exist_ok=True)
    open(os.path.join(d, "index.html"), "w").write(content)

def empty(msg="New games are on the way."):
    return f'<div class="empty"><div class="big">{ic("controller",72)}</div><h3>No games here yet</h3><p>{E(msg)}</p></div>'

def tiles():
    return '<div class="tiles">' + "".join(f'<a class="tile" href="/category/{s}/"><span class="ic">{ic(i,44)}</span><b>{E(n)}</b><small>{sum(1 for g in GAMES if g.get("category")==s)} {"game" if sum(1 for g in GAMES if g.get("category")==s)==1 else "games"}</small></a>' for s,n,i in acats()) + '</div>'

def showcase():
    feat=[g for g in GAMES if g["slug"] in CFG.get("featured",[])][:3]
    if feat:
        f=lambda g,cls: f'<a class="show {cls} real" href="/play/{g["slug"]}/" style="background-image:linear-gradient(180deg,#0000 30%,#000c),url(/{(g["hero"].replace("-hero.jpg","-feat.jpg") if cls=="big" else g["thumb"].replace("-thumb.jpg","-featsm.jpg"))})"><b>{E(g["title"])}{vip(g)}</b><small>{E(g["short"] if g.get("short") else g["tagline"])}</small></a>'
        return '<div class="showcase">'+f(feat[0],"big")+'<div class="stack">'+"".join(f(g,"sm") for g in feat[1:])+'</div></div>'
    if GAMES: return ""
    d=[("car","Car & Racing","Road trips, drifts and city runs"),("flying","Flying","Take off and explore the skies"),("simulator","Simulator","Build, drive and manage")]
    big=d[0]; small=d[1:]
    card=lambda x,cls: f'<a class="show {cls}" href="/category/{x[0]}/"><span class="art">{ic(x[0],120 if cls=="big" else 72)}</span><span class="soon">Coming soon</span><b>{x[1]}</b><small>{x[2]}</small></a>'
    return '<div class="showcase">'+card(big,"big")+'<div class="stack">'+"".join(card(x,"sm") for x in small)+'</div></div>'


def vloop(g):
    # quiet moving picture behind the play button; site.js starts it only when it is on screen
    return (f'<video class="pvid" muted loop playsinline preload="none" data-loop="/{g["loop"]}" aria-hidden="true" tabindex="-1"></video>'+(f'<img class="plogo" src="/{g["logo"]}" alt="" loading="lazy">' if g.get('logo') else '')) if g.get('loop') else ''
def tbtn(g): return f'<button class="btn ghost tbtn" type="button" data-trailer="/{g["trailer"]}" data-poster="/{g["hero"]}" data-name="{E(g["title"])}">Watch the trailer</button>' if g.get('trailer') else ''
def hero_block():
    slugs=CFG.get("featured",[])
    feat=[g for s_ in slugs for g in GAMES if g["slug"]==s_]
    if not feat: feat=GAMES[:5]
    if not feat: return '<section class="hero"><div class="wrap center"><h1>'+E(CFG["site"]["hero_title"])+'</h1></div></section>'
    m=feat[0]; rest=feat[1:6]
    rail_items=[f'<a class="rtile" href="/play/{g["slug"]}/"><img src="/{g["thumb"]}" alt="{E(g["title"])}" width="320" height="180" loading="lazy"><span><b>{E(g["title"])}{vip(g)}</b><small>{E(g["short"])}</small></span></a>' for g in rest]
    rail_items.insert(min(4,len(rail_items)),ad('rectangle'))
    rail=''.join(rail_items)
    return f'''<section class="hero2"><div class="wrap"><h1>{E(CFG["site"]["hero_title"])}</h1><p class="sub">{E(CFG["site"]["hero_text"])}</p>
<div class="h2grid"><div class="hmain">{gbar(m)}<div class="player" data-src="/{m['embed']}" data-title="{E(m['title'])}" data-slug="{m['slug']}" data-orient="{m.get('orient','any')}"><div class="poster"><div class="pbg" style="background-image:url(/{m['hero']})"></div>{vloop(m)}<div class="pb"><span class="pill2">Featured · {E(next((n for s_,n,_ in CATS if s_==m.get('category')),'Game'))}</span><h2{' style="height:0;margin:5px 0;overflow:hidden"' if m.get('hero_logo') else ''}>{E(m['title'])}</h2><button class="btn" data-play style="font-size:20px;padding:16px 34px"><svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true" style="vertical-align:-3px;margin-right:8px"><path d="M7 4.200v15.600a1.200 1.200 0 0 0 1.840 1.010l12.200-7.800a1.200 1.200 0 0 0 0-2.020L8.840 3.190A1.200 1.200 0 0 0 7 4.200z"/></svg>Play now</button>{tbtn(m)}<small>Free · plays right here in your browser</small></div></div></div>
<div class="pbar"><div class="chips" style="margin:0"><span class="chip">Free</span>{"".join(f'<span class="chip">{E(b)}</span>' for b in m.get('badges',[]))}</div><span><a class="btn ghost" href="/play/{m['slug']}/" style="margin-right:8px">Game page</a></span></div></div>
<div class="rail" aria-label="More popular games">{rail}</div></div>
<form class="search" role="search" onsubmit="return false"><input id="q" type="search" placeholder="Search games…" aria-label="Search games"><button class="btn" type="submit">Search</button></form></div></section>'''


def side_rail(cur,ads=True):
    items=[]
    for x in [y for y in GAMES if y["slug"]!=cur["slug"]][:8]:
        items.append(f'<a class="rtile" href="/play/{x["slug"]}/"><img src="/{x["thumb"]}" alt="{E(x["title"])}" width="320" height="180" loading="lazy"><span><b>{E(x["title"])}{vip(x)}</b><small>{E(x["short"])}</small></span></a>')
    out=[]
    for i,it in enumerate(items):
        out.append(it)
        if ads and (i+1)%4==0: out.append(ad("rectangle" if (i+1)==4 else "rectangle2"))
    if ads and len(items)<4: out.append(ad("rectangle"))
    return "".join(out)

# ---------- home ----------
ld = f'<script type="application/ld+json">{json.dumps({"@context":"https://schema.org","@type":"WebSite","name":SITE["name"],"url":SITE["url"]})}</script>'
grid = f'<div class="cards" id="grid">{cards_with_nat(GAMES)}</div>' if GAMES else empty("We are building our first games now. Pick a category above to see what is coming.")
write("/", head(f"{SITE['name']} — Free Online Games: Simulator, Car, Bike, Flying and More", "Duskway is a home for free browser games: simulators, car and bike games, flying, sports, puzzle and more. Play instantly, no download.", "/", ld=ld) + nav("home") + f'''
{hero_block()}
<section class="block"><div class="wrap"><h2>Browse by category</h2>{tiles()}</div></section>
<div class="wrap">{ad("leaderboard")}</div><section class="block"><div class="wrap"><h2>Games</h2>{grid}</div></section><div class="wrap">{ad("leaderboard")}</div>
<section class="block"><div class="wrap"><div class="why"><div><b>Instant play</b><p>Open a game and go. No installs, and almost every game starts without an account.</p></div><div><b>Built for Chromebooks</b><p>Light games that run smoothly on Chromebooks.</p></div><div><b>Safe and simple</b><p>Most games need no account, and no game asks for your real name, email or phone number.</p></div></div></div></section>''' + foot())

# ---------- games index ----------
chips = '<button class="fchip on" data-f="all">All</button>' + "".join(f'<button class="fchip" data-f="{s}">{ic(i,20)} {E(n)}</button>' for s,n,i in acats())
write("/games/", head(f"All Games — {SITE['name']}", "Browse every free browser game on Duskway.", "/games/", noindex=not GAMES) + nav("games") + f'''<div class="wrap"><div class="crumbs"><a href="/">Home</a> › All games</div><h1 style="font-size:40px">All games</h1>
<div class="filters">{chips}</div><form class="search small" role="search" onsubmit="return false"><input id="q" type="search" placeholder="Search games…" aria-label="Search games"></form>{ad("leaderboard")}
{grid.replace('id="grid"','id="grid"') if GAMES else empty()}{ad("leaderboard")}</div>''' + foot())

# ---------- category pages ----------
for s,n,i in CATS:
    gs = [g for g in GAMES if g.get("category")==s]
    body = f'<div class="cards">{"".join(gcard(g) for g in gs)}</div>' if gs else empty(f"{n} games are coming soon.")
    write(f"/category/{s}/", head(f"{n} Games — Play Free Online | {SITE['name']}", f"Free {n.lower()} games you can play in your browser on Duskway.", f"/category/{s}/", noindex=not gs) + nav("games") + f'<div class="wrap"><div class="crumbs"><a href="/">Home</a> › <a href="/games/">All games</a> › {E(n)}</div><h1 style="font-size:40px">{ic(i,40)} {E(n)} games</h1><p class="lead" style="margin-top:8px">Free to play in your browser.</p>{ad("leaderboard")}{body}{ad("leaderboard")}</div>' + foot())

# ---------- game pages (used once games are added) ----------
for g in GAMES:
    faq_ld = {"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":q,"acceptedAnswer":{"@type":"Answer","text":a}} for q,a in g.get("faq",[])]}
    game_ld = {"@context":"https://schema.org","@type":"VideoGame","name":g["title"],"description":g["tagline"],"genre":g.get("category",""),"image":SITE["url"]+"/"+g["hero"],"url":f'{SITE["url"]}/play/{g["slug"]}/',"applicationCategory":"Game","operatingSystem":"Any (web browser)","offers":{"@type":"Offer","price":"0","priceCurrency":"USD"},"publisher":{"@type":"Organization","name":SITE["name"]}}
    ldx = f'<script type="application/ld+json">{json.dumps(game_ld)}</script>' + (f'<script type="application/ld+json">{json.dumps(faq_ld)}</script>' if g.get("faq") else "")
    if g.get("trailer"): ldx += f'<script type="application/ld+json">{json.dumps({"@context":"https://schema.org","@type":"VideoObject","name":g["title"]+" trailer","description":g["tagline"],"thumbnailUrl":SITE["url"]+"/"+g["hero"],"contentUrl":SITE["url"]+"/"+g["trailer"],"uploadDate":"2026-12-23T20:00:00-05:00","duration":"PT%dS"%g["trailer_s"]})}</script>'
    ctrl = "".join(f"<tr><td>{E(a)}</td><td><kbd>{E(b)}</kbd></td></tr>" for a,b in g.get("controls",[]))
    faq = "".join(f"<details><summary>{E(q)}</summary><p>{E(a)}</p></details>" for q,a in g.get("faq",[]))
    others = [x for x in GAMES if x["slug"] != g["slug"]][:6]
    rel = f'<section class="block"><h2>More games</h2><div class="cards">{"".join(gcard(x) for x in others)}</div>{nat()}</section>' if others else ""
    write(f"/play/{g['slug']}/", head(f"{g['title']} – Play Free Online | {SITE['name']}", g["tagline"], f"/play/{g['slug']}/", og=g["hero"], ld=ldx, man=f"/play/{g['slug']}/manifest.webmanifest", app=app_head(g['slug'],g['title'],"game")) + nav("games") + f'''
<div class="wrap gpage">
<div class="layout"><div>
{gbar(g,True)}<div class="player" data-src="/{g['embed']}" data-title="{E(g['title'])}" data-slug="{g['slug']}" data-orient="{g.get('orient','any')}"><div class="poster"><div class="pbg" style="background-image:url(/{g['hero']})"></div>{vloop(g)}<div class="pb"><img class="appface" src="{icon(g['slug'],'512.png')}" alt="" width="132" height="132" loading="lazy"><b class="appname">{E(g['title'])}</b><button class="btn" data-play style="font-size:20px;padding:16px 34px"><svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true" style="vertical-align:-3px;margin-right:8px"><path d="M7 4.200v15.600a1.200 1.200 0 0 0 1.840 1.010l12.200-7.800a1.200 1.200 0 0 0 0-2.020L8.840 3.190A1.200 1.200 0 0 0 7 4.200z"/></svg>Play now</button><small>Free · no download</small></div></div></div>
<div class="pbar"><div class="chips" style="margin:0">{"".join(f'<span class="chip">{E(b)}</span>' for b in g.get('badges',[]))}</div>{tbtn(g)}<button type="button" class="btn ghost pfs" data-full aria-label="Full screen">&#9974; Full screen</button></div>
{ad("leaderboard")}<div class="crumbs" style="margin:8px 0 0"><a href="/">Home</a> › <a href="/games/">All games</a> › {E(g['title'])}</div><div class="prose"><div class="ad-sky">{ad("skyscraper")}</div><h2>About {E(g['title'])}</h2><p>{E(g['tagline'])}</p>{("<h2>Controls</h2><table><tbody>"+ctrl+"</tbody></table>") if ctrl else ""}<div class="ad-468">{ad("banner468")}</div>{("<h2>FAQ</h2>"+faq) if faq else ""}{("<h2>Credits</h2><p>"+E(g['credits'])+"</p>") if g.get('credits') else ""}</div></div>
<aside class="side sticky-col">{ad("rectangle")}<div class="box"><h3>Quick facts</h3><p style="margin:0">Price: Free<br>Platform: Any modern browser</p></div><div class="box prail-box"><h3>People also played</h3><div class="prail">{side_rail(g,False)}</div></div></aside></div>{ad("leaderboard")}{rel}</div>''' + foot())

for g in GAMES:
    json.dump(app_manifest(g["slug"],g["title"],g["tagline"],f"/play/{g['slug']}/",f"/play/{g['slug']}/?app=1",f"/play/{g['slug']}/","#0e1120"),open(f"play/{g['slug']}/manifest.webmanifest","w"))
# the website app lives under /app/ so it never covers a game's own app (a browser refuses to install /play/x/ when an installed app already covers it)
json.dump(app_manifest("duskway-site","Duskway",SITE["tagline"],"/","/app/","/app/","#0e1120"),open("manifest.webmanifest","w"))

# ---------- info pages ----------
def simple(path, title, desc, body, cur=""):
    write(path, head(f"{title} — {SITE['name']}", desc, path) + nav(cur) + f'<div class="wrap"><div class="crumbs"><a href="/">Home</a> › {E(title)}</div><div class="prose"><h1 style="font-size:40px;margin-bottom:16px">{E(title)}</h1>{body}</div></div>' + foot())
simple("/about/", "About Duskway", "About Duskway, a home for free browser games.", '''<p>Duskway is a home for free browser games of every kind: simulators, car and bike games, flying, sports, puzzle and more. Every game plays instantly, with nothing to install. Only MIVOXERA, our online world, needs a free account.</p>
<h2>What we care about</h2><ul><li><b>Quality.</b> Games that look and feel good.</li><li><b>Speed.</b> Games that run well on Chromebooks and everyday laptops.</li><li><b>Respect for players.</b> Our games do not ask for your real name, email or phone number, and typed chat in MIVOXERA is only for players of 13 or older, with bad words, phone numbers and links turned into stars.</li></ul>
<h2>How we keep it free</h2><p>Duskway is supported by advertising shown on site pages. Banner ads appear on site pages only. A short video ad may play before a game starts or during a break, and in some games you can choose to watch one to get one more life. That choice is always yours.</p>''', "about")
d = f"{datetime.date.today():%B %d, %Y}"
GA_PRIVACY = '<h2>Visitor statistics</h2><p>We use Google Analytics to see how many people visit, from which country or area, on what kind of device, which pages they open and which games they start and for how long. It uses cookies and sends this information to Google. We do not send names, usernames or chat to it, and its advertising features are off. In Europe it works without cookies. It is not used if you choose “Do not sell or share my info”, or if your browser sends a Global Privacy Control signal. Google explains how it uses this information at <a href="https://policies.google.com/technologies/partner-sites" rel="noopener">policies.google.com</a>.</p>'
simple("/privacy/", "Privacy Policy", "How Duskway handles data, cookies and advertising.", f'''<p><i>Last updated: {d}</i></p>
<h2>The short version</h2><ul><li>Most games need no account and keep progress only in your own browser.</li><li>MIVOXERA, our online world, needs a free account. We never ask for your real name, email address or phone number.</li><li>Our site may show ads. Ads can use cookies and similar technology.</li></ul>
<h2>Information we collect</h2><p>We may receive standard technical data when you visit, such as IP address, browser type, device type and pages viewed. We use it to run, secure and improve the site.</p>
<h2>MIVOXERA accounts</h2><p>When you create an account we store: your username, the name you show in the game, a scrambled (hashed) form of your password and recovery code, your player ID, whether you were 13 or older when you signed up, your look, items, Mivo balance, game progress, friend list and requests, and for a few minutes which world you are in. The birth month and year you type are used once to choose safe settings and are not saved. To stop abuse we keep a scrambled form of the internet address for up to a day.</p><p>Other players can see your game name, player ID, look, level, badges and play statistics. Your friends can also see when you are online and in which world. You can block players, change your game name, or delete the account with everything in it under More, Settings in the game. After that only the player ID number itself stays on a list, so that it is never given to another player. Data is stored with our hosting and database providers, Vercel and Upstash.</p>
'''+GOOGLE_PRIVACY+'''<h2>Typed chat</h2><p>Players who were 13 or older when they signed up can type to everyone in the same MIVOXERA world. Each message passes through our server, where a filter replaces bad words in many languages, web links, email addresses and phone numbers with stars before anyone sees it. No filter catches everything, so do not share private information. We do not store messages. When a player is reported, we keep the player IDs of the people who reported for one day, and if several players report the same person, that person's chat is switched off for a day.</p>
<h2>Voice chat</h2><p>Voice chat in MIVOXERA is off until you turn it on. It works only between two players who are friends and who were both 13 or older when they signed up. The sound goes directly between the two devices. We do not record or store it. A direct connection means that your friend's device can see your internet address, and public servers from Google and Cloudflare are used to set up the connection.</p>
<h2>Playing with others in RUINWATCH</h2><p>When you press Play, the game puts you in one match with other people who play at the same moment. Your name in the game and what your soldier does are sent to the players in that match, and we do not store them. If you are signed in to your MIVOXERA account, the name of that account is shown. Our server only keeps the code of the newest open match for up to half a minute, so that people find each other. The game connects the devices of the players directly. This means that the player whose device runs the match, and with a team code your teammates, can see your internet address. Public servers from Google and Cloudflare are used to set up the connection. You can turn other players off on the screen where you choose solo, duo or squad. Then you only meet bots and friends who have your team code. Share a team code only with people you know.</p><p>Your level points in RUINWATCH stay in your browser. If you are signed in to your MIVOXERA account, the number of points is also saved with that account, so it follows you to another device. It is deleted when you delete the account. Other players in your match can see your level.</p>
<h2>Advertising</h2><p>Duskway may show banner and, in some games, short video ads from third-party ad networks. These partners may use cookies, device identifiers and similar technology to deliver and measure ads and, unless you opt out, to personalize them. Ads are shown on website pages, never inside the games.</p>
'''+(GA_PRIVACY if GA4 else '')+'''<h2>Your choices</h2><p>Use the “Your privacy choices” link in the footer, or the “Do not sell or share my info” button in our privacy notice, to opt out of ad personalization and ad tracking on this site. You can also clear cookies and local storage in your browser. Residents of some US states (for example California) have rights to know, delete and opt out of the sale or sharing of personal information. If you have a MIVOXERA account, you can delete it and its data yourself in the game settings.</p>
<h2>Children</h2><p>Duskway is a general-audience site. We do not ask any player for a real name, email address, phone number or photo, and children should never use their real name as a username. Players who tell us they are under 13 cannot use voice chat. A parent can delete a child's MIVOXERA account in the game settings with the account password.</p>
<h2>Changes</h2><p>We may update this policy. The date above shows the latest version.</p>''')
simple("/terms/", "Terms of Service", "Terms of use for Duskway.", f'''<p><i>Last updated: {d}</i></p><p>By using Duskway you agree to these terms.</p>
<h2>Use of the site</h2><p>Duskway and its games are provided free, as is, for personal, non-commercial entertainment. Do not copy, resell or re-host our games without permission, and do not try to disrupt or attack the site.</p>
<h2>Accounts and fair play</h2><p>Keep your password and recovery code to yourself. We cannot reset a password without the recovery code. Do not use names that are rude or that pretend to be someone else, do not insult or bother other players by voice or in the chat, do not try to get around the word filter, and do not use tools that cheat or attack the service. We may remove accounts that break these rules. If you are under 18, a parent or guardian should agree to these terms with you.</p>
<h2>In-game money</h2><p>Where a game has money or points, it is play money only. It has no cash value, cannot be bought or sold, and cannot be exchanged for anything real.</p>
<h2>Third-party content</h2><p>Some assets are used under open licenses. Credits are listed on each game page.</p>
<h2>No warranty</h2><p>We do our best, but we do not promise the site will always be available or error-free. To the fullest extent allowed by law, Duskway is not liable for damages arising from use of the site.</p>''')
simple("/dmca/", "Copyright", "Copyright information for Duskway.", '''<p>We respect creators. We only publish games we made or have the right to publish, and we credit third-party assets used under open licenses on the game page.</p><p>A way to send copyright notices will be published on this page before the site is promoted widely.</p>''')
write("/404.html", head(f"Page not found — {SITE['name']}", "Page not found.", "/404.html", noindex=True) + nav() + '<div class="wrap" style="text-align:center;padding:80px 0"><h1>Wrong turn.</h1><p class="lead" style="margin-inline:auto">That page is off the map.</p><a class="btn" href="/">Back to Duskway</a></div>' + foot())

# ---------- seo files ----------
urls = ["/", "/about/", "/privacy/", "/terms/"] + (["/games/"] if GAMES else []) + [f"/category/{s}/" for s,_,_ in CATS if any(g.get("category")==s for g in GAMES)] + [f"/play/{g['slug']}/" for g in GAMES]
open("sitemap.xml", "w").write('<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' + "".join(f"<url><loc>{SITE['url']}{u}</loc></url>" for u in urls) + "</urlset>")
# ad-break shim: add to every game page except those with their own pause (dusk-pass)
import glob,re as _re
for _f in glob.glob("embed/*/index.html"):
    _h=open(_f).read()
    if "/dusk-pass/" in _f or "/ruinwatch/" in _f:   # these pause themselves
        if "/assets/dwgame.js" in _h: open(_f,"w").write(_h.replace('<script src="/assets/dwgame.js"></script>',''))
        continue
    if "/assets/dwgame.js" in _h: continue
    _h2=_re.sub(r"(<head[^>]*>)",r'\1<script src="/assets/dwgame.js"></script>',_h,count=1,flags=_re.I)
    if _h2==_h: _h2='<script src="/assets/dwgame.js"></script>'+_h
    open(_f,"w").write(_h2)
for _f in glob.glob("embed/*/index.html"):
    _h=open(_f).read()
    if "/assets/dwround.js" in _h or "quartet-clash" in _f: continue
    _h2=_re.sub(r"(<head[^>]*>)",r'\1<script src="/assets/dwround.js"></script>',_h,count=1,flags=_re.I)
    if _h2==_h: _h2='<script src="/assets/dwround.js"></script>'+_h
    open(_f,"w").write(_h2)
# pause, medals and days in a row (assets/dwplus.js). A new small game gets it too; add its record and goals to the table in that file.
for _f in glob.glob("embed/*/index.html"):
    _h=open(_f).read()
    if "/assets/dwplus.js" in _h or "/assets/dwgame.js" not in _h or "/hollowduct/" in _f: continue   # hollowduct has its own pause and results
    open(_f,"w").write(_h.replace('<script src="/assets/dwgame.js"></script>','<script src="/assets/dwgame.js"></script><script src="/assets/dwplus.js"></script>',1))
if GID:
    write("/signin/", """<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><meta name="theme-color" content="#170b3a"><title>MIVOXERA sign-in</title><style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:radial-gradient(circle at 50% 20%,#3b2087,#170b3a 70%);color:#fff;font:600 16px/1.5 system-ui,sans-serif}main{width:min(90vw,360px);padding:28px 24px;border-radius:22px;background:rgba(30,18,78,.95);text-align:center}h1{font-size:22px;margin:0 0 6px}p{margin:0 0 18px;opacity:.85;font-size:14.5px}#b{min-height:44px;display:flex;justify-content:center;color-scheme:light}a{color:#cbb8ff;display:inline-block;margin-top:18px;font-size:14px}</style></head><body><main><h1 id="t">MIVOXERA</h1><p id="m">Sign in with your Google account. For players who are 13 or older.</p><div id="b"></div><a id="k" href="/play/mivoxera/">Back to the game</a></main><script>
(function(){var ok=/^\\/(app\\/)?play\\/mivoxera\\/$/,h=/^#x=(error|[a-f0-9]{48})$/.exec(location.hash),K='mvx.back.v1',back='/play/mivoxera/';
try{var q=new URLSearchParams(location.search).get('back');if(q&&ok.test(q))localStorage.setItem(K,q);var s=localStorage.getItem(K);if(s&&ok.test(s))back=s}catch(e){}
document.getElementById('k').href=back;
if(h){try{localStorage.setItem('mvx.gx.v1',h[1]+'|'+Date.now());localStorage.removeItem(K)}catch(e){}document.getElementById('m').textContent='Taking you back to the game';location.replace(back+'?signed=1');return}
var g=document.createElement('script');g.src='https://accounts.google.com/gsi/client';g.onload=function(){google.accounts.id.initialize({client_id:'@@ID@@',ux_mode:'redirect',login_uri:location.origin+'/api/mvxa/'});google.accounts.id.renderButton(document.getElementById('b'),{type:'standard',theme:'outline',size:'large',shape:'pill',text:'continue_with',locale:'en',width:280})};g.onerror=function(){document.getElementById('m').textContent='Google sign-in could not load. Check your internet, or go back and use a username.'};document.head.appendChild(g)})();
</script></body></html>""".replace("@@ID@@",GID).replace("@@URL@@",SITE["url"]))
elif os.path.isdir("signin"): shutil.rmtree("signin")
write("/adcheck/", """<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>Ad check - Duskway</title><link rel="icon" href="/assets/favicon.svg?v=2" type="image/svg+xml">
<style>body{margin:0;background:#0e1120;color:#eef1ff;font:500 15px/1.5 system-ui,sans-serif;padding:22px;max-width:1000px;margin:auto}h1{font-size:24px;margin:0 0 4px}button{border:0;border-radius:12px;padding:11px 20px;font:700 15px system-ui;background:#ff6b6b;color:#fff;cursor:pointer;margin:12px 0}ul{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:14px}li{background:#171b30;border:1px solid #ffffff22;border-radius:14px;padding:12px;overflow-wrap:anywhere}video{width:100%;aspect-ratio:16/9;background:#000;border-radius:8px}b.ok{color:#7be5a6}b.no{color:#ff9a9a}b.em{color:#ffd27a}small{color:#aab3d6}</style></head><body>
<h1>Which video ads does the second source send here?</h1><small>Shows what your country and device get right now. Nothing is counted as a view and nothing opens. Do not use it all day.</small><br><button id="go">Check again</button><p id="sum">Checking...</p><ul id="l"></ul>
<script src="/assets/ads-config.js"></script><script src="/assets/dwvast.js?v=2"></script><script>
var L=document.getElementById('l'),S=document.getElementById('sum'),u=(DUSKWAY_ADS.video||{}).vast;
function host(x){try{return new URL(x).hostname}catch(e){return '-'}}
function row(cls,t,ls,v){var li=document.createElement('li');if(v){var m=document.createElement('video');m.muted=true;m.controls=true;m.preload='metadata';m.src=v;li.appendChild(m)}var b=document.createElement('b');b.className=cls;b.textContent=t;li.appendChild(b);ls.forEach(function(x){var d=document.createElement('div');d.textContent=x;li.appendChild(d)});L.appendChild(li)}
async function run(){L.textContent='';var n={ok:0,no:0,em:0,er:0};if(!u){S.textContent='No tag is set.';return}
 for(var i=0;i<6;i++){S.textContent='Checking '+(i+1)+' of 6...';try{var a=await DWVast.load(u),b=DWVast.bad(a);n[b?'no':'ok']++;row(b?'no':'ok',b?'Refused (word: '+b+')':'Would be shown',['Title: '+(a.text.join(' / ')||'-'),'Video from: '+host(a.url),'Link: '+host(a.click)],a.url)}catch(e){var m=e.message||'';if(m==='empty'){n.em++;row('em','No ad right now',[])}else{n.er++;row('em','Could not read it',[m])}}await new Promise(function(r){setTimeout(r,1200)})}
 S.textContent='Would be shown: '+n.ok+'  |  Refused: '+n.no+'  |  No ad: '+n.em+'  |  Not readable: '+n.er}
// why a request fails: the same request in several ways, next to other addresses, with the time each one took
var P=document.createElement('ul');P.id='p';P.style.marginTop='16px';
async function probe(name,url,opt){var t=performance.now(),r;try{var x=await fetch(url,Object.assign({credentials:'omit',cache:'no-store'},opt));r=x.type==='opaque'?'reached':'reached, status '+x.status}catch(e){r='FAILED'}return {n:name,r:r,ms:Math.round(performance.now()-t),ok:r!=='FAILED'}}
async function why(){P.textContent='';S.before(P);var N={mode:'no-cors'},o=[];
 o.push(await probe('Duskway (our own site)','/robots.txt'));o.push(await probe('A neutral address (Google)','https://www.gstatic.com/generate_204',N));
 o.push(await probe('HilltopAds, normal way',u));o.push(await probe('HilltopAds, simple way',u,N));
 o.push(await probe('HilltopAds, start page only',new URL('/',u).href,N));
 o.push(await probe('Adsterra','https://bauval.org/',N));o.push(await probe('Playgama','https://playgama.com/ads/v0.3.js',N));o.push(await probe('Google ads','https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js',N));
 var bait=document.createElement('div');bait.className='ad ads adsbox ad-banner textads banner_ad';bait.style.cssText='position:absolute;left:-999px;width:10px;height:10px';document.body.appendChild(bait);await new Promise(function(r){setTimeout(r,300)});var hid=!bait.offsetHeight||getComputedStyle(bait).display==='none';bait.remove();
 var h=o[2],h2=o[3],others=o.slice(5).filter(function(x){return !x.ok}).length,v;
 if(!o[1].ok)v='RESULT A: this browser has no normal internet access right now.';
 else if(h.ok)v='RESULT B: nothing blocks HilltopAds here. If it says "No ad right now" below, HilltopAds sent no ad.';
 else if(hid||others>=1)v='RESULT C: an ad blocker is working in this browser. It stops ad addresses inside pages, but not when you open them in a tab.';
 else if(h2.ok)v='RESULT D: HilltopAds answers, but does not give this site permission to read the answer.';
 else v='RESULT E: only HilltopAds fails inside pages ('+h.ms+' ms). A blocker with a short list, or their server refuses it.';
 var H=document.createElement('li');H.style.cssText='grid-column:1/-1;border-color:#ffd27a;font-size:17px;font-weight:700';H.textContent=v;P.appendChild(H);
 o.concat([{n:'Hidden test box',r:hid?'HIDDEN by a blocker':'visible',ms:0,ok:!hid}]).forEach(function(x){var li=document.createElement('li'),c=document.createElement('b');c.className=x.ok?'ok':'no';c.textContent=x.n+': '+x.r;li.appendChild(c);var d=document.createElement('div');d.textContent=x.ms+' ms';li.appendChild(d);P.appendChild(li)})}
async function both(){S.scrollIntoView();await why();await run()}
document.getElementById('go').onclick=both;both();</script></body></html>""")
open("robots.txt", "w").write(f"User-agent: *\nAllow: /\nDisallow: /embed/\nDisallow: /adcheck/\n\nSitemap: {SITE['url']}/sitemap.xml\n")
open("ads.txt", "w").write((CFG.get("ads_txt","").strip()+"\n") if CFG.get("ads_txt","").strip() else "# Add the ads.txt lines your ad network gives you here, one per line.\n")
os.makedirs("api",exist_ok=True); json.dump([g["slug"] for g in GAMES],open("api/_slugs.json","w"))
# ---- AD RULES ENFORCER: every game (current and future) must follow the site ad rules ----
OWN_PAUSE={"dusk-pass","ruinwatch"}   # games with their own ad-pause handler (reply to {dw:'ask'})
_ads=CFG["ads"]; _v=_ads.setdefault("video",{}); _eb=_v.setdefault("every_by",{}); _dflt=int(_v.get("every_min",8) or 8)
_sl=_v.get("slugs") or []
_problems=[]; _rows=[]
_todo=[]; BEFORE_REWARDS={"hue-sort","classic-solitaire","daily-grid","spot-kick","dusk-pass","quartet-clash","beat-jumper","mivoxera","ruinwatch"}   # made before the reward rule
for _g in GAMES:
    _s=_g["slug"]
    if "ad_every" in _g: _eb[_s]=int(_g["ad_every"])      # optional per-game override in games.json (minutes)
    _rb=_v.setdefault("rounds_by",{})
    if "ad_rounds" in _g: _rb[_s]=int(_g["ad_rounds"])      # optional per-game override: show an ad every N finished rounds
    _rb.setdefault(_s,2)
    if _g.get("ad_when")=="round": _v.setdefault("round_only",[]); _s in _v["round_only"] or _v["round_only"].append(_s)   # ads only after a match, never during one
    _eb.setdefault(_s,_dflt)                                # new game with no setting -> site default, automatically
    if _sl and "*" not in _sl and _s not in _sl: _sl.append(_s)
    _ef=_g["embed"] if _g["embed"].endswith(".html") else _g["embed"].rstrip("/")+"/index.html"
    _ef=_ef.lstrip("/")
    try: _eh=open(_ef).read()
    except Exception: _problems.append(f"{_s}: embed file {_ef} missing"); continue
    _shim="/assets/dwgame.js" in _eh
    if _s in OWN_PAUSE: _shim=any('"ask"' in open(_q,errors="ignore").read() or "'ask'" in open(_q,errors="ignore").read() for _q in glob.glob(os.path.join(os.path.dirname(_ef),"*.js"))+glob.glob(os.path.join(os.path.dirname(_ef),"assets","*.js")))
    if "/assets/dwround.js" not in _eh and _s!="quartet-clash": _problems.append(f"{_s}: round-end detector missing (dwround.js)")
    if not _shim: _problems.append(f"{_s}: no ad-pause handler (dwgame.js missing)")
    _pp=open(f"play/{_s}/index.html").read() if os.path.exists(f"play/{_s}/index.html") else ""
    if _pp.count('data-ad')<3: _problems.append(f"{_s}: play page needs >=3 banner slots (sticky, under player, before More games)")
    if 'class="gbar"' not in _pp: _problems.append(f"{_s}: play page has no game bar (like/share/install/fullscreen)")
    if f'/play/{_s}/manifest.webmanifest' not in _pp: _problems.append(f"{_s}: no install manifest")
    if f'/assets/icons/{_s}/180.png' not in _pp or not all(os.path.exists(f"assets/icons/{_s}/{_f}") for _f in ICON_FILES): _problems.append(f"{_s}: no app icon of its own")
    try:
        _m=json.load(open(f"play/{_s}/manifest.webmanifest"))
        if _m["id"]!=f"/play/{_s}/" or _m["scope"]!=f"/play/{_s}/" or len(_m["icons"])<3: _problems.append(f"{_s}: install manifest would not install only this game")
    except Exception: _problems.append(f"{_s}: install manifest unreadable")
    # reward video: every NEW game needs a prize that fits it ("reward" in games.json + DWReward.offer in the game), or "reward": "none: <why>"
    _rw=str(_g.get("reward","")).strip()
    if _rw and not _rw.startswith("none"):
        _src=_eh+"".join(open(_q,errors="ignore").read() for _q in glob.glob(os.path.join(os.path.dirname(_ef),"*.js"))+glob.glob(os.path.join(os.path.dirname(_ef),"assets","*.js")))
        if "DWReward" not in _src or "/assets/dwreward.js" not in _eh: _problems.append(f"{_s}: games.json promises a reward video ({_rw}) but the game does not offer it")
    elif not _rw and _s not in BEFORE_REWARDS: _todo.append(_s)
    _rows.append(f"  ok {_s}: video ad every {_eb[_s]} min"+(f", reward video: {_rw}" if _rw else ""))
print("AD CHECK (banner + video ad + pause shim + game bar + install):"); print("\n".join(_rows))
if _todo: print("!! NEW GAMES STILL WITHOUT A REWARD VIDEO: "+", ".join(_todo)+"  (see README, step 4)")
if _problems:
    print("AD RULE VIOLATIONS:"); print("\n".join("  X "+p for p in _problems)); sys.exit(1)
open("assets/ads-config.js", "w").write("/* generated from site-config.json (edit in /admin/) */\nwindow.DUSKWAY_ADS="+json.dumps(CFG["ads"])+";\n")
# ---------- website app: a copy of every page under /app/ (same scripts, same ads-config, so ads always match the site) ----------
if os.path.isdir("app"): shutil.rmtree("app")
_pages=["index.html"]+[os.path.join(d,f) for top in ("games","category","play","about","privacy","terms","dmca") for d,_,fs in os.walk(top) for f in fs if f=="index.html"]
for _p in _pages:
    _h=open(_p).read()
    _h=re.sub(r'href="/(?=(?:games|category|play|about|privacy|terms|dmca)/|")(?!play/[^"]*manifest)', 'href="/app/', _h)
    _h=re.sub(r'<link rel="manifest" href="[^"]*">','<link rel="manifest" href="/manifest.webmanifest">',_h)
    if 'name="robots"' not in _h: _h=_h.replace('<meta name="theme-color"','<meta name="robots" content="noindex,follow"><meta name="theme-color"',1)
    _o=os.path.join("app",_p); os.makedirs(os.path.dirname(_o),exist_ok=True); open(_o,"w").write(_h)
for _n in ICON_NOTES: print("ICON NOTE:",_n)
print("built", len(urls), "indexed pages;", len(GAMES), "games")
