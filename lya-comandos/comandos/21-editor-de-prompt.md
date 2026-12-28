# Comando 21 de 48 · Editor de Prompt

Leia antes `lya-comandos/00-REGRAS.md` e siga tudo o que está lá. Construa **somente esta tela** no projeto atual, em cima do código que já existe.

**Objetivo:** Ajustar campos, fontes e formato, testar e publicar.

## 1. Antes de escrever código

- Veja as fotos desta tela em `lya-comandos/fotos/`: `smartapp-ini.webp`, `smartapp-cam.webp`, `smartapp-fmt.webp`, `smartapp-fn.webp`, `d-estruturar.webp`, `d-testar.webp`, `d-excluir.webp`.
- Leia `lya-comandos/medidas/21-editor-de-prompt.md` e `lya-comandos/textos/21-editor-de-prompt.json`.
- No protótipo (`lya-comandos/referencia/prototipo-lya.html`), a tela é a rota `smartapp`. Ela depende de um passo anterior: abra Prompts e clique em um Prompt.
- Leia na `lya-comandos/referencia/lya-ao-vivo.html` só as seções: "10 · Prompts"; "Tipos de campo e como cada um aparece no relatório"; "Fonte dos itens: Prompts ligados a uma tabela". O arquivo é grande: procure pelo título, não leia inteiro.
- Localize no projeto a página atual desta tela, com os componentes e serviços que ela usa, e entenda antes de mudar.

**Pare aqui e responda em até 15 linhas:** o que será reaproveitado, o que muda, quais dados a API já entrega e quais faltam. Espere o ok para continuar.

## 2. Como construir

- Prompt vazio mostra primeiro só "Cole um texto e a Lya estrutura". O editor completo aparece depois de estruturar ou de "Pular e montar manualmente".
- Editor em duas colunas: abas à esquerda e prévia "Como fica no atendimento" à direita (330 px).
- Abas: Campos (o nome muda com o formato: Seções, Colunas, Itens) e Fontes e formato. Função agente ganha a aba Ferramenta na frente.
- A prévia longa é cortada com esmaecido no fim, para caber na tela; o teste mostra o conteúdo inteiro.
- Unificar saída e Nome da variável ficam recolhidos na etiqueta Integração.

**Cuidados neste projeto**

- É a tela de formulário mais complexa: fazer uma aba por vez (Campos, Fontes e formato, Ferramenta) e mostrar o resultado antes de seguir.
- Publicar pede um teste antes; o Aviso fixo publica direto.

## 3. Estados que precisam existir

| Estado | Foto | Visto como | Observação |
|---|---|---|---|
| Prompt vazio | `smartapp-ini.webp` | Administrador do produto |  |
| Campos | `smartapp-cam.webp` | Administrador do produto | Exemplo com 12 seções, o caso mais longo. |
| Fontes e formato | `smartapp-fmt.webp` | Administrador do produto |  |
| Ferramenta (Função agente) | `smartapp-fn.webp` | Administrador do produto |  |

Além das fotos, trate também: carregando, lista ou conteúdo vazio, erro da API com "Tentar de novo" e sem permissão.

## 4. Janelas desta tela

| Janela | Foto | O que faz |
|---|---|---|
| Estruturar com a Lya | `d-estruturar.webp` | Avisa que os campos atuais são substituídos. |
| Testar o Prompt | `d-testar.webp` | Texto de atendimento à esquerda e resultado à direita. Libera o Publicar. |
| Confirmar exclusão | `d-excluir.webp` | Padrão de toda confirmação que apaga: o que muda, Cancelar e a ação em vermelho suave. |

## 5. Tudo o que se clica

Lista tirada do protótipo. Para ver o que cada ação faz, procure `case "nome-da-acao"` no arquivo do protótipo. Ações do menu lateral e do botão "Protótipo" não entram. Nomes e números das linhas são dados fictícios.

**Editor de Prompt · início (colar um texto)**

| Texto no protótipo | Ação | Quantas |  |
|---|---|---|---|
| Salvar rascunho | `se-save` |  |  |
| Publicar | `se-pub` |  | algum desativado neste estado |
| Prompt / Função agente / Aviso fixo | `sa-type` | 3× |  |
| Sinais vitais em tabela / Perguntas que faltam / Classificação de risco / Evolução da dor / Medicações em uso / Material usado na cirurgia | `se-isug` | 6× |  |
| Estruturar com a Lya | `se-intent` |  |  |
| Pular e montar manualmente | `se-skip` |  |  |

**Editor de Prompt · campos**

