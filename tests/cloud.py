"""Testa a sincronização com a nuvem usando um Supabase simulado (não toca no projeto real).
Uso: python tests/cloud.py   (MENTE_THREE / MENTE_CHROME opcionais, como em smoke.py)"""
import asyncio, base64, json, os, sys, time, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).parent))
from smoke import serve, ARGS, check, FAILS  # reaproveita servidor e checagens
from playwright.async_api import async_playwright

SB = "https://yamnhuanjyejllijvavw.supabase.co"
DB = {"minds": {}, "versions": [], "otp": []}

def b64(d): return base64.urlsafe_b64encode(json.dumps(d).encode()).decode().rstrip("=")
def tok(uid, email): return b64({"alg": "none"}) + "." + b64({"sub": uid, "email": email, "exp": int(time.time()) + 3600}) + ".x"

async def handler(route):
    req = route.request; url = req.url[len(SB):]; m = req.method
    if url.startswith("/auth/v1/otp"):
        DB["otp"].append(json.loads(req.post_data)["email"]); return await route.fulfill(status=200, body="{}")
    if url.startswith("/auth/v1/logout"): return await route.fulfill(status=204, body="")
    auth = req.headers.get("authorization", "")
    uid = json.loads(base64.urlsafe_b64decode(auth.split(".")[1] + "==")).get("sub") if auth.count(".") == 2 else None
    if url.startswith("/rest/v1/minds"):
        if m == "GET":
            row = DB["minds"].get(uid)
            return await route.fulfill(status=200, content_type="application/json", body=json.dumps([row] if row else []))
        body = json.loads(req.post_data)
        assert body["user_id"] == uid
        if uid in DB["minds"]:
            DB["versions"].append({"id": len(DB["versions"]) + 1, "user_id": uid, "created_at": "2026-11-28T20:00:00Z", "data": DB["minds"][uid]["data"]})
        DB["minds"][uid] = {"data": body["data"], "stamp": body["stamp"]}
        return await route.fulfill(status=201, body="")
    if url.startswith("/rest/v1/rpc/delete_me"):
        DB["minds"].pop(uid, None); DB["versions"] = [v for v in DB["versions"] if v["user_id"] != uid]
        return await route.fulfill(status=204, body="")
    if url.startswith("/rest/v1/mind_versions"):
        vs = [v for v in DB["versions"] if v["user_id"] == uid]
        if "id=eq." in url:
            i = int(url.split("id=eq.")[1]); vs = [{"data": v["data"]} for v in vs if v["id"] == i]
        else:
            vs = [{"id": v["id"], "created_at": v["created_at"]} for v in reversed(vs)]
        return await route.fulfill(status=200, content_type="application/json", body=json.dumps(vs))
    await route.fulfill(status=404, body="{}")

async def device(b, base, login=True, uid="u1", email="eu@teste.com", tpl=None):
    c = await b.new_context(viewport={"width": 1300, "height": 860})
    await c.add_init_script("try{localStorage.setItem('mente:tour','1');localStorage.setItem('mente:lang','pt')}catch(e){}")
    three = os.environ.get("MENTE_THREE")
    if three: await c.route("**/three.min.js", lambda r: r.fulfill(path=three, content_type="text/javascript"))
    await c.route("**/fonts.googleapis.com/**", lambda r: r.abort())
    await c.route(SB + "/**", handler)
    pg = await c.new_page(); pg.errs = []; pg.on("pageerror", lambda e: pg.errs.append(str(e)))
    await pg.goto(base + "/app.html"); await pg.wait_for_timeout(1000)
    if tpl:
        await pg.click(".nb[data-scr=hoje]"); await pg.click(f"[data-tpl={tpl}]"); await pg.wait_for_timeout(600)
    if login:
        await pg.goto("about:blank")
        await pg.goto(base + "/app.html#access_token=" + tok(uid, email) + "&refresh_token=r&expires_in=3600&token_type=bearer&type=magiclink")
        await pg.wait_for_timeout(3500)
    return c, pg

async def count(pg): return await pg.evaluate("JSON.parse(localStorage.getItem('mente:state')).projects.length")

