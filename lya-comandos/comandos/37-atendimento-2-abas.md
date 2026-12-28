# Comando 37 de 48 · Atendimento 2 de 5 · Dados Clínicos, Transcrição e Minhas notas

Leia antes `lya-comandos/00-REGRAS.md` e siga tudo o que está lá. Construa **somente esta tela** no projeto atual, em cima do código que já existe.

**Objetivo:** A Lya escuta, mostra os Prompts em tempo real e monta o relatório para o médico conferir e integrar.

## 1. Antes de escrever código

- Veja as fotos desta tela em `lya-comandos/fotos/`: `atend-ctx.webp`, `atend-trans.webp`, `atend-notas.webp`.
- Leia `lya-comandos/medidas/37-atendimento-2-abas.md` e `lya-comandos/textos/37-atendimento-2-abas.json`.
- No protótipo (`lya-comandos/referencia/prototipo-lya.html`), a tela é a rota `atendimento`. Ela depende de um passo anterior: abra Início e clique em Iniciar atendimento.
- Leia na `lya-comandos/referencia/lya-ao-vivo.html` só as seções: "03 · Dados Clínicos: etiqueta de origem de cada grupo"; "Dados Clínicos: estrutura de agrupamento"; "Anexos no atendimento". O arquivo é grande: procure pelo título, não leia inteiro.
- Localize no projeto a página atual desta tela, com os componentes e serviços que ela usa, e entenda antes de mudar.

**Pare aqui e responda em até 15 linhas:** o que será reaproveitado, o que muda, quais dados a API já entrega e quais faltam. Espere o ok para continuar.

## 2. Como construir

Este comando cobre só: Dados Clínicos, Transcrição, Minhas notas. O resto da tela está nos outros comandos do atendimento.

- Duas colunas: trabalho (centro) e painel do atendimento (288 px). A lista de atendimentos fica recolhida e volta pelo botão ao lado do paciente.
- O centro tem, de cima para baixo: cabeçalho (paciente, escuta, Encerrar), faixa de Sugestões (no máximo 2, a mais grave primeiro; na revisão ela se chama Antes de enviar), abas, cartão de conteúdo e a caixa Fale com a Lya.
- Só o cartão de conteúdo rola. A página, o cabeçalho e a caixa de baixo ficam parados.
- O botão + ao lado das abas cria os documentos; cada documento vira uma aba. Os documentos oferecidos devem vir do agente de relatório (ligação pendente, veja Pendências).
- Os cartões de Em tempo real vêm da Estrutura do agente e ocupam 1 ou 2 colunas, conforme o Prompt.
- Enquanto o documento é montado, o texto já aparece e a Lya confere doses, alergias e valores; dá para cancelar.
- O painel da direita troca de conteúdo sem mudar de tela: Calculadoras, Resumo do último atendimento ou Fale com a Lya, cada um com X para voltar.
- Ferramentas do painel: Calculadoras e Anexar arquivo. Com o relatório gerado, entra Fale com a Lya logo abaixo de Anexar arquivo.
- Organização sem calculadoras, anexos ou resumo do último atendimento: o item não aparece. Essas chaves ficam na Lya Admin, fora deste protótipo.

**Cuidados neste projeto**

- A transcrição não diz quem falou: a Lya não separa as vozes.

## 3. Estados que precisam existir

| Estado | Foto | Visto como | Observação |
|---|---|---|---|
| Dados Clínicos | `atend-ctx.webp` | Médico | O que veio da integração e do questionário, em grupos fixos. |
| Transcrição | `atend-trans.webp` | Médico | Sem dizer quem falou: a Lya não separa as vozes. |
| Minhas notas | `atend-notas.webp` | Médico | Texto do médico e anexos; entram no contexto do relatório. |

Além das fotos, trate também: carregando, lista ou conteúdo vazio, erro da API com "Tentar de novo" e sem permissão.

## 5. Tudo o que se clica

