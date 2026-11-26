# Landing Page — Atacadão dos Móveis

Página pública com as lojas, setores e contatos do Atacadão dos Móveis, publicada em `www.redeatacadaodosmoveis.com.br` via GitHub Pages.

## Como atualizar o conteúdo (lojas, setores, contatos)

Edite o arquivo [`data/lojas.json`](data/lojas.json) — não precisa mexer no `index.html`. Cada loja tem:

- `nome`, `cidade`, `endereco`, `horario`
- `setores`: lista de setores, cada um com `nome`, `whatsapp` (só números, com DDI, ex: `5551999998888`), `email` e `tel` (ex: `+5551999998888`)

Depois de editar e enviar (`git push`) para a branch `main`, o site atualiza sozinho em alguns minutos.

## Publicação

O site é servido pelo GitHub Pages a partir da branch `main` (pasta raiz). O arquivo `CNAME` mantém o domínio customizado configurado.
