# Portfólio jornalístico de Luis Fernando Bruni

Site estático em HTML5, CSS3 e JavaScript. Para visualizar, abra `index.html` no navegador. O layout se adapta a três colunas em telas grandes, duas em tablets e uma em celulares.

## Atualizar o contato

Na seção `contato` de `index.html`, preencha o atributo `data-email` com o endereço profissional. O endereço aparece na página e habilita o botão **Enviar e-mail**. Atualize o `href` do link do LinkedIn caso mude de perfil.

## Adicionar um trabalho

Duplique um bloco `article.card` dentro de `.work-grid` em `index.html`. Atualize a categoria, título, descrição e URL, mantendo `target="_blank"` e `rel="noopener noreferrer"`. Use IDs únicos no título e no link, e faça o `aria-labelledby` do link apontar para os novos IDs e para `nova-aba`.

Salve a capa original em `assets/images/` e atualize `src`, `alt`, `width` e `height` com o nome, descrição e dimensões originais do arquivo. O CSS dimensiona as capas em 16:9. Se houver uma imagem, mantenha o aviso `.placeholder` com `hidden` logo antes dela. Sem uma capa disponível, remova o `img` e deixe o aviso visível. A miniatura de Jogada da Semana é a do próprio vídeo no YouTube.

## Publicar no GitHub Pages

1. Adicione os arquivos e a pasta `assets/` à raiz do repositório no GitHub.
2. Em **Settings → Pages**, selecione **Deploy from a branch**.
3. Selecione a branch com os arquivos, como `main`, escolha **/ (root)** e salve.
4. Depois da publicação, abra o endereço exibido em **Settings → Pages**.

[Documentação do GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