Lista tirada do protótipo. Para ver o que cada ação faz, procure `case "nome-da-acao"` no arquivo do protótipo. Ações do menu lateral e do botão "Protótipo" não entram. Nomes e números das linhas são dados fictícios.

**Atendimento ao vivo · Dados Clínicos**

| Texto no protótipo | Ação | Quantas |  |
|---|---|---|---|
| Mostrar a lista de atendimentos | `wk-list` |  |  |
| PM Paulo Mendes 54 anos · Unimed | `c-pt` |  |  |
| Pausar | `c-pause` |  |  |
| Encerrar atendimento | `c-enc` |  | algum desativado neste estado |
| Ocultar o painel do atendimento | `wk-info` | 2× |  |
| Abas anteriores / Próximas abas | `ct-scroll` | 2× |  |
| Em tempo real / Dados Clínicos / Transcrição / Minhas notas | `c-tab` | 4× |  |
| Crie seu documento | `c-docmenu` |  |  |
| Ver os 18 resultados | `toast` |  |  |
| Sobre Paulo / Pergunta geral | `chat-scope` | 2× |  |
| Mais opções | `chat-plus` |  |  |
| Fontes 3 de 3 | `chat-fontes` |  |  |
| Ditar pergunta | `chat-dict` |  |  |
| Enviar | `chat-send` |  |  |
| Português | `lang-tg` |  |  |
| Resumo do último atendimento 2 / Calculadoras | `at-side` | 2× |  |

**Atendimento ao vivo · Transcrição**

| Texto no protótipo | Ação | Quantas |  |
|---|---|---|---|
| Mostrar a lista de atendimentos | `wk-list` |  |  |
| PM Paulo Mendes 54 anos · Unimed | `c-pt` |  |  |
| Pausar | `c-pause` |  |  |
| Encerrar atendimento | `c-enc` |  | algum desativado neste estado |
| Ocultar o painel do atendimento | `wk-info` | 2× |  |
| Abas anteriores / Próximas abas | `ct-scroll` | 2× |  |
| Em tempo real / Dados Clínicos / Transcrição / Minhas notas | `c-tab` | 4× |  |
| Crie seu documento | `c-docmenu` |  |  |
| Sobre Paulo / Pergunta geral | `chat-scope` | 2× |  |
| Mais opções | `chat-plus` |  |  |
| Fontes 3 de 3 | `chat-fontes` |  |  |
| Ditar pergunta | `chat-dict` |  |  |
| Enviar | `chat-send` |  |  |
| Português | `lang-tg` |  |  |
| Resumo do último atendimento 2 / Calculadoras | `at-side` | 2× |  |

**Atendimento ao vivo · Minhas notas**

| Texto no protótipo | Ação | Quantas |  |
|---|---|---|---|
| Mostrar a lista de atendimentos | `wk-list` |  |  |
| PM Paulo Mendes 54 anos · Unimed | `c-pt` |  |  |
| Pausar | `c-pause` |  |  |
| Encerrar atendimento | `c-enc` |  | algum desativado neste estado |
| Ocultar o painel do atendimento | `wk-info` | 2× |  |
| Abas anteriores / Próximas abas | `ct-scroll` | 2× |  |
| Em tempo real / Dados Clínicos / Transcrição / Minhas notas | `c-tab` | 4× |  |
| Crie seu documento | `c-docmenu` |  |  |
| Sobre Paulo / Pergunta geral | `chat-scope` | 2× |  |
| Mais opções | `chat-plus` |  |  |
| Fontes 3 de 3 | `chat-fontes` |  |  |
| Ditar pergunta | `chat-dict` |  |  |
| Enviar | `chat-send` |  |  |
| Português | `lang-tg` |  |  |
| Resumo do último atendimento 2 / Calculadoras | `at-side` | 2× |  |

**Campos e filtros**

Nomes de pessoas nas opções são fictícios; no produto, vêm da API.

