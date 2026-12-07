# Portfólio jornalístico de Luis Fernando Bruni

Site estático em HTML5, CSS3 e JavaScript. Para visualizar, abra `index.html` no navegador. O layout se adapta a três colunas em telas grandes, duas em tablets e uma em celulares.

## Atualizar o contato

Na seção `contato` de `index.html`, preencha o atributo `data-email` com o endereço profissional. O endereço aparece na página e habilita o botão **Enviar e-mail**. Atualize o `href` do link do LinkedIn caso mude de perfil.

## Adicionar um trabalho

Duplique um bloco `article.card` dentro de `.work-grid` em `index.html`. Atualize a categoria, título, descrição e URL, mantendo `target="_blank"` e `rel="noopener noreferrer"`. Use IDs únicos no título e no link, e faça o `aria-labelledby` do link apontar para os novos IDs e para `nova-aba`.

Salve a capa original em `assets/images/` e atualize `src`, `alt`, `width` e `height` com o nome, descrição e dimensões originais do arquivo. O CSS dimensiona as capas em 16:9. Se houver uma imagem, mantenha o aviso `.placeholder` com `hidden` logo antes dela. Sem uma capa disponível, remova o `img` e deixe o aviso visível. A miniatura de Jogada da Semana é a do próprio vídeo no YouTube.

## Publicar no GitHub Pages pelo Mac

1. No Finder, dê dois cliques em `portfolio-luis-fernando-bruni.zip` e abra a pasta extraída.
2. No GitHub, abra o repositório que vai hospedar o site. Se ainda não tiver um, crie um repositório público.
3. Na aba **Code**, clique em **Add file → Upload files**. Arraste do Finder os itens `index.html`, `style.css`, `script.js`, `README.md` e a pasta `assets`. Inclua também o arquivo `.nojekyll`, que aparece no Finder ao pressionar **Command + Shift + .**. Envie o conteúdo extraído para que `index.html` fique na raiz do repositório e `assets/images/` preserve a estrutura das capas.
4. Clique em **Commit changes**. Em **Settings → Pages**, selecione **Deploy from a branch**, a branch onde salvou os arquivos (geralmente `main`) e **/ (root)**. Clique em **Save**.
5. Quando a publicação terminar, abra o link em **Settings → Pages**.

O site funciona diretamente com os arquivos do ZIP. Os caminhos das capas, do CSS e do JavaScript são relativos à pasta do site.

[Documentação do GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## Atualizar pelo Terminal do Mac

Use o endereço HTTPS que aparece em **Code** no repositório publicado. Substitua `USUARIO/REPOSITORIO` pelos dados desse repositório. Os comandos clonam o repositório existente e atualizam apenas os arquivos do site na raiz.

```sh
git clone https://github.com/USUARIO/REPOSITORIO.git ~/portfolio-github
cd ~/portfolio-github
unzip -o ~/Desktop/Portifolio/portfolio-luis-fernando-bruni.zip
git add -- .nojekyll index.html style.css script.js README.md assets/images/
git status --short
git commit -m "Atualiza arquivos do portfolio para GitHub Pages"
git push
```

Confira que **Settings → Pages** aponta para a branch que recebeu o commit e para **/ (root)**. Na aba **Code** dessa branch, `index.html`, `style.css`, `script.js` e `assets/` devem aparecer juntos na raiz, com as nove capas dentro de `assets/images/`.
