"""Testes do Modo Stark (controle por gestos) sem câmera.

Alimenta o app com pontos de mão falsos (os mesmos 21 pontos que o MediaPipe entrega)
e confere que girar, zoom, abrir projeto, visão geral e mover a rede funcionam.
Uso:  python tests/stark.py   (MENTE_CHROME=/caminho/do/chrome opcional)
"""
import asyncio, os, sys, pathlib

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from smoke import ARGS, check, serve, page, FAILS  # noqa: E402
from playwright.async_api import async_playwright  # noqa: E402

# Mão aberta, em unidades da palma (pulso na origem, dedos para cima).
OPEN = [(0, 0), (-.3, -.15), (-.5, -.3), (-.65, -.45), (-.75, -.6),
        (-.2, -.9), (-.22, -1.25), (-.23, -1.45), (-.24, -1.65),
        (0, -1.0), (0, -1.4), (0, -1.62), (0, -1.85),
        (.2, -.92), (.22, -1.28), (.23, -1.48), (.24, -1.66),
        (.38, -.8), (.42, -1.05), (.44, -1.2), (.46, -1.35)]
PINCH = list(OPEN); PINCH[4] = (-.27, -1.6)
FIST = list(OPEN)
for t, p in ((8, (-.2, -.55)), (12, (0, -.6)), (16, (.18, -.58)), (20, (.33, -.55)), (4, (-.3, -.6))):
    FIST[t] = p

JS = """
window.H = (shape, cx, cy, side) => {
  const S = 0.15, A = 4/3, mx = cx, my = cy + 0.11;   // (cx,cy) = ponto entre polegar e indicador
  const lm = shape.map(([x, y]) => ({ x: mx + x * S / A, y: my + y * S, z: 0 }));
  const mid = { x: (lm[4].x + lm[8].x) / 2, y: (lm[4].y + lm[8].y) / 2 };
  const dx = cx - mid.x, dy = cy - mid.y;
  return { side, lm: lm.map(p => ({ x: p.x + dx, y: p.y + dy, z: 0 })) };
};
window.toNorm = (x, y) => { const r = menteAPI.area(), M = .12;
  return [1 - ((x / r.width) * (1 - 2 * M) + M), (y / r.height) * (1 - 2 * M) + M]; };
window.clk = 0;
window.F = (hands) => { window.clk += 33; menteStark.feed(hands, window.clk); };
"""


async def run(pg, shapes, frames):
    for f in frames:
        await pg.evaluate("([s,f]) => F(f.map(([k,x,y,side]) => H(s[k], x, y, side)))", [shapes, f])


