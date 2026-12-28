# Comando 19 de 48 · Suporte

Leia antes `lya-comandos/00-REGRAS.md` e siga tudo o que está lá. Construa **somente esta tela** no projeto atual, em cima do código que já existe.

**Objetivo:** Abrir e acompanhar chamados.

## 1. Antes de escrever código

- Veja as fotos desta tela em `lya-comandos/fotos/`: `suporte.webp`, `d-chamado.webp`, `d-chamado-det.webp`.
- Leia `lya-comandos/medidas/19-suporte.md` e `lya-comandos/textos/19-suporte.json`.
- No protótipo (`lya-comandos/referencia/prototipo-lya.html`), a tela é a rota `suporte`: abra o arquivo no navegador com `#suporte` no fim do endereço e escolha o perfil em "Protótipo › Ver como".
- Leia na `lya-comandos/referencia/lya-ao-vivo.html` só as seções: "22 · Suporte". O arquivo é grande: procure pelo título, não leia inteiro.
- Localize no projeto a página atual desta tela, com os componentes e serviços que ela usa, e entenda antes de mudar.

**Pare aqui e responda em até 15 linhas:** o que será reaproveitado, o que muda, quais dados a API já entrega e quais faltam. Espere o ok para continuar.

## 2. Como construir

- Quatro indicadores que também filtram, abas, filtros e tabela.
- O chamado abre em painel lateral de 560 px.

## 3. Estados que precisam existir

| Estado | Foto | Visto como | Observação |
|---|---|---|---|
| Lista | `suporte.webp` | Administrador do produto |  |

Além das fotos, trate também: carregando, lista ou conteúdo vazio, erro da API com "Tentar de novo" e sem permissão.

## 4. Janelas desta tela

| Janela | Foto | O que faz |
|---|---|---|
| Abrir chamado | `d-chamado.webp` | Título, categoria, descrição e evidência. |
| Chamado (painel lateral) | `d-chamado-det.webp` | Painel lateral, altura inteira. |

## 5. Tudo o que se clica

Lista tirada do protótipo. Para ver o que cada ação faz, procure `case "nome-da-acao"` no arquivo do protótipo. Ações do menu lateral e do botão "Protótipo" não entram. Nomes e números das linhas são dados fictícios.

**Suporte**

| Texto no protótipo | Ação | Quantas |  |
|---|---|---|---|
| Abrir chamado | `sp-new` |  |  |
| 3 Total de chamados Todos os períodos / 0 Em aberto Aguardando análise / 0 Em atendimento Sendo trabalhados / 3 Resolvidos Resolvidos e fechados | `sp-kp` | 4× |  |
| Todos 3 / Aguardando você 1 / Em andamento 0 / Resolvidos 3 | `sp-tab` | 4× |  |
| #LYA-0004 Não consigo criar Prompt Não consigo Dúvida Resolv / #LYA-0003 Erro na sumarização Não gerou relatório Erro Fecha / #LYA-0002 Meu microfone não funciona Nova respostaSuporte re | `sp-open` | 3× |  |

**Abrir chamado**

| Texto no protótipo | Ação | Quantas |  |
|---|---|---|---|
| Cancelar | `close` |  |  |
| Enviar chamado | `sp-send` |  |  |

**Chamado (painel lateral)**

| Texto no protótipo | Ação | Quantas |  |
|---|---|---|---|
| Excluir chamado | `sp-del` |  |  |
| Fechar | `close` |  |  |
| Ver detalhes | `sp-det` |  |  |
| Enviar | `sp-reply` |  |  |

**Campos e filtros**

Nomes de pessoas nas opções são fictícios; no produto, vêm da API.

**Suporte**

| Campo ou filtro | Tipo | Opções no protótipo | Texto de exemplo no campo | Obrigatório |
|---|---|---|---|---|
| Buscar chamado | texto |  | Buscar chamado... |  |
| Categoria | lista | Todas as categorias / Erro / Dúvida / Acesso / Lentidão / Outro / Financeiro / Integração |  |  |
| Status | lista | Todos os status / Aberto / Em Análise / Em Atendimento / Aguardando / Resolvido / Fechado sem retorno |  |  |
| Ordenar por | lista | Mais recentes primeiro / Mais antigos primeiro |  |  |

**Abrir chamado**

| Campo ou filtro | Tipo | Opções no protótipo | Texto de exemplo no campo | Obrigatório |
|---|---|---|---|---|
| Título * | texto |  | Resumo curto do problema... |  |
| Categoria * | lista | Selecione uma categoria / Erro / Dúvida / Acesso / Lentidão / Outro / Financeiro / Integração |  |  |
| Descrição detalhada * | texto longo |  |  |  |
| Arraste arquivos aqui ou clique para selecionar PNG, JPG, PDF, MP4 · a | arquivo |  |  |  |

**Chamado (painel lateral)**

| Campo ou filtro | Tipo | Opções no protótipo | Texto de exemplo no campo | Obrigatório |
|---|---|---|---|---|
| Responder ao chamado | texto longo |  |  |  |
| Anexar | arquivo |  |  |  |

## 6. Quem acessa

Permissão no protótipo: `sup_list`.

- Abre para: Adm. produto, Adm. organização, Gestor, Médico, Enfermagem, Auditoria, Integração TI, B2C.
- Não abre para: ninguém.
- Sem acesso, a tela mostra "Seu perfil não tem acesso a esta área".

- Todos os perfis.

## 7. Back-end

Nada novo identificado: usar os serviços que já existem. Se faltar algum dado, avisar em vez de inventar.

O que ainda não existe na API: criar o tipo e o serviço com dados de exemplo, atrás de uma chave desligada, e listar no fim o que o back precisa entregar.

## Pronto quando

- [ ] A tela bate com as fotos e as medidas em 1440×790, 1280×720 e 1920×1080, sem rolar a página.
- [ ] Em 390×844 e 768×1024 nada passa da largura.
- [ ] Resposta nova aparece como etiqueta na linha.
- [ ] Todas as ações da lista da seção 5 funcionam ou estão no resumo como dependência do back-end.
- [ ] Textos em português, inglês e espanhol nos arquivos de tradução do projeto.
- [ ] Teclado: Tab percorre tudo, foco visível, Esc fecha janelas e o foco volta para o botão de origem.
- [ ] Checagem de tipos, lint e testes da tela passam, sem quebrar os que já existiam.

Ao terminar, responda com: arquivos alterados, o que falta do back-end, o que ficou diferente do protótipo e por quê, e imagens da tela em 1440×790 e 1280×720. Não siga para a próxima tela.
