# Comando 41 de 48 · Atendimento cirúrgico

Leia antes `lya-comandos/00-REGRAS.md` e siga tudo o que está lá. Construa **somente esta tela** no projeto atual, em cima do código que já existe.

**Objetivo:** Mesma tela do atendimento, com check-list cirúrgico, Sugestões de OPME e a Descrição cirúrgica.

## 1. Antes de escrever código

- Veja as fotos desta tela em `lya-comandos/fotos/`: `cir-live.webp`, `cir-rel.webp`, `d-cir.webp`.
- Leia `lya-comandos/medidas/41-atendimento-cirurgico.md` e `lya-comandos/textos/41-atendimento-cirurgico.json`.
- No protótipo (`lya-comandos/referencia/prototipo-lya.html`), a tela é a rota `atendimento`. Ela depende de um passo anterior: abra Início e clique em Iniciar atendimento com o agente Ortopedia · Cirurgia.
- Leia na `lya-comandos/referencia/lya-ao-vivo.html` só as seções: "20 · Cirurgia: procedimentos e prestadores". O arquivo é grande: procure pelo título, não leia inteiro.
- Localize no projeto a página atual desta tela, com os componentes e serviços que ela usa, e entenda antes de mudar.

**Pare aqui e responda em até 15 linhas:** o que será reaproveitado, o que muda, quais dados a API já entrega e quais faltam. Espere o ok para continuar.

## 2. Como construir

- Antes de começar, uma única janela confirma aviso, procedimentos e equipe. Cirurgião principal, 1º assistente e anestesista são obrigatórios.
- Em tempo real: aviso fixo da instituição no topo, check-list à esquerda e Sugestões de OPME à direita.
- Sugestões de OPME é uma lista marcável com material, disponível e usado (− e +). O que for ditado marca sozinho. Código, diferença e status não aparecem aqui.
- A Descrição cirúrgica segue a ordem do relatório real: Procedimentos; Equipe médica; Horários; Cirurgia proposta; Cirurgia realizada; Anestesia; Antissepsia; Classificação; Posição do paciente; Sondagem vesical; Sondagem gástrica; Drenos; Descrição da cirurgia; Informação clínica; Plano pós-operatório; Cuidados específicos; Profilaxia de trombose.
- OPME codificado traz três tabelas: identificados (código, nome, disponível, usado, diferença, status, origem), não identificados e material especial.

**Cuidados neste projeto**

- Fazer depois dos cinco comandos do atendimento: é a mesma tela com outros blocos.
- O tipo de cada campo (lista, Sim/Não) vem do Prompt, não é fixo na tela.

## 3. Estados que precisam existir

| Estado | Foto | Visto como | Observação |
|---|---|---|---|
| Em tempo real | `cir-live.webp` | Médico |  |
| Descrição cirúrgica | `cir-rel.webp` | Médico | Os botões do topo do texto levam a Descrição cirúrgica, OPME codificado e Auditoria do conteúdo. |

Além das fotos, trate também: carregando, lista ou conteúdo vazio, erro da API com "Tentar de novo" e sem permissão.

## 4. Janelas desta tela

| Janela | Foto | O que faz |
|---|---|---|
| Iniciar atendimento cirúrgico | `d-cir.webp` | Aviso, procedimentos e equipe numa janela só. Iniciar libera com a equipe completa. |

## 5. Tudo o que se clica

Lista tirada do protótipo. Para ver o que cada ação faz, procure `case "nome-da-acao"` no arquivo do protótipo. Ações do menu lateral e do botão "Protótipo" não entram. Nomes e números das linhas são dados fictícios.

**Atendimento cirúrgico ao vivo**

| Texto no protótipo | Ação | Quantas |  |
|---|---|---|---|
| Mostrar a lista de atendimentos | `wk-list` |  |  |
| PM Paulo Mendes 54 anos · Unimed | `c-pt` |  |  |
| Pausar | `c-pause` |  |  |
| Encerrar atendimento | `c-enc` |  | algum desativado neste estado |
| Ocultar o painel do atendimento | `wk-info` | 2× |  |
| Alergia registrada: metoclopramida / Retorno ortopédico em 14 dias | `sg-open` | 2× |  |
| Abas anteriores / Próximas abas | `ct-scroll` | 2× |  |
| Em tempo real / Dados Clínicos / Transcrição / Minhas notas | `c-tab` | 4× |  |
| Crie seu documento | `c-docmenu` |  |  |
| − / + | `opq` | 8× |  |
| Sobre Paulo / Pergunta geral | `chat-scope` | 2× |  |
| Mais opções | `chat-plus` |  |  |
| Fontes 3 de 3 | `chat-fontes` |  |  |
| Ditar pergunta | `chat-dict` |  |  |
| Enviar | `chat-send` |  |  |
| Português | `lang-tg` |  |  |
| Calculadoras | `at-side` |  |  |

