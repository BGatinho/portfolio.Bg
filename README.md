# Portfólio Breno Gatinho

Site pessoal com projetos de robótica e IoT, mundiais, prêmios, trajetória e contato.
Feito só com HTML, CSS e JavaScript. Não precisa instalar nada: abra o `index.html` no navegador.

## Pastas

| Arquivo | O que tem |
| --- | --- |
| `index.html` | Todos os textos do site |
| `css/estilo.css` | Cores, letras, tamanhos e ajustes para celular |
| `js/script.js` | Projetos que passam para o lado e botão de copiar e-mail |
| `img/` | Fotos dos projetos, foto da abertura, ícone e prévia do link |

## Colocar no ar com o GitHub Pages

1. No GitHub, clique em **New repository**. No nome, escreva `seu-usuario.github.io` (troque pelo seu usuário), deixe **Public** e crie.
2. Na página do repositório vazio, clique em **uploading an existing file**.
3. Arraste tudo o que está dentro desta pasta: `index.html`, `README.md` e as pastas `css`, `js` e `img`. Clique em **Commit changes**.
4. Vá em **Settings**, depois **Pages**. Em **Branch**, escolha `main` e `/ (root)` e clique em **Save**.
5. Espere alguns minutos e abra `https://seu-usuario.github.io`.

## Atualizar o site depois

Pode mudar quantas vezes quiser. O endereço continua o mesmo.

**Mudar um texto**

1. No repositório, abra o `index.html` e clique no lápis (**Edit this file**).
2. Mude o texto e clique em **Commit changes**.

**Trocar uma imagem ou enviar arquivos mudados no computador**

1. No repositório, abra a pasta onde o arquivo fica. As imagens ficam em `img`.
2. Clique em **Add file**, depois **Upload files**, e arraste o arquivo novo com o mesmo nome do antigo.
3. Clique em **Commit changes**.

Espere alguns minutos e atualize a página com **Ctrl + F5**.
O que você muda só no computador não vai para o ar sozinho: precisa enviar.

## Prévia do link no WhatsApp

Para a imagem aparecer quando você mandar o link, troque no `index.html` a linha do `og:image` pelo endereço completo:

```html
<meta property="og:image" content="https://seu-usuario.github.io/img/capa.jpg">
```

## Mudanças comuns

- **Trocar um texto:** procure o texto no `index.html` e edite.
- **Trocar a foto da abertura:** troque `img/foto.webp` por outra com fundo transparente e o mesmo nome.
- **Novo projeto:** copie um bloco `<li>…</li>` dentro de `<ul id="trilho">` e mude a imagem, o número e os textos.
- **Mudar as cores:** estão no começo do `css/estilo.css`.