**Atendimento ao vivo · Dados Clínicos**

| Campo ou filtro | Tipo | Opções no protótipo | Texto de exemplo no campo | Obrigatório |
|---|---|---|---|---|
| Pergunta para a Lya | texto longo |  | Pergunte o que quiser sobre este paciente |  |
| Anexar arquivo | arquivo |  |  |  |

**Atendimento ao vivo · Transcrição**

| Campo ou filtro | Tipo | Opções no protótipo | Texto de exemplo no campo | Obrigatório |
|---|---|---|---|---|
| Pergunta para a Lya | texto longo |  | Pergunte o que quiser sobre este paciente |  |
| Anexar arquivo | arquivo |  |  |  |

**Atendimento ao vivo · Minhas notas**

| Campo ou filtro | Tipo | Opções no protótipo | Texto de exemplo no campo | Obrigatório |
|---|---|---|---|---|
| Minhas notas | texto longo |  | Anote o que não é dito em voz alta: impressões, achados do exame, lemb |  |
| Adicionar arquivos Arraste ou clique · PDF ou imagem · a Lya lê e orga | arquivo |  |  |  |
| Pergunta para a Lya | texto longo |  | Pergunte o que quiser sobre este paciente |  |
| Anexar arquivo | arquivo |  |  |  |

## 6. Quem acessa

Permissão no protótipo: `at_criar`.

- Abre para: Adm. produto, Adm. organização, Gestor, Médico, Enfermagem, B2C.
- Não abre para: Auditoria, Integração TI.
- Sem acesso, a tela mostra "Seu perfil não tem acesso a esta área".

- Sem integração, Integrar ao prontuário dá lugar a copiar e baixar.
- B2C assina e finaliza; não integra.

## 7. Back-end

- Campo de origem em cada grupo de Dados Clínicos.
- Anexos: primeiro envio e guarda; a leitura do arquivo vem depois, com a opção de custo escolhida.

O que ainda não existe na API: criar o tipo e o serviço com dados de exemplo, atrás de uma chave desligada, e listar no fim o que o back precisa entregar.

## 8. Em aberto: não decidir sozinho

- Leitura de anexos: A Lya lê o arquivo e usa o conteúdo. Testar as opções de custo (seção Anexos da Lya ao vivo). (com Dev e Produto)
- Documentos pelo "+": Ligar o + do atendimento aos documentos configurados no agente de relatório. (com Dev)
- Agente de triagem em tempo real: Definir quando construir. (com Produto)
- Anexos: limites propostos: 20 MB por arquivo, 10 arquivos e 30 páginas são proposta; decidir também se a primeira fase só guarda. (com Produto)

## Pronto quando

- [ ] A tela bate com as fotos e as medidas em 1440×790, 1280×720 e 1920×1080, sem rolar a página.
- [ ] Em 390×844 e 768×1024 nada passa da largura.
- [ ] Encerrar só fica ativo depois de existir ao menos um documento.
- [ ] Integrar com pendência abre a janela "Antes de enviar, resolva…"; nada vai ao prontuário com pendência.
- [ ] Itens sem vínculo com as Tabelas clínicas aparecem em amarelo; "Ir para o item" leva até eles e a lista de opções começa pelos mais parecidos.
- [ ] Depois de encerrar, tudo fica só para leitura.
- [ ] Todas as ações da lista da seção 5 funcionam ou estão no resumo como dependência do back-end.
- [ ] Textos em português, inglês e espanhol nos arquivos de tradução do projeto.
- [ ] Teclado: Tab percorre tudo, foco visível, Esc fecha janelas e o foco volta para o botão de origem.
- [ ] Checagem de tipos, lint e testes da tela passam, sem quebrar os que já existiam.

Ao terminar, responda com: arquivos alterados, o que falta do back-end, o que ficou diferente do protótipo e por quê, e imagens da tela em 1440×790 e 1280×720. Não siga para a próxima tela.