| Texto no protótipo | Ação | Quantas |  |
|---|---|---|---|
| Salvar rascunho | `se-save` |  |  |
| Publicar | `se-pub` |  | algum desativado neste estado |
| Prompt / Função agente / Aviso fixo | `sa-type` | 3× |  |
| Seções 12 / Fontes e formato | `ed-tab` | 2× |  |
| Estruturar com a Lya | `se-est` |  |  |
| Subir / Descer | `se-mv` | 24× | algum desativado neste estado |
| Resumo da evolução Narrativa guiada Paciente estável, sem qu (e os demais da lista) | `se-sel` | 12× |  |
| Adicionar seção | `se-add` |  |  |
| Testar, contrato e integração | `se-topen` |  |  |
| Integração | `se-int` |  |  |
| Excluir | `gdlg` |  |  |

**Editor de Prompt · Fontes e formato**

| Texto no protótipo | Ação | Quantas |  |
|---|---|---|---|
| Salvar rascunho | `se-save` |  |  |
| Publicar | `se-pub` |  | algum desativado neste estado |
| Prompt / Função agente / Aviso fixo | `sa-type` | 3× |  |
| Ferramenta / Colunas 3 / Fontes e formato | `ed-tab` | 3× |  |
| Estruturar com a Lya | `se-est` |  |  |
| Transcrição da consulta / Minhas anotações / Integração / Dados do paciente / Descrição cirúrgica | `sa-src` | 5× |  |
| Texto em seções / Tabela / Checklist / Tags / Gráfico | `se-beh` | 5× |  |
| Alternar | `se-lst` |  |  |
| Uma coluna por campo / Ficha: rótulo → valor | `se-ori` | 2× |  |
| Testar, contrato e integração | `se-topen` |  |  |
| Integração | `se-int` |  |  |
| Excluir | `gdlg` |  |  |

**Editor de Prompt · Função agente**

| Texto no protótipo | Ação | Quantas |  |
|---|---|---|---|
| Salvar rascunho | `se-save` |  |  |
| Publicar | `se-pub` |  | algum desativado neste estado |
| Prompt / Função agente / Aviso fixo | `sa-type` | 3× |  |
| Ferramenta / Colunas 3 / Fontes e formato | `ed-tab` | 3× |  |
| Estruturar com a Lya | `se-est` |  |  |
| Cartão em Tempo real / Alerta no topo | `se-alm` | 2× |  |
| Chamada de funções / Arquivos / Busca na web | `sa-toolsel` | 3× |  |
| POST / GET | `se-fnm` | 2× |  |
| Testar, contrato e integração | `se-topen` |  |  |
| Integração | `se-int` |  |  |
| Excluir | `gdlg` |  |  |

**Estruturar com a Lya**

| Texto no protótipo | Ação | Quantas |  |
|---|---|---|---|
| Sinais vitais em tabela / Perguntas que faltam / Classificação de risco / Evolução da dor / Medicações em uso / Material usado na cirurgia | `se-isug` | 6× |  |
| Estruturar com a Lya | `se-intent` |  |  |
| Cancelar | `close` |  |  |

**Testar o Prompt**

| Texto no protótipo | Ação | Quantas |  |
|---|---|---|---|
| Testar / Contrato / Integração | `se-ttab` | 3× |  |
| Gerar relatório completo | `se-run` |  |  |
| Fechar | `close` |  |  |

**Confirmar exclusão**

| Texto no protótipo | Ação | Quantas |  |
|---|---|---|---|
| Cancelar | `close` |  |  |
| Excluir | `gdlg-ok` |  |  |

**Campos e filtros**

Nomes de pessoas nas opções são fictícios; no produto, vêm da API.

**Editor de Prompt · início (colar um texto)**

| Campo ou filtro | Tipo | Opções no protótipo | Texto de exemplo no campo | Obrigatório |
|---|---|---|---|---|
| Nome do Prompt | texto |  | Dê um nome ao Prompt |  |
| Onde aparece | lista | Tempo real / Relatório / Documento |  |  |
| Largura no atendimento | lista | Cartão de 1 coluna / Cartão de 2 colunas |  |  |
| Atualizar a cada | lista | Atualiza: automático / Atualiza: 20 s / Atualiza: 30 s / Atualiza: 40 s / Atualiza: 50 s / Atualiza: 60 s / Atualiza: Personalizado |  |  |
| Cole o texto ou escreva o que quer | texto longo |  | Cole um texto, um modelo de relatório ou um prompt antigo. Ex.: Queixa |  |

**Editor de Prompt · campos**

| Campo ou filtro | Tipo | Opções no protótipo | Texto de exemplo no campo | Obrigatório |
|---|---|---|---|---|
| Nome do Prompt | texto |  | Dê um nome ao Prompt |  |
| Onde aparece | lista | Tempo real / Relatório / Documento |  |  |

