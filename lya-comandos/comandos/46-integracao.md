# Comando 46 de 48 · Integração: monitoramento e agrupamento

Leia antes `lya-comandos/00-REGRAS.md` e siga tudo o que está lá. Construa **somente esta tela** no projeto atual, em cima do código que já existe.

**Objetivo:** Acompanhar as chamadas entre a Lya e o prontuário.

## 1. Antes de escrever código

- Veja as fotos desta tela em `lya-comandos/fotos/`: `int-req.webp`, `int-grp.webp`, `d-servicos.webp`, `d-payload.webp`.
- Leia `lya-comandos/medidas/46-integracao.md` e `lya-comandos/textos/46-integracao.json`.
- No protótipo (`lya-comandos/referencia/prototipo-lya.html`), a tela é a rota `integracao`: abra o arquivo no navegador com `#integracao` no fim do endereço e escolha o perfil em "Protótipo › Ver como".
- Leia na `lya-comandos/referencia/lya-ao-vivo.html` só as seções: "21 · Integração: monitoramento"; "21 · Integração: Agrupamento dos dados". O arquivo é grande: procure pelo título, não leia inteiro.
- Localize no projeto a página atual desta tela, com os componentes e serviços que ela usa, e entenda antes de mudar.

**Pare aqui e responda em até 15 linhas:** o que será reaproveitado, o que muda, quais dados a API já entrega e quais faltam. Espere o ok para continuar.

## 2. Como construir

- Indicadores, filtros numa linha (método, resultado, período) e tabela de 10.
- Agrupamento dos dados tem três partes: Ficha do paciente, Dados cirúrgicos e Outros dados recebidos.

**Cuidados neste projeto**

- O conteúdo da requisição só aparece para quem tem int_payload.

## 3. Estados que precisam existir

| Estado | Foto | Visto como | Observação |
|---|---|---|---|
| Monitoramento | `int-req.webp` | Administrador do produto |  |
| Agrupamento dos dados | `int-grp.webp` | Administrador do produto | Proposta. |

Além das fotos, trate também: carregando, lista ou conteúdo vazio, erro da API com "Tentar de novo" e sem permissão.

## 4. Janelas desta tela

| Janela | Foto | O que faz |
|---|---|---|
| Status dos serviços da integração | `d-servicos.webp` | Estado de cada componente e tráfego do período. |
| Detalhe da requisição | `d-payload.webp` | Painel lateral com a chamada, o erro e, para quem tem permissão, o conteúdo. |

## 5. Tudo o que se clica

Lista tirada do protótipo. Para ver o que cada ação faz, procure `case "nome-da-acao"` no arquivo do protótipo. Ações do menu lateral e do botão "Protótipo" não entram. Nomes e números das linhas são dados fictícios.

**Integração · Monitoramento**

| Texto no protótipo | Ação | Quantas |  |
|---|---|---|---|
| Status dos serviços / Gargalos / tempos | `mon-open` | 2× |  |
| GET / POST / PUT / PATCH / DELETE | `mon-met` | 5× |  |
| Sucesso / Erro cliente / Erro servidor | `mon-st` | 3× |  |
| Última hora / Hoje / Últimas 24h / 7 dias | `mon-per` | 4× |  |
| Atualizar a lista | `mon-ref` |  |  |
| Página anterior / 1 / 2 / 3 / Próxima página | `pg` | 5× | algum desativado neste estado |

**Status dos serviços da integração**

| Texto no protótipo | Ação | Quantas |  |
|---|---|---|---|
| 24h / 3 dias / 7 dias | `mon-win` | 3× |  |
| Atualizar | `mon-upd` |  |  |
| Fechar | `close` |  |  |

**Detalhe da requisição**

| Texto no protótipo | Ação | Quantas |  |
|---|---|---|---|
| Fechar | `close` |  |  |

**Campos e filtros**

Nomes de pessoas nas opções são fictícios; no produto, vêm da API.

**Integração · Monitoramento**

| Campo ou filtro | Tipo | Opções no protótipo | Texto de exemplo no campo | Obrigatório |
|---|---|---|---|---|
| De | data |  |  |  |
| até | data |  |  |  |
| Registros por página | lista | 10 / 25 / 50 |  |  |

## 6. Quem acessa

Permissão no protótipo: `int_view`.

- Abre para: Adm. produto, Adm. organização, Auditoria, Integração TI.
- Não abre para: Gestor, Médico, Enfermagem, B2C.
- Sem acesso, a tela mostra "Seu perfil não tem acesso a esta área".

- Administradores, auditoria e Integração TI.
- O conteúdo do payload só abre para Integração TI, e o acesso fica na Auditoria.

## 7. Back-end

- Agrupamento dos dados é fase 2: não construir agora; deixar a aba fora.

O que ainda não existe na API: criar o tipo e o serviço com dados de exemplo, atrás de uma chave desligada, e listar no fim o que o back precisa entregar.

## 8. Em aberto: não decidir sozinho

- Agrupamento dos dados (Integração): Fase 2: validar a viabilidade antes de construir. (com Dev)

## Pronto quando

- [ ] A tela bate com as fotos e as medidas em 1440×790, 1280×720 e 1920×1080, sem rolar a página.
- [ ] Em 390×844 e 768×1024 nada passa da largura.
- [ ] Agrupamento dos dados está marcado como Proposta: confirmar antes de construir.
- [ ] Todas as ações da lista da seção 5 funcionam ou estão no resumo como dependência do back-end.
- [ ] Textos em português, inglês e espanhol nos arquivos de tradução do projeto.
- [ ] Teclado: Tab percorre tudo, foco visível, Esc fecha janelas e o foco volta para o botão de origem.
- [ ] Checagem de tipos, lint e testes da tela passam, sem quebrar os que já existiam.

Ao terminar, responda com: arquivos alterados, o que falta do back-end, o que ficou diferente do protótipo e por quê, e imagens da tela em 1440×790 e 1280×720. Não siga para a próxima tela.
