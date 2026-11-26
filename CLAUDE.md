# Site Atacadão dos Móveis — Contexto do Projeto

Este é o repositório do site institucional do **Atacadão dos Móveis**, uma loja de
móveis (atacado/varejo) com venda B2C focada em loja física. O site está no ar em:

- **https://www.redeatacadaodosmoveis.com.br/** (e também sem o "www")

## O que é este site

Uma landing page institucional que lista as lojas físicas da rede, os setores de
cada loja (Vendas, Montagem, Financeiro, SAC) e os contatos de cada setor
(WhatsApp, e-mail, telefone). Também mostra horário de funcionamento (com badge
aberto/fechado em tempo real), busca e filtro por cidade.

Conteúdo planejado originalmente a partir de um plano gerado no "ARKOM Genesis"
(solução 405) — ver histórico do projeto se precisar do plano original.

## Identidade visual

- Tema escuro: fundo `#0b0b0c`
- Cor de destaque amarela: `#ffc82c`
- Cor de destaque azul: `#3b82f6`
- Fonte de títulos/destaque: **Archivo Black**
- Fonte de texto: **Inter**

Mantenha essa paleta e tipografia em qualquer remodelação, a menos que o dono do
projeto peça explicitamente para mudar a identidade visual.

## Estrutura de arquivos

- `index.html` — página única (HTML/CSS/JS), sem build step, sem dependências
  externas além de fontes do Google Fonts. Lê os dados via
  `fetch('data/lojas.json')`.
- `data/lojas.json` — conteúdo editável: lojas, setores e contatos. **Este é o
  arquivo que o dono do negócio deve editar para atualizar informações reais**
  (endereços, telefones, e-mails, horários). Hoje contém dados de placeholder
  (3 lojas: original, bento, partenon) que ainda precisam ser substituídos pelos
  dados reais.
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

1. **Dados reais das lojas**: `data/lojas.json` ainda tem dados fictícios
   claramente marcados com `[confirmar ...]`. Pedir ao dono do negócio os dados
   reais (endereços, telefones, e-mails, horários) antes de considerar o
   conteúdo "pronto para produção".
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