async def main():
    srv, base = serve()
    shapes = {"open": OPEN, "pinch": PINCH, "fist": FIST}
    async with async_playwright() as p:
        exe = os.environ.get("MENTE_CHROME")
        b = await p.chromium.launch(args=ARGS, **({"executable_path": exe} if exe else {}))
        c, pg = await page(b, base)
        await pg.evaluate("document.querySelector('#eEx').click()")
        await pg.wait_for_timeout(1500)
        await pg.add_script_tag(content=JS)

        check(await pg.locator("#zstark").count() == 1, "botão do Modo Stark aparece ao lado do zoom")
        check((await pg.evaluate("menteAPI.view()"))["count"] > 3, "mente de exemplo carregada")
        await pg.evaluate("menteAPI.noSpin()")

        # Mão aberta: só move o cursor.
        await run(pg, shapes, [[["open", .5, .5, "Right"]]] * 6)
        st = await pg.evaluate("menteStark.state()")
        check(st["cur"] is not None and not st["pinch"], "mão aberta mostra o cursor sem pinça")

        # Pinça e arraste para a direita: gira o cérebro.
        ry0 = (await pg.evaluate("menteAPI.view()"))["ryT"]
        fr = [[["pinch", .5, .5, "Right"]]] + [[["pinch", .5 - i * .02, .5, "Right"]] for i in range(1, 12)]
        await run(pg, shapes, fr)
        st = await pg.evaluate("menteStark.state()")
        ry1 = (await pg.evaluate("menteAPI.view()"))["ryT"]
        check(st["mode"] == "Girando" and abs(ry1 - ry0) > .3, f"pinça e arraste gira o cérebro ({ry0:.2f} → {ry1:.2f})")
        await run(pg, shapes, [[["open", .28, .5, "Right"]]] * 2)
        check((await pg.evaluate("menteAPI.view()"))["sel"] is None, "soltar depois de arrastar não abre projeto")

        # Duas pinças se afastando: aproxima (zoom).
        d0 = (await pg.evaluate("menteAPI.view()"))["dT"]
        fr = [[["pinch", .45 - i * .02, .5, "Right"], ["pinch", .55 + i * .02, .5, "Left"]] for i in range(8)]
        await run(pg, shapes, fr)
        d1 = (await pg.evaluate("menteAPI.view()"))["dT"]
        check(d1 < d0 * .85, f"duas pinças se afastando aproximam ({d0:.2f} → {d1:.2f})")
        await run(pg, shapes, [[["open", .5, .5, "Right"]]] * 3)

        # Pinça rápida em cima de um neurônio: abre o projeto.
        await pg.wait_for_timeout(900)
        tgt = await pg.evaluate("""(() => { const r = menteAPI.area();
          const t = menteAPI.targets().find(o => o.x > r.width * .2 && o.x < r.width * .8 && o.y > r.height * .2 && o.y < r.height * .8);
          return t ? { id: t.id, n: toNorm(t.x, t.y) } : null })()""")
        check(tgt is not None, "achou um neurônio visível para testar")
        if tgt:
            x, y = tgt["n"]
            await run(pg, shapes, [[["open", x, y, "Right"]]] * 14 + [[["pinch", x, y, "Right"]]] * 3 + [[["open", x, y, "Right"]]] * 2)
            sel = (await pg.evaluate("menteAPI.view()"))["sel"]
            check(sel == tgt["id"], f"pinça rápida abre o projeto apontado ({sel})")

        # Punho fechado segurado: volta à visão geral.
        await run(pg, shapes, [[["fist", .5, .5, "Right"]]] * 26)
        check((await pg.evaluate("menteAPI.view()"))["sel"] is None, "punho fechado volta à visão geral")
        await run(pg, shapes, [[["open", .5, .5, "Right"]]] * 3)

        await pg.screenshot(path="/tmp/stark-cerebro.png")

        # Rede de ideias: pinça no vazio e arraste move a rede.
        await pg.evaluate("document.querySelector('[data-vm=rede]').click()")
        await pg.wait_for_timeout(2600)
        check((await pg.evaluate("menteAPI.view()"))["mode"] == "rede", "trocou para a rede de ideias")
        empty = await pg.evaluate("""(() => { const r = menteAPI.area();
          for (let y = .15; y < .9; y += .05) for (let x = .15; x < .9; x += .05) { const px = x * r.width, py = y * r.height; if (menteAPI.empty(px, py)) return toNorm(px, py); }
          return null })()""")
        if empty:
            x, y = empty
            nx0 = (await pg.evaluate("menteAPI.view()"))["nx"]
            fr = [[["open", x, y, "Right"]]] * 10 + [[["pinch", x - i * .015, y, "Right"]] for i in range(12)] + [[["open", x - .18, y, "Right"]]] * 2
            await run(pg, shapes, fr)
            nx1 = (await pg.evaluate("menteAPI.view()"))["nx"]
            check(abs(nx1 - nx0) > 40, f"pinça e arraste move a rede ({nx0:.0f} → {nx1:.0f})")
        await pg.wait_for_timeout(300)
        await run(pg, shapes, [[["open", .4, .45, "Right"]]] * 4)
        await pg.screenshot(path="/tmp/stark-rede.png")

        check(not pg.errs, "sem erros de JavaScript" + (f": {pg.errs}" if pg.errs else ""))
        await c.close()

        # Inglês.
        c, pg = await page(b, base, lang="en")
        t = await pg.get_attribute("#zstark", "title")
        check(t == "Stark mode: control with your hands", f"botão traduzido no inglês ({t})")
        await c.close()
        await b.close()
    srv.shutdown()
    print("\n" + ("Tudo certo." if not FAILS else f"{len(FAILS)} falha(s)."))
    sys.exit(1 if FAILS else 0)


if __name__ == "__main__":
    asyncio.run(main())