async def main():
    srv, base = serve()
    async with async_playwright() as p:
        exe = os.environ.get("MENTE_CHROME")
        b = await p.chromium.launch(args=ARGS, **({"executable_path": exe} if exe else {}))
        print("Pedir o link")
        c, pg = await device(b, base, login=False)
        await pg.click(".nb[data-scr=aj]"); await pg.fill("#clMail", "eu@teste.com"); await pg.click("#fCloud button"); await pg.wait_for_timeout(500)
        check(DB["otp"] == ["eu@teste.com"] and "Link enviado" in await pg.inner_text("#cloudBox"), "envia o link por e-mail")
        await c.close()
        print("Aparelho A envia a mente")
        A, pa = await device(b, base, tpl="ti")
        check(DB["minds"].get("u1", {}).get("data", {}).get("projects") and len(DB["minds"]["u1"]["data"]["projects"]) == 7, "primeira sincronização sobe os 7 projetos")
        check(not pa.url.count("access_token"), "token sai do endereço")
        print("Aparelho B recebe")
        B, pb = await device(b, base)
        check(await count(pb) == 7, "aparelho vazio recebe a mente da nuvem")
        await pb.evaluate("document.querySelector('#navNew').click()"); await pb.fill("#nName", "Novo no B")
        await pb.evaluate("document.querySelector('#fNew').requestSubmit()"); await pb.wait_for_timeout(3500)
        check(len(DB["minds"]["u1"]["data"]["projects"]) == 8, "mudança no B sobe para a nuvem")
        await pa.click(".nb[data-scr=aj]"); await pa.click("#clNow"); await pa.wait_for_timeout(1200)
        check(await count(pa) == 8, "aparelho A puxa a mudança")
        check("Sincronizado" in await pa.inner_text("#cloudBox"), "mostra o status sincronizado")
        print("Mudanças nos dois aparelhos ao mesmo tempo")
        await pb.evaluate("CL._s=CL.s;CL.s=null")
        await pb.evaluate("document.querySelector('#navNew').click()"); await pb.fill("#nName", "Só no B")
        await pb.evaluate("document.querySelector('#fNew').requestSubmit()"); await pb.wait_for_timeout(600)
        await pa.evaluate("document.querySelector('#navNew').click()"); await pa.fill("#nName", "Só no A")
        await pa.evaluate("document.querySelector('#fNew').requestSubmit()"); await pa.wait_for_timeout(3500)
        await pb.evaluate("CL.s=CL._s;document.querySelector('#bX')?.click()"); await pb.click(".nb[data-scr=aj]"); await pb.click("#clNow"); await pb.wait_for_timeout(2500)
        names = [p["name"] for p in DB["minds"]["u1"]["data"]["projects"]]
        check("Só no A" in names and "Só no B" in names and len(names) == 10, f"junta os dois projetos novos ({len(names)})")
        await pa.evaluate("document.querySelector('#bX')?.click()"); await pa.click(".nb[data-scr=aj]"); await pa.click("#clNow"); await pa.wait_for_timeout(1500)
        check(await count(pa) == 10, "aparelho A recebe a mescla")
        print("Conflito na primeira entrada")
        C, pc = await device(b, base, tpl="vida")
        check(await pc.locator("#clAsk:not([hidden])").count() == 1, "pergunta qual mente manter")
        await pc.click("#clUseC"); await pc.wait_for_timeout(800)
        check(await count(pc) == 10, "escolher a da nuvem substitui a local")
        print("Versões")
        await pa.click("#clVer"); await pa.wait_for_timeout(800)
        n = await pa.locator("[data-ver]").count()
        check(n >= 1, f"lista versões anteriores ({n})")
        await pa.click("[data-ver]"); await pa.wait_for_timeout(1500)
        check(await count(pa) in (7, 8, 9), "restaura uma versão anterior")
        n0 = await count(pa)
        await pa.click("#clOutB"); await pa.wait_for_timeout(500)
        check("Enviar link" in await pa.inner_text("#cloudBox") and await count(pa) == n0, "sair mantém os dados no aparelho")
        print("Apagar conta")
        await pb.click(".nb[data-scr=aj]"); await pb.click("#clDel"); await pb.click("#clDelYes"); await pb.wait_for_timeout(800)
        check("u1" not in DB["minds"] and "Enviar link" in await pb.inner_text("#cloudBox") and await count(pb) > 0, "apagar conta limpa a nuvem e mantém o aparelho")
        for x in (pa, pb, pc): check(x.errs == [], "sem erros: " + "; ".join(x.errs))
        await b.close()
    srv.shutdown()
    print("\nTudo certo." if not FAILS else f"\n{len(FAILS)} falha(s).")
    sys.exit(1 if FAILS else 0)

asyncio.run(main())
