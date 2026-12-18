"""Refresh the inline application while preserving the standalone chart data and fonts."""
from pathlib import Path

src = Path(__file__).resolve().parent
page = src.parent / "index.html"
before, rest = page.read_text(encoding="utf-8").split("/* app:start */")
_, after = rest.split("/* app:end */")
code = (src / "app.js").read_text(encoding="utf-8").rstrip()
assert "</script" not in code.lower()
page.write_text(before + "/* app:start */\n" + code + "\n/* app:end */" + after,
                encoding="utf-8", newline="\n")
