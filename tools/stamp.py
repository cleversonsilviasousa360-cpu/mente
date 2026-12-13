"""Atualiza o ?v= de app.css, app.js e stark.js no app.html (e dos scripts do Corpo Holo) para o navegador baixar a versão nova."""
import hashlib, pathlib, re
root = pathlib.Path(__file__).resolve().parent.parent
v = hashlib.sha1((root / "app.css").read_bytes() + (root / "app.js").read_bytes() + (root / "stark.js").read_bytes() + (root / "stark-worker.js").read_bytes()).hexdigest()[:8]
h = root / "app.html"
s = re.sub(r'((?:app\.(?:css|js)|stark\.js))\?v=[0-9a-f]+', rf'\1?v={v}', h.read_text(encoding="utf-8"))
h.write_text(s, encoding="utf-8")
w = root / "sw.js"
w.write_text(re.sub(r"const CACHE = 'mente-[^']+'", f"const CACHE = 'mente-{v}'", w.read_text(encoding="utf-8")), encoding="utf-8")
# Corpo Holo (anatomia/): versiona os scripts e os dados do corpo.
a = root / "anatomia" / "index.html"
if a.exists():
    va = hashlib.sha1(b"".join((root / p).read_bytes() for p in ["anatomia/anatomia.js", "anatomia/dados/corpo.json", "stark.js", "stark-worker.js"])).hexdigest()[:8]
    t = a.read_text(encoding="utf-8")
    t = re.sub(r'src="(anatomia\.js|\.\./stark\.js)(?:\?v=[0-9a-f]+)?"', rf'src="\1?v={va}"', t)
    a.write_text(t, encoding="utf-8")
print("versão", v)
