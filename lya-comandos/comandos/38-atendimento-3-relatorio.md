# Comando 38 de 48 · Atendimento 3 de 5 · Gerar e conferir o relatório

Leia antes `lya-comandos/00-REGRAS.md` e siga tudo o que está lá. Construa **somente esta tela** no projeto atual, em cima do código que já existe.

**Objetivo:** A Lya escuta, mostra os Prompts em tempo real e monta o relatório para o médico conferir e integrar.

## 1. Antes de escrever código

- Veja as fotos desta tela em `lya-comandos/fotos/`: `atend-gen.webp`, `atend-rel.webp`, `d-few.webp`, `d-pend.webp`, `d-regen.webp`.
- Leia `lya-comandos/medidas/38-atendimento-3-relatorio.md` e `lya-comandos/textos/38-atendimento-3-relatorio.json`.
- No protótipo (`lya-comandos/referencia/prototipo-lya.html`), a tela é a rota `atendimento`. Ela depende de um passo anterior: abra Início e clique em Iniciar atendimento.
- Leia na `lya-comandos/referencia/lya-ao-vivo.html` só as seções: "06 · Gerar relatório"; "07 · Revisar, encerrar e integrar"; "07b · Ditar no relatório (microfone)"; "No relatório: ligar, adicionar, trocar e tirar". O arquivo é grande: procure pelo título, não leia inteiro.
- Localize no projeto a página atual desta tela, com os componentes e serviços que ela usa, e entenda antes de mudar.

**Pare aqui e responda em até 15 linhas:** o que será reaproveitado, o que muda, quais dados a API já entrega e quais faltam. Espere o ok para continuar.

## 2. Como construir

Este comando cobre só: Documento sendo montado, Relatório para conferir. O resto da tela está nos outros comandos do atendimento.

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

- Hoje o relatório abre em painel; no desenho novo cada documento é uma aba da mesma tela.

## 3. Estados que precisam existir

| Estado | Foto | Visto como | Observação |
|---|---|---|---|
| Documento sendo montado | `atend-gen.webp` | Médico |  |
| Relatório para conferir | `atend-rel.webp` | Médico | Ditar, copiar, imprimir e regenerar ficam no topo do cartão. |

Além das fotos, trate também: carregando, lista ou conteúdo vazio, erro da API com "Tentar de novo" e sem permissão.

## 4. Janelas desta tela

| Janela | Foto | O que faz |
|---|---|---|
| Relatório com pouco conteúdo | `d-few.webp` | Aviso quando a conversa é curta: continuar ouvindo ou gerar mesmo assim. |
| Pendências antes de enviar | `d-pend.webp` | Cada pendência tem a ação que a resolve ao lado. |
| Gerar o relatório de novo | `d-regen.webp` | Mostra quantas regenerações restam. |

## 5. Tudo o que se clica

Lista tirada do protótipo. Para ver o que cada ação faz, procure `case "nome-da-acao"` no arquivo do protótipo. Ações do menu lateral e do botão "Protótipo" não entram. Nomes e números das linhas são dados fictícios.

**Relatório sendo montado (espera)**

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

**Relatório do atendimento**

| Texto no protótipo | Ação | Quantas |  |
|---|---|---|---|
| Mostrar a lista de atendimentos | `wk-list` |  |  |
| PM Paulo Mendes 54 anos · Unimed | `c-pt` |  |  |
| Retomar atendimento | `c-resume` |  |  |
| Encerrar atendimento | `c-enc` |  |  |
| Ocultar o painel do atendimento | `wk-info` | 2× |  |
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
| Português | `lang-tg` |  |  |
| Resumo do último atendimento 2 / Calculadoras | `at-side` | 2× |  |
| Fale com a Lya Pergunte sobre este paciente | `wk-chatopen` |  |  |

**Relatório com pouco conteúdo**

| Texto no protótipo | Ação | Quantas |  |
|---|---|---|---|
| Gerar mesmo assim | `few-go` |  |  |
| Continuar ouvindo | `close` |  |  |

**Pendências antes de enviar**

| Texto no protótipo | Ação | Quantas |  |
|---|---|---|---|
| Usar sugestão / Registrar como não aferido | `c-res` | 2× |  |
| Revisar | `tb-goto` |  |  |
| Voltar ao relatório | `close` |  |  |

**Gerar o relatório de novo**

| Texto no protótipo | Ação | Quantas |  |
|---|---|---|---|
| Cancelar | `close` |  |  |
| Gerar de novo | `regen-go` |  |  |

**Campos e filtros**

Nomes de pessoas nas opções são fictícios; no produto, vêm da API.

**Relatório sendo montado (espera)**

| Campo ou filtro | Tipo | Opções no protótipo | Texto de exemplo no campo | Obrigatório |
|---|---|---|---|---|
| Pergunta para a Lya | texto longo |  | Pergunte o que quiser sobre este paciente |  |
| Anexar arquivo | arquivo |  |  |  |

**Relatório do atendimento**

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
| Anexar arquivo | arquivo |  |  |  |

## 6. Quem acessa

Permissão no protótipo: `at_criar`.

- Abre para: Adm. produto, Adm. organização, Gestor, Médico, Enfermagem, B2C.
- Não abre para: Auditoria, Integração TI.
- Sem acesso, a tela mostra "Seu perfil não tem acesso a esta área".

- Sem integração, Integrar ao prontuário dá lugar a copiar e baixar.
- B2C assina e finaliza; não integra.

## 7. Back-end

- Ditado: receber o texto ditado e devolver o relatório inteiro refeito, como no Regenerar.
- Vínculo por item com as Tabelas clínicas e a origem (Lya ou médico).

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
