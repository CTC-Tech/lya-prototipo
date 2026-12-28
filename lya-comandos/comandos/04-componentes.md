# Comando 04 de 48 · Componentes base

Leia `lya-comandos/00-REGRAS.md`. Ajuste ou crie os componentes que todas as telas usam, partindo dos que já existem no projeto.

| Componente | Como é |
|---|---|
| Botão principal | --btn sólido, texto branco, sombra leve que cresce no hover. Um por tela. |
| Botão secundário | Fundo branco com contorno fino --line; no hover o contorno escurece para --muted. |
| Botão de texto | Sem fundo, texto --navy. |
| Botão de excluir | Na confirmação, texto e contorno --danger sobre fundo branco. |
| Botão pequeno em tabela | Fundo --navy-tint, texto --navy, sem borda. |
| Campo e select | Cinza sem borda. No foco: contorno --btn e anel de 3 px --navy-tint. O select abre um popover próprio; nos filtros, "Todos…" sempre na lista. |
| Interruptor | Trilho de 20 px de altura, --btn quando ligado. |
| Tabela compacta | Linha de 30 a 44 px conforme a tela, 10 por página, sem rolagem, uma linha por registro. |
| Abas | Só texto, sublinhado azul na ativa. A aba com erro ganha um ponto. |
| Paginação | Por página (10, 25, 50), intervalo e páginas; 56 px de altura; página atual em --btn. |
| Janela | Raio 16, margem interna 22, fundo escurecido rgba(13,27,42,.4). |
| Painel lateral | 560 px, altura inteira, à direita. |
| Toast | Rodapé ao centro, 300 a 520 px, raio 12, título e detalhe. |
| Faixa de aviso | Fundo suave (--warn-tint, por exemplo), raio 10, 13 px. Uma por tela. |
| Foco pelo teclado | Contorno de 2 px --teal (#00A3B4) com 2 px de afastamento; no menu lateral, --btn. |
| Desativado | Opacidade 0,55 e cursor de bloqueado; o motivo aparece ao lado ou na dica. |

- A lista padrão é um componente só: título, abas, filtros numa linha, tabela de 10 linhas e paginação. Quinze telas usam esse padrão.
- O select abre um popover próprio; nos filtros há sempre "Todos…" no topo.
- Janela e painel lateral prendem o foco, fecham com Esc e devolvem o foco a quem abriu.
- Exemplos em `lya-comandos/fotos/`: `smartapps.webp` (lista), `usuario-dados.webp` (formulário), `d-excluir.webp` (confirmação), `d-chamado-det.webp` (painel lateral).

Pronto quando: a página de amostra mostra cada componente em repouso, hover, foco, desativado e erro, e cada um tem teste automático.
