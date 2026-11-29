# Landing Page — Atacadão dos Móveis

Página pública com as lojas, o Televendas, o SAC e os setores do Atacadão dos Móveis, publicada em `www.redeatacadaodosmoveis.com.br` via GitHub Pages.

## Como atualizar o conteúdo

Não precisa mexer no `index.html`. Cada assunto tem o seu arquivo na pasta `data/`:

### [`data/lojas.json`](data/lojas.json) — lojas físicas

- `nome`, `cidade`, `bairro` (opcional), `endereco`, `email`
- `horario`: lista de linhas, ex: `["Seg a Sex · 9h às 19h", "Sáb · 9h às 18h"]`
- `instagram`: um perfil (`"atacadaodosmoveis_original"`) ou uma lista de perfis (`["perfil1", "perfil2"]`), sem o `@`
- `ordem`: posição da loja na página
- Endereço ainda não definido: deixe `"endereco": ""` (aparece "Endereço em breve")

### [`data/televendas.json`](data/televendas.json) — números do Televendas (painel do topo)

- `nome`, `exibir` (como o número aparece, ex: `(51) 98058-2000`), `whatsapp` (só números, com 55 + DDD), `tel` (ex: `+5551980582000`)

### [`data/setores.json`](data/setores.json) — aba "Setores do Atacadão" e aba "SAC"

- `nome`, `descricao`, `email`
- Opcionais: `whatsapp` e `tel` (aparecem como botões). No SAC (`"id": "sac"`), um `whatsapp` também aparece na aba SAC.

### Textos da seção "Explore os ambientes"

Ficam no `index.html`, em `var AMBIENTES = {...}`: cada item tem `titulo`, `texto` e a posição do ponto (`x`, `y` em %).

### Horário do selo "Aberto/Fechado agora"

Fica no `index.html`, na linha `var HORARIO = {...}` (dia 0 = domingo … 6 = sábado, `[abre, fecha]` em horas, hora de Brasília).

Depois de editar e enviar (`git push`) para a branch `main`, o site atualiza sozinho em alguns minutos.

## Publicação

O site é servido pelo GitHub Pages a partir da branch `main` (pasta raiz). O arquivo `CNAME` mantém o domínio customizado configurado.
