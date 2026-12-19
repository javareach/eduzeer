"""Build a single-file demo (data embedded, no backend needed): python build_demo.py"""
import json, sys
from pathlib import Path
root = Path(__file__).parent
sys.path.insert(0, str(root / "backend"))
from app.data import build_dataset  # noqa: E402
html = (root / "frontend" / "index.html").read_text(encoding="utf-8")
data = json.dumps(build_dataset(), ensure_ascii=False).replace("<", "\\u003c")
marker = "<script>window.EDUZEER_DATA=null</script>"
assert marker in html
out = root / "dist" / "eduzeer_demo.html"
out.parent.mkdir(exist_ok=True)
out.write_text(html.replace(marker, f"<script>window.EDUZEER_DATA={data}</script>"), encoding="utf-8")
print("wrote", out)