**Relatório cirúrgico (Descrição cirúrgica)**

| Texto no protótipo | Ação | Quantas |  |
|---|---|---|---|
| Mostrar a lista de atendimentos | `wk-list` |  |  |
| PM Paulo Mendes 54 anos · Unimed | `c-pt` |  |  |
| Retomar atendimento | `c-resume` |  |  |
| Encerrar atendimento | `c-enc` |  |  |
| Ocultar o painel do atendimento | `wk-info` | 2× |  |
| Sonda vesical não mencionada | `sg-open` |  |  |
| Abas anteriores / Próximas abas | `ct-scroll` | 2× |  |
| Em tempo real 5 / Dados Clínicos / Transcrição / Minhas notas / Descrição cirúrgica / Prescrição | `c-tab` | 6× |  |
| Crie seu documento | `c-docmenu` |  | algum desativado neste estado |
| Regenerar 0/3 | `regen` |  |  |
| Ditar no relatório | `rep-dict` |  |  |
| Copiar | `toast` |  |  |
| Imprimir | `rep-print` |  |  |
| Integrar ao prontuário | `rep-int` |  |  |
| Descrição cirúrgica / OPME codificado / Auditoria do conteúdo | `rep-jump` | 3× |  |
| Editar Procedimentos / Editar Equipe médica / Editar Horários da cirurgia / Editar Cirurgia proposta / Editar Cirurgia realizada / Editar Tipo de anestesia / Editar Tipo de antissepsia / Editar Classificação do procedimento / Editar Posição do paciente | `sec-edit` | 22× |  |
| 1 estrela / 2 estrelas / 3 estrelas / 4 estrelas / 5 estrelas | `rate` | 5× |  |
| Português | `lang-tg` |  |  |
| Calculadoras | `at-side` |  |  |
| Fale com a Lya Pergunte sobre este paciente | `wk-chatopen` |  |  |

**Iniciar atendimento cirúrgico**

| Texto no protótipo | Ação | Quantas |  |
|---|---|---|---|
| Remover Artrodese de médias e grandes articulações de membro / Remover Retirada de material de síntese | `cir-rmp` | 2× |  |
| Tornar principal | `cir-main` |  |  |
| Limpar Cirurgião principal / Limpar 1º assistente | `cir-clr` | 2× |  |
| Cancelar | `close` |  |  |
| Iniciar atendimento | `cir-go` |  | algum desativado neste estado |

**Campos e filtros**

Nomes de pessoas nas opções são fictícios; no produto, vêm da API.

**Atendimento cirúrgico ao vivo**

| Campo ou filtro | Tipo | Opções no protótipo | Texto de exemplo no campo | Obrigatório |
|---|---|---|---|---|
| Placa de compressão dinâmica 3,5 mm (inclui parafusos) 2 disp. | liga e desliga |  |  |  |
| Parafuso cortical 4,5 mm 5 disp. | liga e desliga |  |  |  |
| Parafuso esponjoso 6,5 mm 3 disp. | liga e desliga |  |  |  |
| Parafuso canulado 7,0 mm 3 disp. | liga e desliga |  |  |  |
| Fio de Kirschner 2,0 mm 4 disp. | liga e desliga |  |  |  |
| Pergunta para a Lya | texto longo |  | Pergunte o que quiser sobre este paciente |  |
| Anexar arquivo | arquivo |  |  |  |

**Relatório cirúrgico (Descrição cirúrgica)**

| Campo ou filtro | Tipo | Opções no protótipo | Texto de exemplo no campo | Obrigatório |
|---|---|---|---|---|
| Anexar arquivo | arquivo |  |  |  |

**Iniciar atendimento cirúrgico**

