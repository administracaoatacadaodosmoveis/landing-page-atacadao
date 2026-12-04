# Site Atacadão dos Móveis — Contexto do Projeto

Este é o repositório do site institucional do **Atacadão dos Móveis**, uma loja de
móveis (atacado/varejo) com venda B2C focada em loja física. O site está no ar em:

- **https://www.redeatacadaodosmoveis.com.br/** (e também sem o "www")

## O que é este site

Uma landing page institucional que lista as lojas físicas da rede, os setores de
cada loja (Vendas, Montagem, Financeiro etc.) e os contatos de cada setor
(WhatsApp, e-mail, telefone). Também mostra horário de funcionamento (com badge
aberto/fechado em tempo real) e o Televendas em destaque.

Conteúdo planejado originalmente a partir de um plano gerado no "ARKOM Genesis"
(solução 405) — ver histórico do projeto se precisar do plano original.

## Identidade visual

- Tema escuro: fundo `#0b0b0c`
- Cor de destaque amarela: `#ffc82c`
- **Sem azul** (decisão do dono): o azul `#3b82f6` foi retirado do site inteiro;
  a identidade agora é preto + amarelo + branco, igual à logo (ATACADÃO e
  MÓVEIS em branco, DOS em amarelo).
- Fonte de títulos/destaque: **Archivo Black**
- Fonte de texto: **Inter**

Mantenha essa paleta e tipografia em qualquer remodelação, a menos que o dono do
projeto peça explicitamente para mudar a identidade visual.

## Estrutura de arquivos

- `index.html` — página única (HTML/CSS/JS), sem build step, sem dependências
  externas além de fontes do Google Fonts. Lê os dados via `fetch` dos arquivos
  em `data/`. Seções: menu no topo → hero (título com palavra que troca, painel Televendas) →
  faixa amarela de categorias (clicável, leva ao ambiente) →
  Explore os ambientes (cenas SVG interativas Sala/Quarto/Cozinha & Jantar com
  pontos clicáveis que abrem o WhatsApp do Televendas com mensagem pronta;
  textos em `var AMBIENTES`) → Nossas lojas → Atendimento ("Setores do
  Atacadão": lista compacta que abre ao tocar, com botão Copiar e-mail; sem
  SAC e sem Televendas, que já está no topo) → Siga no Instagram → rodapé. Botão
  flutuante de WhatsApp no computador e barra de ações fixa embaixo no
  celular (≤760px); tour automático nos ambientes, deslizar para trocar de
  ambiente, barra de progresso e animações ao rolar (desligadas com "reduzir movimento"). As cenas
  são ilustrações de propósito: sem fotos reais dos produtos, não usar fotos de
  banco de imagens nem inventar preços/modelos. Se o dono mandar fotos reais,
  elas podem substituir as ilustrações.
  O horário do selo "Aberto/Fechado agora" fica em `var HORARIO` (hora de
  Brasília).
- `mandamentos.html` — página "Os 10 Mandamentos do Crescimento" (cultura interna,
  pública por decisão do dono), com link "Mandamentos" no menu do topo e
  "Nossos 10 Mandamentos" no rodapé; textos em `var MANDAMENTOS`. O PDF original
  fica em `assets/10-mandamentos.pdf` (botão "Baixar em PDF").
- Montagem: as equipes de montagem são **terceirizadas** (parceiras), não
  próprias — nunca escrever "equipe própria" no site.
- `data/lojas.json` — lojas físicas: endereço, e-mail da loja, horário,
  Instagram (string ou lista). Dados reais: Alvorada (nome no site "Atacadão dos Móveis — Alvorada"; o Instagram continua @atacadaodosmoveis_original) e Partenon
  (Av. Bento Gonçalves — a antiga "Bento" é a mesma loja, por isso tem os dois
  Instagrams). A loja de Taquara NÃO deve aparecer no site (decisão do dono).
- `data/televendas.json` — os 3 números centrais do Televendas (atendem todas as
  lojas; ambos com WhatsApp).
