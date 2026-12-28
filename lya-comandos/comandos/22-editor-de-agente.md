# Comando 22 de 48 · Editor de agente

Leia antes `lya-comandos/00-REGRAS.md` e siga tudo o que está lá. Construa **somente esta tela** no projeto atual, em cima do código que já existe.

**Objetivo:** Definir o que o agente faz, em que ordem e com quais recursos.

## 1. Antes de escrever código

- Veja as fotos desta tela em `lya-comandos/fotos/`: `agente-rt.webp`, `agente-rel.webp`, `d-agente.webp`.
- Leia `lya-comandos/medidas/22-editor-de-agente.md` e `lya-comandos/textos/22-editor-de-agente.json`.
- No protótipo (`lya-comandos/referencia/prototipo-lya.html`), a tela é a rota `assistente`. Ela depende de um passo anterior: abra Agentes e clique em um agente.
- Leia na `lya-comandos/referencia/lya-ao-vivo.html` só as seções: "11 · Agentes"; "Dois tipos de agente: tempo real e relatório". O arquivo é grande: procure pelo título, não leia inteiro.
- Localize no projeto a página atual desta tela, com os componentes e serviços que ela usa, e entenda antes de mudar.

**Pare aqui e responda em até 15 linhas:** o que será reaproveitado, o que muda, quais dados a API já entrega e quais faltam. Espere o ok para continuar.

## 2. Como construir

- Cabeçalho com Voltar, Duplicar, Excluir e Salvar.
- Identidade e acesso numa linha: nome, descrição e grupos.
- Tempo real: Estrutura do atendimento à esquerda, Recursos e Integrações externas à direita, em interruptores sem divisória.
- Relatório: Relatório e Documentos lado a lado.
- Cada bloco tem Inserir e Inserir fluxo. O item de fluxo mostra o botão Abrir fluxo.

**Cuidados neste projeto**

- O atalho Abrir fluxo aparece quando o agente usa um fluxo.
- Agente com Fluxo cirúrgico mantém Dados Clínicos sempre ligado.

## 3. Estados que precisam existir

| Estado | Foto | Visto como | Observação |
|---|---|---|---|
| Tempo real | `agente-rt.webp` | Administrador do produto |  |
| Relatório | `agente-rel.webp` | Administrador do produto |  |

Além das fotos, trate também: carregando, lista ou conteúdo vazio, erro da API com "Tentar de novo" e sem permissão.

## 4. Janelas desta tela

| Janela | Foto | O que faz |
|---|---|---|
| Prompts do agente | `d-agente.webp` | Prompts do agente, na ordem em que rodam. |

## 5. Tudo o que se clica

Lista tirada do protótipo. Para ver o que cada ação faz, procure `case "nome-da-acao"` no arquivo do protótipo. Ações do menu lateral e do botão "Protótipo" não entram. Nomes e números das linhas são dados fictícios.

**Editor de agente · tempo real**

| Texto no protótipo | Ação | Quantas |  |
|---|---|---|---|
| Duplicar | `ag-dup` |  |  |
| Excluir / Grupo | `gdlg` | 2× |  |
| Salvar | `ag-save` |  |  |
| Subir Check-list cirúrgico / Descer Check-list cirúrgico / Subir Sugestões de OPME / Descer Sugestões de OPME / Subir Fique atento! / Descer Fique atento! | `agi-mv` | 6× | algum desativado neste estado |
| Remover Check-list cirúrgico / Remover Sugestões de OPME / Remover Fique atento! | `agi-rm` | 3× |  |
| Inserir | `agi-open` |  |  |
| Inserir fluxo | `agi-fx` |  |  |
| Alternar | `agf` | 8× | algum desativado neste estado |

**Editor de agente · relatório**

| Texto no protótipo | Ação | Quantas |  |
|---|---|---|---|
| Duplicar | `ag-dup` |  |  |
| Excluir / Grupo | `gdlg` | 2× |  |
| Salvar | `ag-save` |  |  |
| Subir Relatório clínico / Descer Relatório clínico / Subir Evolução estruturada / Descer Evolução estruturada / Subir Conduta estratificada / Descer Conduta estratificada / Subir Pedido de exames e CID / Descer Pedido de exames e CID / Subir Atestado | `agi-mv` | 12× | algum desativado neste estado |
| Remover Relatório clínico / Remover Evolução estruturada / Remover Conduta estratificada / Remover Pedido de exames e CID / Remover Atestado / Remover Encaminhamento | `agi-rm` | 6× |  |
| Abrir fluxo | `fx-open` |  |  |
| Inserir | `agi-open` | 2× |  |
| Inserir fluxo | `agi-fx` | 2× |  |

**Prompts do agente**

| Texto no protótipo | Ação | Quantas |  |
|---|---|---|---|
| Fechar | `close` |  |  |
| Abrir agente | `agp-open` |  |  |

**Campos e filtros**

Nomes de pessoas nas opções são fictícios; no produto, vêm da API.

**Editor de agente · tempo real**

| Campo ou filtro | Tipo | Opções no protótipo | Texto de exemplo no campo | Obrigatório |
|---|---|---|---|---|
| Nome * | texto |  |  |  |
| Descrição * | texto |  | Quando usar este agente |  |

**Editor de agente · relatório**

| Campo ou filtro | Tipo | Opções no protótipo | Texto de exemplo no campo | Obrigatório |
|---|---|---|---|---|
| Nome * | texto |  |  |  |
| Descrição * | texto |  | Quando usar este agente |  |

## 6. Quem acessa

Permissão no protótipo: `as_ver`.

- Abre para: Adm. produto, Adm. organização, Gestor, Auditoria, B2C.
- Não abre para: Médico, Enfermagem, Integração TI.
- Sem acesso, a tela mostra "Seu perfil não tem acesso a esta área".

- Quem tem as_edit edita.

## 7. Back-end

Nada novo identificado: usar os serviços que já existem. Se faltar algum dado, avisar em vez de inventar.

O que ainda não existe na API: criar o tipo e o serviço com dados de exemplo, atrás de uma chave desligada, e listar no fim o que o back precisa entregar.

## Pronto quando

- [ ] A tela bate com as fotos e as medidas em 1440×790, 1280×720 e 1920×1080, sem rolar a página.
- [ ] Em 390×844 e 768×1024 nada passa da largura.
- [ ] Os agentes não se relacionam mais: não existe campo ligando um agente a outro.
- [ ] Salvar cobra nome, descrição e ao menos um grupo.
- [ ] Com Fluxo cirúrgico ligado, Dados Clínicos fica ligado e travado.
- [ ] Todas as ações da lista da seção 5 funcionam ou estão no resumo como dependência do back-end.
- [ ] Textos em português, inglês e espanhol nos arquivos de tradução do projeto.
- [ ] Teclado: Tab percorre tudo, foco visível, Esc fecha janelas e o foco volta para o botão de origem.
- [ ] Checagem de tipos, lint e testes da tela passam, sem quebrar os que já existiam.

Ao terminar, responda com: arquivos alterados, o que falta do back-end, o que ficou diferente do protótipo e por quê, e imagens da tela em 1440×790 e 1280×720. Não siga para a próxima tela.