| Campo ou filtro | Tipo | Opções no protótipo | Texto de exemplo no campo | Obrigatório |
|---|---|---|---|---|
| Aviso de cirurgia * | lista | Escolher o aviso / AV-331240 / AV-331198 |  |  |
| Data do aviso | texto |  |  |  |
| Incluir procedimento | lista | Incluir procedimento / 30733057 · Artroscopia de joelho / 30727049 · Tenorrafia / 30725178 · Fixação externa |  |  |
| Cirurgião principal * | lista | Buscar por nome / Dra. Helena Duarte · CRM 123456/SP / Dra. Júlia Prado · CRM 190334/SP / Dr. Eduardo Faria · CRM 99120/SP / Dra. Lívia Castro · CRM 140552/SP / Dr. Caio Moreira · CRM 175330/SP |  |  |
| 1º assistente * | lista | Buscar por nome / Dr. Rafael Nunes · CRM 220981/SP / Dra. Júlia Prado · CRM 190334/SP / Dr. Eduardo Faria · CRM 99120/SP / Dra. Lívia Castro · CRM 140552/SP / Dr. Caio Moreira · CRM 175330/SP |  |  |
| 2º assistente | lista | Buscar por nome / Dra. Júlia Prado · CRM 190334/SP / Dr. Eduardo Faria · CRM 99120/SP / Dra. Lívia Castro · CRM 140552/SP / Dr. Caio Moreira · CRM 175330/SP |  |  |
| Anestesista * | lista | Buscar por nome / Dra. Júlia Prado · CRM 190334/SP / Dr. Eduardo Faria · CRM 99120/SP / Dra. Lívia Castro · CRM 140552/SP / Dr. Caio Moreira · CRM 175330/SP |  |  |

## 6. Quem acessa

Permissão no protótipo: `at_criar`.

- Abre para: Adm. produto, Adm. organização, Gestor, Médico, Enfermagem, B2C.
- Não abre para: Auditoria, Integração TI.
- Sem acesso, a tela mostra "Seu perfil não tem acesso a esta área".

- Depende de o agente ter Fluxo cirúrgico ligado.
- Médico vê só os próprios atendimentos.

## 7. Back-end

- OPME: no tempo real só material, disponível e usado; código, diferença e situação só em OPME codificado.

O que ainda não existe na API: criar o tipo e o serviço com dados de exemplo, atrás de uma chave desligada, e listar no fim o que o back precisa entregar.

## 8. Em aberto: não decidir sozinho

- Relatório cirúrgico: campos editáveis: Anestesia, antissepsia, classificação e posição como listas; sondagens, drenos, antibiótico, intercorrências, hemocomponentes, anatomia patológica e trombose como Sim/Não. Decidido: o tipo é definido na estrutura do campo no Prompt, não fixo na tela. No protótipo o exemplo aparece como texto. (com Dev)
- Relatório cirúrgico: o que falta mapear: Aba Versões, cartões do atendimento, transcrição e barra de ações do relatório real (homologação). (com Produto)
- OPME, lista vazia: Escolher o texto: "Não informado." ou "Sem OPME disponível para esta cirurgia". (com Produto)
- OPME codificado: Aprovar o texto da instrução do Prompt. (com Produto)
- OPME descartado ou danificado: Decidir se vira observação por item. (com Produto)

## Pronto quando

- [ ] A tela bate com as fotos e as medidas em 1440×790, 1280×720 e 1920×1080, sem rolar a página.
- [ ] Em 390×844 e 768×1024 nada passa da largura.
- [ ] Item marcado muda só o fundo, sem borda azul.
- [ ] Iniciar fica desativado enquanto faltar alguém obrigatório da equipe, com o motivo escrito ao lado.
- [ ] Todas as ações da lista da seção 5 funcionam ou estão no resumo como dependência do back-end.
- [ ] Textos em português, inglês e espanhol nos arquivos de tradução do projeto.
- [ ] Teclado: Tab percorre tudo, foco visível, Esc fecha janelas e o foco volta para o botão de origem.
- [ ] Checagem de tipos, lint e testes da tela passam, sem quebrar os que já existiam.

Ao terminar, responda com: arquivos alterados, o que falta do back-end, o que ficou diferente do protótipo e por quê, e imagens da tela em 1440×790 e 1280×720. Não siga para a próxima tela.
