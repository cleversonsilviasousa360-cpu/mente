"""Testes de fumaça da Mente.

Roda o app num Chromium sem tela e confere os fluxos principais.
Uso:  python tests/smoke.py
Opcional: MENTE_THREE=/caminho/three.min.js para rodar sem internet.
"""
import asyncio, functools, http.server, json, os, pathlib, socketserver, sys, tempfile, threading

from playwright.async_api import async_playwright

ROOT = pathlib.Path(__file__).resolve().parent.parent
ARGS = ["--use-gl=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"]
FAILS = []


def check(cond, msg):
    print(("  ok   " if cond else "  FALHA ") + msg)
    if not cond:
        FAILS.append(msg)


def serve():
    h = functools.partial(http.server.SimpleHTTPRequestHandler, directory=str(ROOT))
    http.server.SimpleHTTPRequestHandler.log_message = lambda *a: None
    srv = socketserver.TCPServer(("127.0.0.1", 0), h)
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    return srv, f"http://127.0.0.1:{srv.server_address[1]}"


async def page(browser, base, lang="pt", vp=(1300, 860), state=None):
    c = await browser.new_context(viewport={"width": vp[0], "height": vp[1]}, accept_downloads=True)
    init = f"localStorage.setItem('mente:tour','1');localStorage.setItem('mente:lang','{lang}');"
    if state:
        init += f"if(!sessionStorage.getItem('seeded')){{localStorage.setItem('mente:state',{json.dumps(json.dumps(state))});sessionStorage.setItem('seeded','1')}}"
    await c.add_init_script(init)
    three = os.environ.get("MENTE_THREE")
    if three:
        await c.route("**/three.min.js", lambda r: r.fulfill(path=three, content_type="text/javascript"))
    await c.route("**/fonts.googleapis.com/**", lambda r: r.abort())
    pg = await c.new_page()
    pg.errs = []
    pg.on("pageerror", lambda e: pg.errs.append(str(e)))
    await pg.goto(base + "/app.html")
    await pg.wait_for_timeout(1200)
    return c, pg


async def new_project(pg, name):
    await pg.evaluate("document.querySelector('#navNew').click()")
    await pg.fill("#nName", name)
    await pg.evaluate("document.querySelector('#fNew').requestSubmit()")
    await pg.wait_for_timeout(300)


