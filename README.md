# Portfólio profissional — currículo dinâmico

Site estático desenvolvido com HTML5, CSS3 e JavaScript puro. Pronto para hospedagem no **GitHub Pages**.

## Estrutura

```text
portfolio-curriculo/
├── index.html
├── styles.css
├── app.js
├── data.json
└── README.md
```

## Como visualizar localmente

O site carrega `data.json` usando `fetch()`. Por isso, abra-o por um servidor local, em vez de clicar duas vezes no `index.html`.

Com Python instalado:

```bash
python -m http.server 8000
```

Acesse `http://localhost:8000`.

Também é possível usar a extensão **Live Server** do Visual Studio Code.

## Como editar o currículo

1. Abra o site no navegador.
2. Clique em **Área administrativa**, no rodapé.
3. Preencha os campos e clique em **Salvar alterações**.
4. As alterações ficam armazenadas no `localStorage` daquele navegador.
5. Clique em **Exportar JSON** para baixar uma cópia dos dados.

### Como publicar as alterações para todos os visitantes

O `localStorage` é individual de cada navegador e não altera os arquivos hospedados. Para atualizar o conteúdo público:

1. Faça as alterações no painel administrativo.
2. Clique em **Exportar JSON**.
3. Renomeie o arquivo baixado para `data.json`.
4. Substitua o `data.json` do repositório pelo arquivo exportado.
5. Faça commit e push para o GitHub.

O site público carregará os novos dados de `data.json`.

## Formato dos campos com múltiplos registros

No painel administrativo, mantenha um registro por linha:

- **Competências:** `Categoria | item 1, item 2, item 3`
- **Experiência:** `Cargo | Instituição | Período | Descrição`
- **Formação:** `Curso | Instituição | Ano/período | Detalhe`
- **Projetos:** `Nome | Tecnologias | Descrição | URL`

Use `|` como separador. Evite inserir esse caractere dentro dos próprios campos.

## Publicar no GitHub Pages

1. Crie um repositório no GitHub, por exemplo `meu-portfolio`.
2. Envie os arquivos desta pasta para a raiz do repositório.
3. No GitHub, abra **Settings → Pages**.
4. Em **Build and deployment**, escolha **Deploy from a branch**.
5. Selecione a branch `main` e a pasta `/ (root)`.
6. Salve. Aguarde a publicação e acesse a URL informada pelo GitHub Pages.

Se o repositório for `usuario.github.io`, o endereço será `https://usuario.github.io/`. Para outros nomes, normalmente será `https://usuario.github.io/nome-do-repositorio/`.

## Segurança e privacidade

Este projeto é estático. O painel administrativo não possui login real nem controle de acesso no servidor. Não coloque senhas, documentos pessoais, endereço residencial ou outros dados sensíveis nos campos.

A senha em JavaScript não seria uma proteção real: os arquivos e o código enviados ao GitHub Pages são públicos. Para administração protegida, múltiplos usuários ou edição remota, integre um backend com autenticação e banco de dados (por exemplo, Supabase ou Firebase) e aplique regras de autorização.

## Acessibilidade e responsividade

- Estrutura semântica e regiões identificadas.
- Link para pular ao conteúdo.
- Navegação por teclado e foco visível.
- Rótulos associados aos campos.
- Mensagens de estado acessíveis.
- Contraste, layout adaptável e suporte a `prefers-reduced-motion`.
- Impressão otimizada para salvar como PDF.

## Personalização visual

Edite as variáveis CSS no início de `styles.css` para ajustar cores, bordas e identidade visual.
