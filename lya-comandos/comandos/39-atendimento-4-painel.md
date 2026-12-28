# Comando 39 de 48 · Atendimento 4 de 5 · Painel da direita

Leia antes `lya-comandos/00-REGRAS.md` e siga tudo o que está lá. Construa **somente esta tela** no projeto atual, em cima do código que já existe.

**Objetivo:** A Lya escuta, mostra os Prompts em tempo real e monta o relatório para o médico conferir e integrar.

## 1. Antes de escrever código

- Veja as fotos desta tela em `lya-comandos/fotos/`: `atend-calc.webp`, `atend-calc-f.webp`, `atend-ult.webp`, `atend-chat.webp`, `d-amp.webp`.
- Leia `lya-comandos/medidas/39-atendimento-4-painel.md` e `lya-comandos/textos/39-atendimento-4-painel.json`.
- No protótipo (`lya-comandos/referencia/prototipo-lya.html`), a tela é a rota `atendimento`. Ela depende de um passo anterior: abra Início e clique em Iniciar atendimento.
- Leia na `lya-comandos/referencia/lya-ao-vivo.html` só as seções: "Calculadoras clínicas"; "05 · Fale com a Lya"; "05 · Fale com a Lya: respostas com citações e fontes"; "03 · Recursos que cada organização pode desligar". O arquivo é grande: procure pelo título, não leia inteiro.
- Localize no projeto a página atual desta tela, com os componentes e serviços que ela usa, e entenda antes de mudar.

**Pare aqui e responda em até 15 linhas:** o que será reaproveitado, o que muda, quais dados a API já entrega e quais faltam. Espere o ok para continuar.

## 2. Como construir

Este comando cobre só: Calculadoras, Calculadora aberta, Resumo do último atendimento, Fale com a Lya no relatório. O resto da tela está nos outros comandos do atendimento.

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

- Usar o mesmo módulo de cálculo do comando de Calculadoras e a mesma conversa do comando Fale com a Lya.
- O painel troca de conteúdo sem mudar de tela, sempre com X para voltar.

## 3. Estados que precisam existir

| Estado | Foto | Visto como | Observação |
|---|---|---|---|
| Calculadoras | `atend-calc.webp` | Médico | Lista com busca e a situação de cada uma. |
| Calculadora aberta | `atend-calc-f.webp` | Médico | Vem preenchida com o que a Lya ouviu; dá para preencher à mão e adicionar ao relatório. |
| Resumo do último atendimento | `atend-ult.webp` | Médico |  |
| Fale com a Lya no relatório | `atend-chat.webp` | Médico |  |

Além das fotos, trate também: carregando, lista ou conteúdo vazio, erro da API com "Tentar de novo" e sem permissão.

## 4. Janelas desta tela

| Janela | Foto | O que faz |
|---|---|---|
| Pedir mais perguntas | `d-amp.webp` | Pedido de mais perguntas quando o limite acaba; chega à Lya e ao gestor. |

## 5. Tudo o que se clica

Lista tirada do protótipo. Para ver o que cada ação faz, procure `case "nome-da-acao"` no arquivo do protótipo. Ações do menu lateral e do botão "Protótipo" não entram. Nomes e números das linhas são dados fictícios.

**Atendimento · Calculadoras (lista)**

| Texto no protótipo | Ação | Quantas |  |
|---|---|---|---|
| Mostrar a lista de atendimentos | `wk-list` |  |  |
| PM Paulo Mendes 54 anos · Unimed | `c-pt` |  |  |
| Pausar | `c-pause` |  |  |
| Encerrar atendimento | `c-enc` |  | algum desativado neste estado |
| Abas anteriores / Próximas abas | `ct-scroll` | 2× |  |
| Em tempo real / Dados Clínicos / Transcrição / Minhas notas | `c-tab` | 4× |  |
| Crie seu documento | `c-docmenu` |  |  |
| Sobre Paulo / Pergunta geral | `chat-scope` | 2× |  |
| Mais opções | `chat-plus` |  |  |
| Fontes 3 de 3 | `chat-fontes` |  |  |
| Ditar pergunta | `chat-dict` |  |  |
| Enviar | `chat-send` |  |  |
| Fechar e voltar ao painel do atendimento | `at-side-x` |  |  |
| IMC Pronta / Superfície corporal (BSA) Pronta / CHA₂DS₂-VASc Pronta / HEART Score Dados parciais / QTc Aguardando / eGFR (CKD-EPI) Dados parciais / Glasgow-Blatchford Dados parciais / SOFA Aguardando / GAD-7 Aguardando | `calc-open` | 15× |  |

