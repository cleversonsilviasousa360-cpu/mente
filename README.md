# Mente

Criado por **Cleverson Sousa Silva**.

Todos os seus projetos num só cérebro. Cada projeto vira um neurônio, e dá para ver a mente como cérebro, sistema nervoso ou rede de ideias. Grátis, sem conta e sem servidor: os dados ficam no navegador de quem usa.

## Arquivos

- `index.html`: página de apresentação
- `app.html`: o app (estrutura da página)
- `app.css`: visual do app
- `app.js`: lógica do app (Three.js/WebGL para o cérebro, Canvas 2D para a rede)
- `stark.js`: Modo Stark, controle por gestos das mãos pela webcam (MediaPipe, roda no aparelho)
- `manifest.webmanifest` e ícones: instalar como app no celular
- `tests/smoke.py`: testes automáticos dos fluxos principais
- `tests/stark.py`: testes do Modo Stark com mãos simuladas (sem câmera)
- `tools/stamp.py`: atualiza a versão de `app.css`, `app.js` e `stark.js` no `app.html`

## Publicação

O GitHub Pages publica a branch `main`. Depois de mudar `app.css`, `app.js` ou `stark.js`, rode `python tools/stamp.py` antes do commit, para o navegador baixar a versão nova.

## Testes

A cada push, o GitHub Actions roda `tests/smoke.py`. Para rodar na sua máquina:

```
pip install playwright
python -m playwright install chromium
python tests/smoke.py
```

## Modo Stark

O botão da mão, ao lado do zoom, liga a câmera e deixa controlar a mente com gestos, como um holograma:

- **Pinça e arraste**: gira o cérebro, ou move a rede de ideias. Na rede, uma pinça em cima de um ponto puxa o ponto.
- **Pinça rápida**: abre o projeto apontado.
- **Duas pinças** (uma em cada mão): afastar as mãos aproxima, juntar afasta.
- **Punho fechado** por meio segundo: volta à visão geral.
- **Mãos abertas se afastando** (na visão Sistema nervoso): desmonta o corpo em peças, uma por área, cada uma com o nome. Pinça numa peça e arraste para puxá-la; ao soltar, ela volta ao lugar. Juntar as mãos monta o corpo de novo.

- **Mão aberta mais perto ou mais longe da câmera**: zoom no cérebro e na rede; no sistema nervoso, desmonta ou monta o corpo.

O botão **1 mão / 2 mãos** na caixinha da câmera escolhe quantas mãos ler. Duas é o padrão; uma é bem mais rápida em aparelhos mais lentos, e os gestos de uma mão cobrem tudo. O Modo Stark também escolhe entre placa de vídeo e processador, o que for mais rápido no aparelho.

Soltar a pinça no meio de um movimento rápido deixa o cérebro girando com embalo. A caixinha da câmera mostra quantos quadros por segundo estão sendo lidos.

A detecção das mãos (MediaPipe) é baixada só quando o modo é ligado e roda no aparelho. Nenhuma imagem sai dele. Funciona melhor no computador, com boa luz e a mão a uns 50 cm da câmera.

## Dados

Tudo fica no navegador (localStorage, com cópia no IndexedDB). Quem quiser pode entrar na nuvem em Ajustes > Nuvem: o login é por link no e-mail (Supabase) e a mente sincroniza entre aparelhos, com as últimas 30 versões guardadas. Cada pessoa só acessa os próprios dados (Row Level Security). Sem login, o backup em arquivo continua funcionando.

`tests/cloud.py` testa a sincronização com um Supabase simulado.

## Corpo Holo (anatomia/)

Protótipo à parte: atlas 3D de anatomia para aulas, que se desmonta em camadas com mouse, toque ou com as mãos (reaproveita o `stark.js`). Abre em `anatomia/`. Modelos do Z-Anatomy/BodyParts3D, licença CC BY-SA 4.0 — veja `anatomia/LEIAME.md`.
