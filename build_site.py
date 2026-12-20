"""Build the Eduzeer website into dist/ (what Netlify publishes).

    python build_site.py

- site/ holds the readable source: index.html, css/style.css, js/*.js
- dist/ gets index.html, css/, js/data.js (generated demo data) and js/app.js
  (all page scripts joined; converted to ES2017 for older browsers when esbuild
  is installed via `npm install`)
- dist/eduzeer_site.html is the same site as one self-contained file
"""
import json
import re
import shutil
import subprocess
import sys
from pathlib import Path

root = Path(__file__).parent
site, dist = root / "site", root / "dist"
sys.path.insert(0, str(root / "backend"))
from app.data import build_dataset  # noqa: E402

html = (site / "index.html").read_text(encoding="utf-8")
block = re.search(r"<!-- scripts -->(.*?)<!-- /scripts -->", html, re.S)
assert block, "site/index.html must keep the <!-- scripts --> block"
order = [s for s in re.findall(r'src="js/([\w-]+)\.js"', block.group(1)) if s != "data"]

# 1. scripts: join in page order, then convert for older browsers if possible
joined = "\n;\n".join((site / "js" / f"{name}.js").read_text(encoding="utf-8") for name in order)
esbuild = next((p for p in [root / "node_modules" / ".bin" / ("esbuild.cmd" if sys.platform == "win32" else "esbuild")] if p.exists()), None)
if esbuild:
    r = subprocess.run([str(esbuild), "--target=es2017", "--loader=js", "--charset=utf8", "--log-level=warning"],
                       input=joined, capture_output=True, text=True, encoding="utf-8")
    if r.returncode != 0:
        sys.exit("esbuild failed:\n" + r.stderr)
    app_js, note = r.stdout, "converted to ES2017 (older browsers supported)"
else:
    app_js, note = joined, "not converted (run `npm install` to support older browsers)"

data_js = "window.EDUZEER_DATA=" + json.dumps(build_dataset(), ensure_ascii=False).replace("<", "\\u003c") + ";\n"
css = (site / "css" / "style.css").read_text(encoding="utf-8")

# 2. dist/ with separate files
if dist.exists():
    for p in ["css", "js"]:
        shutil.rmtree(dist / p, ignore_errors=True)
(dist / "css").mkdir(parents=True, exist_ok=True)
(dist / "js").mkdir(parents=True, exist_ok=True)
(dist / "css" / "style.css").write_text(css, encoding="utf-8")
(dist / "js" / "data.js").write_text(data_js, encoding="utf-8")
(dist / "js" / "app.js").write_text(app_js, encoding="utf-8")
# version = fingerprint of everything the page loads. It goes into the file
# addresses (so browsers never keep an old copy) and into version.json (so an
# open tab can notice that a new version was published).
import hashlib
version = hashlib.sha256((html + css + data_js + app_js).encode("utf-8")).hexdigest()[:10]
page = html.replace(block.group(0), '<script src="js/data.js"></script>\n<script src="js/app.js"></script>')
page = page.replace("<head>", f'<head>\n<meta name="eduzeer-version" content="{version}">', 1)
served = (page.replace('href="css/style.css"', f'href="css/style.css?v={version}"')
              .replace('src="js/data.js"', f'src="js/data.js?v={version}"')
              .replace('src="js/app.js"', f'src="js/app.js?v={version}"'))
(dist / "index.html").write_text(served, encoding="utf-8")
(dist / "version.json").write_text(json.dumps({"version": version}) + "\n", encoding="utf-8")

# 3. one-file version (opens by double-click, no server needed)
single = page.replace('<link rel="stylesheet" href="css/style.css">', "<style>\n" + css + "</style>")
single = single.replace('<script src="js/data.js"></script>', "<script>" + data_js + "</script>")
single = single.replace('<script src="js/app.js"></script>', "<script>\n" + app_js.replace("</script", "<\\/script") + "</script>")
(dist / "eduzeer_site.html").write_text(single, encoding="utf-8")

print(f"built dist/ from {len(order)} scripts, version {version}; app.js {note}")