**Atendimento · Calculadora aberta**

| Texto no protótipo | Ação | Quantas |  |
|---|---|---|---|
| Mostrar a lista de atendimentos | `wk-list` |  |  |
| PM Paulo Mendes 54 anos · Unimed | `c-pt` |  |  |
| Pausar | `c-pause` |  |  |
| Encerrar atendimento | `c-enc` |  | algum desativado neste estado |
| Abas anteriores / Próximas abas | `ct-scroll` | 2× |  |
| Em tempo real / Dados Clínicos / Transcrição / Minhas notas | `c-tab` | 4× |  |
| Crie seu documento | `c-docmenu` |  |  |
| Sobre Paulo / Pergunta geral | `chat-scope` | 2× |  |
| Mais opções | `chat-plus` |  |  |
| Fontes 3 de 3 | `chat-fontes` |  |  |
| Ditar pergunta | `chat-dict` |  |  |
| Enviar | `chat-send` |  |  |
| Fechar e voltar ao painel do atendimento | `at-side-x` |  |  |
| Fechar | `calc-x` |  |  |
| Adicionar ao relatório | `calc-ins` |  |  |

**Atendimento · Resumo do último atendimento**

| Texto no protótipo | Ação | Quantas |  |
|---|---|---|---|
| Mostrar a lista de atendimentos | `wk-list` |  |  |
| PM Paulo Mendes 54 anos · Unimed | `c-pt` |  |  |
| Pausar | `c-pause` |  |  |
| Encerrar atendimento | `c-enc` |  | algum desativado neste estado |
| Abas anteriores / Próximas abas | `ct-scroll` | 2× |  |
| Em tempo real / Dados Clínicos / Transcrição / Minhas notas | `c-tab` | 4× |  |
| Crie seu documento | `c-docmenu` |  |  |
| Sobre Paulo / Pergunta geral | `chat-scope` | 2× |  |
| Mais opções | `chat-plus` |  |  |
| Fontes 3 de 3 | `chat-fontes` |  |  |
| Ditar pergunta | `chat-dict` |  |  |
| Enviar | `chat-send` |  |  |
| Fechar e voltar ao painel do atendimento | `at-side-x` |  |  |
| O que mudou? Fale com a Lya | `c-ask` |  |  |

**Relatório · painel Fale com a Lya**

| Texto no protótipo | Ação | Quantas |  |
|---|---|---|---|
| Mostrar a lista de atendimentos | `wk-list` |  |  |
| PM Paulo Mendes 54 anos · Unimed | `c-pt` |  |  |
| Retomar atendimento | `c-resume` |  |  |
| Encerrar atendimento | `c-enc` |  |  |
| Dose da mesalazina não informada / Peso não aferido | `sg-open` | 2× |  |
| Abas anteriores / Próximas abas | `ct-scroll` | 2× |  |
| Em tempo real 5 / Dados Clínicos / Transcrição / Minhas notas / Consulta ambulatorial / Prescrição | `c-tab` | 6× |  |
| Crie seu documento | `c-docmenu` |  |  |
| Regenerar 0/3 | `regen` |  |  |
| Ditar no relatório | `rep-dict` |  |  |
| Copiar | `toast` |  |  |
| Imprimir | `rep-print` |  |  |
| Integrar ao prontuário | `rep-int` |  |  |
| Ir para o item | `tb-goto` |  |  |
| Relatório clínico / Evolução estruturada / Conduta estratificada / Pedido de exames e CID | `rep-jump` | 4× |  |
| Editar Queixa principal / Editar História atual / Editar Medicações e alergias / Editar Exame físico / Editar Hipóteses diagnósticas / Editar Avaliação e plano | `sec-edit` | 6× |  |
| Tirar medicamento 1 | `rn-rmm` |  |  |
| Adicionar medicamento | `rn-addm` |  |  |
| (ícone) | `rn-tab` | 2× |  |
| Tirar orientação 1 / Tirar orientação 2 / Tirar orientação 3 | `rn-rmo` | 3× |  |
| Adicionar item | `rn-addo` |  |  |
| Tirar Hemograma completo / Tirar PCR ultrassensível / Tirar Coprocultura / Tirar Calprotectina fecal / Tirar Retocolite ulcerativa em atividade (K51.9) | `tb-rm` | 5× |  |
| Vincular | `tb-link` | 3× |  |
| Adicionar exame / Adicionar diagnóstico | `tb-add` | 2× |  |
| Confirmar todos | `rf-all` |  |  |
| Está certo | `rf-ok` | 2× |  |
| Corrigir | `rf-edit` | 2× |  |
| 1 estrela / 2 estrelas / 3 estrelas / 4 estrelas / 5 estrelas | `rate` | 5× |  |
| Fechar a conversa e voltar ao painel do atendimento | `wk-chat-x` |  |  |
| Revisar pendências / Explicar ao paciente / Escore de gravidade / Checar a prescrição | `c-ask` | 4× |  |
| Sobre Paulo / Pergunta geral | `chat-scope` | 2× |  |
| Mais opções | `chat-plus` |  |  |
| Fontes 3 de 3 | `chat-fontes` |  |  |
| Ditar pergunta | `chat-dict` |  |  |
| Enviar | `chat-send` |  |  |