async def main():
    srv, base = serve()
    async with async_playwright() as p:
        exe = os.environ.get("MENTE_CHROME")
        b = await p.chromium.launch(args=ARGS, **({"executable_path": exe} if exe else {}))

        print("Primeira visita")
        c, pg = await page(b, base)
        check(await pg.evaluate("!!document.querySelector('#cv')"), "app carrega")
        await pg.click(".nb[data-scr=hoje]")
        check(await pg.locator("[data-tpl]").count() == 4, "quatro modelos de mente na boas-vindas")
        await pg.click("[data-tpl=estudante]")
        await pg.wait_for_timeout(800)
        check(await pg.locator("#legend button").count() == 4, "modelo aplica as áreas")
        await pg.fill("#capt", "TCC: escrever a introdução até sexta; ideia: app de receitas")
        await pg.evaluate("document.querySelector('#fCap').requestSubmit()")
        await pg.wait_for_timeout(400)
        check(await pg.locator(".act2").count() == 2, "organizador separa dois pensamentos")
        await pg.click("#pOk")
        await pg.wait_for_timeout(400)
        st = await pg.evaluate("JSON.parse(localStorage.getItem('mente:state'))")
        tcc = [x for x in st["projects"] if x["name"] == "TCC"][0]
        check(tcc["tasks"][-1].get("due") and tcc["tasks"][-1]["t"] == "Escrever a introdução", "passo entra no TCC com prazo")
        check(pg.errs == [], "sem erros no console: " + "; ".join(pg.errs))
        await c.close()

        print("Projetos, prazos e Hoje")
        c, pg = await page(b, base)
        await new_project(pg, "Projeto teste")
        for t in ["Passo um", "Passo dois"]:
            await pg.fill("#nt", t)
            await pg.press("#nt", "Enter")
            await pg.wait_for_timeout(200)
        check(await pg.locator(".tasks li").count() == 2, "passos criados")
        past = await pg.evaluate("(()=>{const d=new Date(Date.now()-3*864e5);return d.toISOString().slice(0,10)})()")
        await pg.evaluate("v=>{const e=document.querySelector(\"[data-du='0']\");e.value=v;e.dispatchEvent(new Event('change',{bubbles:true}))}", past)
        await pg.wait_for_timeout(300)
        check(await pg.locator(".due.late").count() >= 1, "passo com prazo vencido fica vermelho")
        await pg.evaluate("document.querySelector('#bX')?.click()")
        await pg.click(".nb[data-scr=hoje]")
        await pg.wait_for_timeout(300)
        check("Esta semana" in await pg.inner_text("#hojeBody"), "Hoje mostra Esta semana")
        for n in ["B", "C"]:
            await new_project(pg, n)
        await pg.evaluate("document.querySelector('#bX')?.click()")
        await pg.click(".nb[data-scr=hoje]")
        await pg.wait_for_timeout(300)
        check(await pg.locator("#cNag").count() == 1, "convite da nuvem aparece em Hoje")
        await pg.click("#cNo")
        await pg.wait_for_timeout(200)
        check(await pg.locator("#bNag").count() == 1, "lembrete de backup aparece com 3 projetos")
        check(pg.errs == [], "sem erros no console: " + "; ".join(pg.errs))

        print("Backup")
        await pg.click(".nb[data-scr=aj]")
        async with pg.expect_download() as dl:
            await pg.click("#bDown")
        path = await (await dl.value).path()
        data = json.loads(pathlib.Path(path).read_text(encoding="utf-8"))
        check(len(data["projects"]) == 3, "backup baixado com os 3 projetos")
        await pg.click(".nb[data-scr=hoje]")
        check(await pg.locator("#bNag").count() == 0, "lembrete some depois do backup")
        await pg.wait_for_timeout(700)
        await pg.evaluate("localStorage.removeItem('mente:state')")
        await pg.reload()
        await pg.wait_for_timeout(1500)
        check(await pg.locator("#list .it").count() == 3, "dados voltam do IndexedDB se o localStorage for limpo")
        await c.close()

        print("Restaurar backup antigo e rede")
        old = {k: v for k, v in data.items() if k != "settings"}
        old["settings"] = {"palette": "neural", "density": 1}
        tmp = pathlib.Path(tempfile.mkdtemp()) / "velho.json"
        tmp.write_text(json.dumps(old), encoding="utf-8")
        c, pg = await page(b, base)
        await pg.click(".nb[data-scr=aj]")
        await pg.set_input_files("#impf", str(tmp))
        await pg.wait_for_timeout(800)
        await pg.click(".nb[data-scr=mente]")
        await pg.evaluate("document.querySelector('[data-vm=rede]').click()")
        await pg.wait_for_timeout(2500)
        check(pg.errs == [], "rede abre depois de restaurar backup antigo: " + "; ".join(pg.errs))
        async with pg.expect_download() as dl:
            await pg.click("#zsnap")
        check((await dl.value).suggested_filename.endswith(".png"), "salvar a mente como imagem")
        await c.close()

        print("Qualidade")
        c, pg = await page(b, base)
        await pg.click(".nb[data-scr=aj]")
        await pg.click("[data-q=leve]")
        check((await pg.evaluate("menteInfo()"))["lite"], "modo leve liga")
        await pg.click("[data-q=alta]")
        check(not (await pg.evaluate("menteInfo()"))["lite"], "modo alta desliga o leve")
        await c.close()

        print("Inglês, celular e exemplo")
        c, pg = await page(b, base, lang="en", vp=(390, 844))
        await pg.evaluate("document.querySelector('#bEx2,#bEx,#eEx')?.click()")
        await pg.wait_for_timeout(1500)
        txt = await pg.evaluate("document.body.innerText")
        check("Projeto" not in txt and "Mind" in txt, "interface em inglês")
        check(pg.errs == [], "sem erros no celular: " + "; ".join(pg.errs))
        await c.close()

        print("Página de apresentação")
        c = await b.new_context()
        pg = await c.new_page()
        errs = []
        pg.on("pageerror", lambda e: errs.append(str(e)))
        await pg.goto(base + "/index.html")
        await pg.wait_for_timeout(800)
        check("Cleverson Sousa Silva" in await pg.inner_text("body"), "assinatura na apresentação")
        check(errs == [], "apresentação sem erros")
        await c.close()
        await b.close()
    srv.shutdown()
    print()
    print("Tudo certo." if not FAILS else f"{len(FAILS)} falha(s).")
    sys.exit(1 if FAILS else 0)


if __name__ == "__main__":
    asyncio.run(main())
