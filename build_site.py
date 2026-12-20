"""Build the single-file Eduzeer website with data embedded: python build_site.py"""
import json, sys
from pathlib import Path
root = Path(__file__).parent
sys.path.insert(0, str(root / "backend"))
from app.data import build_dataset  # noqa: E402
html = (root / "site" / "index.html").read_text(encoding="utf-8")
data = json.dumps(build_dataset(), ensure_ascii=False).replace("<", "\\u003c")
marker = "<script>window.EDUZEER_DATA=null</script>"
assert marker in html
out = root / "dist" / "eduzeer_site.html"
out.parent.mkdir(exist_ok=True)
built = html.replace(marker, f"<script>window.EDUZEER_DATA={data}</script>")
out.write_text(built, encoding="utf-8")
(out.parent / "index.html").write_text(built, encoding="utf-8")  # what Netlify serves
print("wrote", out, "and", out.parent / "index.html")
