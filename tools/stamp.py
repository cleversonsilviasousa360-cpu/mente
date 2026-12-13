"""Atualiza o ?v= de app.css, app.js e stark.js no app.html para o navegador baixar a versão nova."""
import hashlib, pathlib, re
root = pathlib.Path(__file__).resolve().parent.parent
v = hashlib.sha1((root / "app.css").read_bytes() + (root / "app.js").read_bytes() + (root / "stark.js").read_bytes() + (root / "stark-worker.js").read_bytes()).hexdigest()[:8]
h = root / "app.html"
s = re.sub(r'((?:app\.(?:css|js)|stark\.js))\?v=[0-9a-f]+', rf'\1?v={v}', h.read_text(encoding="utf-8"))
h.write_text(s, encoding="utf-8")
w = root / "sw.js"
w.write_text(re.sub(r"const CACHE = 'mente-[^']+'", f"const CACHE = 'mente-{v}'", w.read_text(encoding="utf-8")), encoding="utf-8")
print("versão", v)