- `data/setores.json` — setores centrais da empresa (os setores NÃO são por
  loja). E-mails vieram da planilha "Contatos por Setor" e as descrições do doc
  "Estrutura da Empresa" (Claude Artifacts do dono).
- `assets/` — logo oficial (`logo.webp`, recortada em círculo a partir da
  imagem enviada pelo dono), `logo-180.png` (ícone de celular) e
  `favicon.png`. A logo aparece no menu, no rodapé e grande no topo da página
  (`#brand`: inclina com o mouse, anel girando, gira e solta faíscas ao tocar).
- Contador de visitas e cliques: **GoatCounter** (sem cookies), painel em
  `https://atacadaodosmoveis.goatcounter.com` (conta do dono). O script fica no
  fim de `index.html` e `mandamentos.html`; `assets/contador.js` registra cliques
  como eventos `clique-<tipo>/<onde>` (whatsapp, ligar, email, copiar-email,
  como-chegar, instagram-<perfil>, abrir-mandamentos, baixar-pdf-mandamentos).
  Não conta visitas em localhost.
- `CNAME` — contém `www.redeatacadaodosmoveis.com.br`, necessário para o GitHub
  Pages reconhecer o domínio customizado. Não apague nem renomeie este arquivo.
- `README.md` — instruções rápidas de edição para o dono do negócio (não
  técnico).

## Hospedagem e domínio (já configurado, não repetir)

- Hospedado via **GitHub Pages** (grátis), branch `main`, pasta raiz.
- Domínio comprado e gerenciado na **UOL Host** (painel DNS em
  `meupainelhost.uol.com.br`). DNS já configurado:
  - `www.redeatacadaodosmoveis.com.br` → CNAME → `administracaoatacadaodosmoveis.github.io`
  - `redeatacadaodosmoveis.com.br` (raiz/apex) → 4 registros A → IPs fixos do
    GitHub Pages (`185.199.108.153`, `.109.153`, `.110.153`, `.111.153`)
- Deploy: qualquer `git push` na branch `main` atualiza o site ao vivo em
  poucos minutos — não existe pipeline de build/CI, é publicação direta de
  arquivos estáticos.
- HTTPS: o GitHub emite o certificado automaticamente depois que valida o DNS;
  pode levar de minutos a algumas horas após qualquer mudança de DNS. Verificar
  em Settings → Pages do repositório no GitHub se precisar confirmar o status.

## Pendências conhecidas

1. **SAC fora da página inicial** (decisão do dono): o SAC não aparece no
   site (o registro `sac` continua em `data/setores.json`, mas é filtrado no
   `renderSetores`). Se voltar, é só por e-mail: nada de telefone/WhatsApp.
   Também não mostrar a quantidade de lojas físicas no site.
   O dono achou o site com informação demais: evitar repetir blocos (o
   Televendas fica só no painel do topo + botão/barra de WhatsApp) e não
   recolocar busca/filtro de lojas nem números de destaque no topo.
2. Existe também uma versão separada publicada como **Claude Artifact** (fora
   deste repositório) com edição ao vivo via banco de dados embutido — ela NÃO
   está conectada a este site real; foi um protótipo de autoatendimento de
   edição. Se o dono do negócio quiser esse tipo de edição em tempo real aqui
   no site real, será necessário repensar a arquitetura (ex: um backend
   simples ou um serviço de dados), já que GitHub Pages é hospedagem 100%
   estática.

## Como trabalhar neste projeto

- Para ver uma prévia local antes de publicar: rode um servidor estático
  simples na raiz do projeto (ex: `python3 -m http.server 8000`) e abra
  `http://localhost:8000/` no navegador — não precisa de build nem de
  instalação de pacotes.
- Mudanças de conteúdo (lojas/setores/contatos) → editar apenas
  `data/lojas.json`.
- Mudanças visuais/estruturais (layout, cores, seções, textos fixos) → editar
  `index.html`.
- Depois de qualquer mudança aprovada pelo dono do negócio, faça commit e push
  para `main` — isso já publica a mudança no site ao vivo.
- Preserve a identidade visual (cores/fontes acima) a menos que peçam o
  contrário explicitamente.
