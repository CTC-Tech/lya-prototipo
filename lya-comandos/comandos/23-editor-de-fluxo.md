# Comando 23 de 48 · Editar fluxo

Leia antes `lya-comandos/00-REGRAS.md` e siga tudo o que está lá. Construa **somente esta tela** no projeto atual, em cima do código que já existe.

**Objetivo:** Ligar as etapas e escolher o que cada uma recebe.

## 1. Antes de escrever código

- Veja as fotos desta tela em `lya-comandos/fotos/`: `fluxo-enc.webp`, `fluxo-det.webp`, `d-excluir.webp`.
- Leia `lya-comandos/medidas/23-editor-de-fluxo.md` e `lya-comandos/textos/23-editor-de-fluxo.json`.
- No protótipo (`lya-comandos/referencia/prototipo-lya.html`), a tela é a rota `fluxo`. Ela depende de um passo anterior: abra Fluxos e clique em um fluxo.
- Leia na `lya-comandos/referencia/lya-ao-vivo.html` só as seções: "Tabelas clínicas, Fluxos e fonte dos itens"; "O que a IA recebe em cada etapa do fluxo". O arquivo é grande: procure pelo título, não leia inteiro.
- Localize no projeto a página atual desta tela, com os componentes e serviços que ela usa, e entenda antes de mudar.

**Pare aqui e responda em até 15 linhas:** o que será reaproveitado, o que muda, quais dados a API já entrega e quais faltam. Espere o ok para continuar.

## 2. Como construir

- Encadeamento: lista de Prompts à esquerda, quadro ao centro e painel da etapa à direita. O quadro ocupa a altura que sobra.
- A lista de Prompts rola por dentro: é a exceção, por ser uma paleta.

**Cuidados neste projeto**

- Manter a biblioteca de fluxo que o projeto já usa.

## 3. Estados que precisam existir

| Estado | Foto | Visto como | Observação |
|---|---|---|---|
| Encadeamento | `fluxo-enc.webp` | Administrador do produto |  |
| Detalhes | `fluxo-det.webp` | Administrador do produto |  |

Além das fotos, trate também: carregando, lista ou conteúdo vazio, erro da API com "Tentar de novo" e sem permissão.

## 4. Janelas desta tela

| Janela | Foto | O que faz |
|---|---|---|
| Confirmar exclusão | `d-excluir.webp` | Padrão de toda confirmação que apaga: o que muda, Cancelar e a ação em vermelho suave. |

## 5. Tudo o que se clica

Lista tirada do protótipo. Para ver o que cada ação faz, procure `case "nome-da-acao"` no arquivo do protótipo. Ações do menu lateral e do botão "Protótipo" não entram. Nomes e números das linhas são dados fictícios.

**Editar fluxo · Encadeamento**

| Texto no protótipo | Ação | Quantas |  |
|---|---|---|---|
| Voltar / Cancelar | `fx-cancel` | 2× |  |
| Encadeamento / Detalhes | `ed-tab` | 2× |  |
| Validar fluxo | `fx-val` |  |  |
| Limpar | `fx-clr` |  |  |
| Preview / Etapa | `fx-pn` | 3× |  |
| Prompt / Função agente | `fx-ptab` | 2× |  |
| Triagem de risco do paciente Tempo real / Alergias Tempo real / Hipóteses diagnósticas Tempo real / Fatores de risco cardiovascular Tempo real / Sugestões de perguntas Tempo real / Check-list cirúrgico Tempo real / Relatório clínico Relatório · já está no fluxo / Evolução estruturada Relatório / Descrição cirúrgica Relatório | `fx-add` | 14× | algum desativado neste estado |
| Relatório clínico Prompt · Relatório Início do fluxo 3 / Pedido de exames Prompt · Relatório Resultado final 2 / Diagnósticos (CID-10) Prompt · Relatório Resultado final 2 | `fx-sel` | 3× |  |
| Remover Relatório clínico / Remover Pedido de exames / Remover Diagnósticos (CID-10) | `fx-rm` | 3× |  |
| Excluir fluxo | `fx-del` |  |  |
| Atualizar | `fx-save` |  | algum desativado neste estado |

**Editar fluxo · Detalhes**

| Texto no protótipo | Ação | Quantas |  |
|---|---|---|---|
| Voltar / Cancelar | `fx-cancel` | 2× |  |
| Encadeamento / Detalhes | `ed-tab` | 2× |  |
| Cardiologia | `ag-ed` |  |  |
| Excluir fluxo | `fx-del` |  |  |
| Atualizar | `fx-save` |  | algum desativado neste estado |

**Confirmar exclusão**

| Texto no protótipo | Ação | Quantas |  |
|---|---|---|---|
| Cancelar | `close` |  |  |
| Excluir | `gdlg-ok` |  |  |

**Campos e filtros**

Nomes de pessoas nas opções são fictícios; no produto, vêm da API.

**Editar fluxo · Encadeamento**

| Campo ou filtro | Tipo | Opções no protótipo | Texto de exemplo no campo | Obrigatório |
|---|---|---|---|---|
| Buscar | texto |  | Buscar |  |
| Momento | lista | Todos os momentos / Tempo real / Relatório / Documento |  |  |

**Editar fluxo · Detalhes**

| Campo ou filtro | Tipo | Opções no protótipo | Texto de exemplo no campo | Obrigatório |
|---|---|---|---|---|
| Nome do fluxo * | texto |  |  |  |
| Destino * | lista | Tempo real / Relatório / Documento |  |  |
| Status | lista | Rascunho / Publicado |  |  |
| Descrição | texto longo |  |  |  |

## 6. Quem acessa

Permissão no protótipo: `fx_ver`.

- Abre para: Adm. produto, Adm. organização, Gestor, Auditoria.
- Não abre para: Médico, Enfermagem, Integração TI, B2C.
- Sem acesso, a tela mostra "Seu perfil não tem acesso a esta área".

- Mesma permissão da lista de fluxos.

## 7. Back-end

Nada novo identificado: usar os serviços que já existem. Se faltar algum dado, avisar em vez de inventar.

O que ainda não existe na API: criar o tipo e o serviço com dados de exemplo, atrás de uma chave desligada, e listar no fim o que o back precisa entregar.

## Pronto quando

- [ ] A tela bate com as fotos e as medidas em 1440×790, 1280×720 e 1920×1080, sem rolar a página.
- [ ] Em 390×844 e 768×1024 nada passa da largura.
- [ ] Criar sem nome leva para a aba Detalhes; sem etapa, para Encadeamento. A aba com erro ganha um ponto.
- [ ] Só fluxo válido pode ser publicado.
- [ ] Todas as ações da lista da seção 5 funcionam ou estão no resumo como dependência do back-end.
- [ ] Textos em português, inglês e espanhol nos arquivos de tradução do projeto.
- [ ] Teclado: Tab percorre tudo, foco visível, Esc fecha janelas e o foco volta para o botão de origem.
- [ ] Checagem de tipos, lint e testes da tela passam, sem quebrar os que já existiam.

Ao terminar, responda com: arquivos alterados, o que falta do back-end, o que ficou diferente do protótipo e por quê, e imagens da tela em 1440×790 e 1280×720. Não siga para a próxima tela.