**Editor de Prompt · Fontes e formato**

| Campo ou filtro | Tipo | Opções no protótipo | Texto de exemplo no campo | Obrigatório |
|---|---|---|---|---|
| Nome do Prompt | texto |  | Dê um nome ao Prompt |  |
| Onde aparece | lista | Tempo real / Relatório |  |  |
| Largura no atendimento | lista | Cartão de 1 coluna / Cartão de 2 colunas |  |  |
| Atualizar a cada | lista | Atualiza: automático / Atualiza: 20 s / Atualiza: 30 s / Atualiza: 40 s / Atualiza: 50 s / Atualiza: 60 s / Atualiza: Personalizado |  |  |
| Enviar o que foi marcado para a seção | lista | OPME codificado / Descrição cirúrgica / Nova seção do relatório |  |  |
| Quando não houver informação | lista | Não mostrar o campo / “Não informado.” / “Nega.” se negado / Manter o valor anterior |  |  |

**Editor de Prompt · Função agente**

| Campo ou filtro | Tipo | Opções no protótipo | Texto de exemplo no campo | Obrigatório |
|---|---|---|---|---|
| Nome do Prompt | texto |  | Dê um nome ao Prompt |  |
| Onde aparece | lista | Tempo real / Relatório |  |  |
| Largura no atendimento | lista | Cartão de 1 coluna / Cartão de 2 colunas |  |  |
| Atualizar a cada | lista | Atualiza: automático / Atualiza: 20 s / Atualiza: 30 s / Atualiza: 40 s / Atualiza: 50 s / Atualiza: 60 s / Atualiza: Personalizado |  |  |
| Nome da função | texto |  |  |  |
| Endpoint * | texto |  | https:// |  |
| O que a função devolve | texto |  |  |  |
| Token de autenticação | senha |  | guardado de forma segura |  |

**Estruturar com a Lya**

| Campo ou filtro | Tipo | Opções no protótipo | Texto de exemplo no campo | Obrigatório |
|---|---|---|---|---|
| Cole o texto ou escreva o que quer | texto longo |  | Cole um texto, um modelo de relatório ou um prompt antigo. Ex.: Queixa |  |

**Testar o Prompt**

| Campo ou filtro | Tipo | Opções no protótipo | Texto de exemplo no campo | Obrigatório |
|---|---|---|---|---|
| Texto do atendimento | lista | Cardiologia · retorno / Pronto-socorro · dor torácica / Centro cirúrgico · ortopedia / Colar o meu texto |  |  |
| Texto do atendimento | texto longo |  | Cole aqui a transcrição de um atendimento, sem dados identificáveis |  |

## 6. Quem acessa

Permissão no protótipo: `sa_ver`.

- Abre para: Adm. produto, Adm. organização, Gestor, Auditoria, B2C.
- Não abre para: Médico, Enfermagem, Integração TI.
- Sem acesso, a tela mostra "Seu perfil não tem acesso a esta área".

- Sem sa_pub, o botão Publicar dá lugar ao aviso de que quem publica é o gestor.
- Formatos de tempo real da equipe do produto abrem só para leitura no cliente.

## 7. Back-end

- Saída estruturada por tipo de campo (type, required_points, item, repeat).
- Função agente só com o parâmetro da organização ligado e nunca no B2C.

O que ainda não existe na API: criar o tipo e o serviço com dados de exemplo, atrás de uma chave desligada, e listar no fim o que o back precisa entregar.

## Pronto quando

- [ ] A tela bate com as fotos e as medidas em 1440×790, 1280×720 e 1920×1080, sem rolar a página.
- [ ] Em 390×844 e 768×1024 nada passa da largura.
- [ ] Publicar só libera depois de um teste; o Aviso fixo publica direto, porque não usa a Lya, mas exige o texto do aviso.
- [ ] Abrir um campo da lista faz a página rolar: é a única rolagem aceita aqui.
- [ ] Lista de seleção existe só no formato Tabela; ligada, pede para qual seção fixa do relatório vai o que foi marcado.
- [ ] Todas as ações da lista da seção 5 funcionam ou estão no resumo como dependência do back-end.
- [ ] Textos em português, inglês e espanhol nos arquivos de tradução do projeto.
- [ ] Teclado: Tab percorre tudo, foco visível, Esc fecha janelas e o foco volta para o botão de origem.
- [ ] Checagem de tipos, lint e testes da tela passam, sem quebrar os que já existiam.

Ao terminar, responda com: arquivos alterados, o que falta do back-end, o que ficou diferente do protótipo e por quê, e imagens da tela em 1440×790 e 1280×720. Não siga para a próxima tela.
