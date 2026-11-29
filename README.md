# Mente

Criado por **Cleverson Sousa Silva**.

Todos os seus projetos num só cérebro. Cada projeto vira um neurônio, e dá para ver a mente como cérebro, sistema nervoso ou rede de ideias. Grátis, sem conta e sem servidor: os dados ficam no navegador de quem usa.

## Arquivos

- `index.html`: página de apresentação
- `app.html`: o app (estrutura da página)
- `app.css`: visual do app
- `app.js`: lógica do app (Three.js/WebGL para o cérebro, Canvas 2D para a rede)
- `manifest.webmanifest` e ícones: instalar como app no celular
- `tests/smoke.py`: testes automáticos dos fluxos principais
- `tools/stamp.py`: atualiza a versão de `app.css` e `app.js` no `app.html`

## Publicação

O GitHub Pages publica a branch `main`. Depois de mudar `app.css` ou `app.js`, rode `python tools/stamp.py` antes do commit, para o navegador baixar a versão nova.

## Testes

A cada push, o GitHub Actions roda `tests/smoke.py`. Para rodar na sua máquina:

```
pip install playwright
python -m playwright install chromium
python tests/smoke.py
```

## Dados

Tudo fica no navegador (localStorage, com cópia no IndexedDB). Quem quiser pode entrar na nuvem em Ajustes > Nuvem: o login é por link no e-mail (Supabase) e a mente sincroniza entre aparelhos, com as últimas 30 versões guardadas. Cada pessoa só acessa os próprios dados (Row Level Security). Sem login, o backup em arquivo continua funcionando.

`tests/cloud.py` testa a sincronização com um Supabase simulado.
