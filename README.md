# alô virginia

Página rosa, em tom de paródia de influenciadora, que mostra e copia a hora de agora no seu país e no país onde você está:

```
🇧🇷15:04
🇵🇹18:04
```

- Detecta o país atual pelo fuso do aparelho. Também dá para escolher na lista.
- Lembra o seu país de origem e o idioma no próprio navegador.
- Funciona em português, inglês e espanhol.
- Em países com mais de um fuso, usa um só, o primeiro da lista em `zones.js`. No Brasil, é o de Brasília.

## Como rodar

Precisa do [mise](https://mise.jdx.dev/), que instala o Node e o Python usados aqui.

```sh
mise install
mise run serve   # abre em http://127.0.0.1:8123/
mise run check   # confere os fusos e o texto copiado
```

Não há etapa de build: é HTML, CSS e JavaScript puros.

## Arquivos

| Arquivo | O que tem |
|---|---|
| `index.html` | Página, estilo e textos nos três idiomas |
| `zones.js` | Países, fusos e montagem do texto |
| `check.mjs` | Teste dos fusos e do texto |
| `flags.woff2`, `fredoka.woff2` | Fontes |

## Créditos

- `flags.woff2` é a fonte [Twemoji Country Flags](https://github.com/talkjs/country-flag-emoji-polyfill) 0.1.10, sem alterações. Desenhos do [Twemoji](https://github.com/twitter/twemoji), licença [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
- `fredoka.woff2` é a fonte Fredoka, recorte latino do pacote [@fontsource-variable/fredoka](https://www.npmjs.com/package/@fontsource-variable/fredoka) 5.3.1, licença [OFL-1.1](https://openfontlicense.org/).