**Pedir mais perguntas**

| Texto no protótipo | Ação | Quantas |  |
|---|---|---|---|
| Cancelar | `close` |  |  |
| Enviar pedido | `amp-send` |  |  |

**Campos e filtros**

Nomes de pessoas nas opções são fictícios; no produto, vêm da API.

**Atendimento · Calculadoras (lista)**

| Campo ou filtro | Tipo | Opções no protótipo | Texto de exemplo no campo | Obrigatório |
|---|---|---|---|---|
| Pergunta para a Lya | texto longo |  | Pergunte o que quiser sobre este paciente |  |
| Buscar calculadora | texto |  | Buscar calculadora |  |

**Atendimento · Calculadora aberta**

| Campo ou filtro | Tipo | Opções no protótipo | Texto de exemplo no campo | Obrigatório |
|---|---|---|---|---|
| Pergunta para a Lya | texto longo |  | Pergunte o que quiser sobre este paciente |  |
| Buscar calculadora | texto |  | Buscar calculadora |  |
| Peso kg Cadastro | texto |  | — |  |
| Altura cm Cadastro | texto |  | — |  |

**Atendimento · Resumo do último atendimento**

| Campo ou filtro | Tipo | Opções no protótipo | Texto de exemplo no campo | Obrigatório |
|---|---|---|---|---|
| Pergunta para a Lya | texto longo |  | Pergunte o que quiser sobre este paciente |  |

**Relatório · painel Fale com a Lya**

| Campo ou filtro | Tipo | Opções no protótipo | Texto de exemplo no campo | Obrigatório |
|---|---|---|---|---|
| Resumo da evolução | texto longo |  |  |  |
| PA sistólica | texto |  | — |  |
| PA diastólica | texto |  | — |  |
| Frequência cardíaca | texto |  | — |  |
| Saturação de O₂ | texto |  | — |  |
| Peso | texto |  | — |  |
| Altura | texto |  | — |  |
| Medicamento 1 | texto |  | Medicamento |  |
| Dose 1 | texto |  | Dose |  |
| Frequência 1 | texto |  | Frequência |  |
| Estado geral | lista | Não informado / Bom / Regular / Ruim |  |  |
| Sim | opção |  |  |  |
| Não | opção |  |  |  |
| Orientação 1 | texto |  |  |  |
| Orientação 2 | texto |  |  |  |
| Orientação 3 | texto |  |  |  |
| Pergunta para a Lya | texto longo |  | Pergunte o que quiser sobre este paciente |  |

**Pedir mais perguntas**

| Campo ou filtro | Tipo | Opções no protótipo | Texto de exemplo no campo | Obrigatório |
|---|---|---|---|---|
| Observação (opcional) | texto longo |  | Por exemplo: quantas perguntas a mais você precisa |  |

## 6. Quem acessa

Permissão no protótipo: `at_criar`.

- Abre para: Adm. produto, Adm. organização, Gestor, Médico, Enfermagem, B2C.
- Não abre para: Auditoria, Integração TI.
- Sem acesso, a tela mostra "Seu perfil não tem acesso a esta área".

- Sem integração, Integrar ao prontuário dá lugar a copiar e baixar.
- B2C assina e finaliza; não integra.

## 7. Back-end

- Calculadoras e Fale com a Lya são funções novas: resultado da calculadora, conversa, fontes e limites por plano.
- Item desligado para a organização não aparece.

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
