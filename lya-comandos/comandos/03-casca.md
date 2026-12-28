# Comando 03 de 48 · Menu, área de conteúdo, avisos e instalar o app

Leia `lya-comandos/00-REGRAS.md`. Construa a moldura que todas as telas usam.

Fotos em `lya-comandos/fotos/`: `f-menu.webp`, `f-notif.webp`, `f-faixa.webp`, `f-passos.webp`, `d-app.webp`, `d-nw.webp`.

Localize no projeto o layout principal, o menu, o perfil do usuário, as notificações, o aviso rápido e o carrossel de novidades.

- Menu de 68 px, recolhido por padrão. Margens do conteúdo: 24 em cima, 16 à direita, 40 embaixo, 24 à esquerda. Em telas mais largas, o conteúdo para em 1440 px.
- **Menu aberto:** O menu começa recolhido, com 68 px. O botão do rodapé abre com os nomes e os grupos; a escolha fica guardada no navegador.
- **Notificações:** Sino no rodapé do menu, com contador. Abre uma lista flutuante; clicar leva à tela do assunto.
- **Faixa de aviso:** Faixa no topo, no máximo uma por vez, a mais grave primeiro. Some no atendimento, no relatório e no login. Quem escreve os avisos da plataforma é a Lya Admin.
- **Primeiros passos:** Faixa de boas-vindas no Início, com o atendimento de teste e o vídeo. Some quando a pessoa conclui ou oculta.
- **Instalar o app:** Explica como instalar pelo navegador e no iPhone.
- **Novidades:** Uma novidade por vez, com Ver tudo e Próximo.
- Cada pessoa vê no menu só o que o perfil dela abre (quadro em `lya-comandos/ACESSO.md`).
- Aviso rápido (toast): rodapé ao centro, 300 a 520 px.
- A marca "lya" clara no canto inferior direito é fundo fixo, sem função.
- A Lya Admin é outra plataforma: nada dela entra aqui.

Pronto quando: o menu abre, recolhe e guarda a escolha; tudo funciona pelo teclado; nada rola em 1280×720; textos nos três idiomas.
