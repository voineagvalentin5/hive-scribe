#!/usr/bin/env python3
"""Build an isolated static child-only deploy directory. Never deploy the repo root."""
from pathlib import Path
import argparse, shutil, re, hashlib, json
ROOT = Path(__file__).resolve().parents[1]
def replace_once(text, old, new):
    if text.count(old) != 1:
        raise ValueError("Upstream changed; review standalone adapter: " + old[:100])
    return text.replace(old, new, 1)
def build(out):
    out = out.resolve()
    if out == ROOT or ROOT in out.parents or out.exists():
        raise ValueError("Choose a new output directory outside the source repository.")
    out.mkdir(parents=True)
    for name in ("LICENSE", "NOTICE"):
        shutil.copy2(ROOT / name, out / name)
    for name in ("index.html", "home.css", "home.js", "curriculum.js", "progress.js", "reading.js", "reading-ui.js", "offline.js", "manifest.webmanifest", "discovery.js", "discovery-ui.js", "worlds.js", "worlds-ui.js", "play.js", "play-ui.js"):
        shutil.copy2(ROOT / "kids-platform" / name, out / name)
    (out / "js").mkdir()
    shutil.copy2(ROOT / "js/i18n.js", out / "js/i18n.js")
    (out / "kids").mkdir()
    for name in ("kids.css","stories.js","stories-es.js","stories-fr.js","scribelets-icon-64.png","scribelets-icon-128.png","scribelets-icon-256.png"):
        shutil.copy2(ROOT / "kids" / name, out / "kids" / name)
    for name in ("art","rewards"):
        src = ROOT / "kids" / name
        dest = out / "kids" / name
        dest.mkdir()
        for p in src.glob("*.webp"):
            if p.is_file() and not p.is_symlink():
                shutil.copy2(p, dest / p.name)
    text = (ROOT / "kids/kids.js").read_text(encoding="utf8")
    # Local voices only. Never let the browser pick a default remote voice.
    text = replace_once(text, "all=speechSynthesis.getVoices()||[]", "all=(speechSynthesis.getVoices()||[]).filter(v=>v.localService===true)")
    text = replace_once(text, "if(v){ u.voice=v; u.lang=v.lang; } else u.lang=ttsLang();", "if(!v){ TTS.stop(); alert('No local read-aloud voice is available. You can continue reading.'); return; } u.voice=v; u.lang=v.lang;")
    text = replace_once(text, "ok: ()=> 'speechSynthesis' in window && typeof SpeechSynthesisUtterance!=='undefined',", "ok: ()=> 'speechSynthesis' in window && typeof SpeechSynthesisUtterance!=='undefined' && !!TTS.voice(),")
    # Explicitly block adult-reader navigation until a child-safe local passage reader exists.
    text = replace_once(text, "const ref=t.dataset.openBible; exit(); setTimeout(()=>{ location.hash='#'+ref; },30);", "alert('Ask a grown-up to read the Bible passage with you.');")
    # Do not discard browser history when switching back to the learning-world home.
    text = replace_once(text, "try{ history.pushState(null,'',location.pathname+location.search); }catch(e){ location.hash=''; }", "if(route()) location.hash='';")
    (out / "kids/kids.js").write_text(text, encoding="utf8")
    # Deployment header file for static hosts that support it. The HTML CSP is a second boundary.
    (out / "_headers").write_text("/*\n  Content-Security-Policy: default-src 'none'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; connect-src 'self'; font-src 'self'; media-src 'self'; object-src 'none'; base-uri 'none'; form-action 'none'; frame-src 'none'; frame-ancestors 'none'; worker-src 'self'; manifest-src 'self'\n  Referrer-Policy: no-referrer\n  Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=()\n  X-Content-Type-Options: nosniff\n",encoding="utf8")
    core = sorted(p.relative_to(out).as_posix() for p in out.rglob('*') if p.is_file() and p.suffix in ('.js','.html','.css','.png','.webmanifest'))
    art = sorted(p.relative_to(out).as_posix() for p in out.rglob('*.webp') if p.is_file())
    digest = hashlib.sha256()
    template = (ROOT / 'kids-platform/sw-template.js').read_text(encoding='utf8')
    digest.update(template.encode())
    for name in core + art:
        digest.update(name.encode()); digest.update((out / name).read_bytes())
    worker = template.replace('__BUILD_VERSION__', json.dumps(digest.hexdigest()[:20])).replace('__CORE_ASSETS__', json.dumps(core)).replace('__ART_ASSETS__', json.dumps(art))
    (out / 'sw.js').write_text(worker, encoding='utf8')
    for p in out.rglob("*"):
        if p.is_file() and p.suffix in (".js",".html",".css"):
            if re.search(r"googletagmanager|google-analytics|\bgtag\s*\(",p.read_text(encoding="utf8"),re.I):
                raise ValueError("Analytics marker in child bundle: "+str(p))
    return out
if __name__ == "__main__":
    parser=argparse.ArgumentParser()
    parser.add_argument("output",type=Path)
    print(build(parser.parse_args().output))
