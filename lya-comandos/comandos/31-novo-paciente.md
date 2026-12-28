# Comando 31 de 48 · Novo paciente e questionário

Leia antes `lya-comandos/00-REGRAS.md` e siga tudo o que está lá. Construa **somente esta tela** no projeto atual, em cima do código que já existe.

**Objetivo:** Cadastro manual em três passos, com questionário que o paciente responde antes de chegar.

## 1. Antes de escrever código

- Veja as fotos desta tela em `lya-comandos/fotos/`: `cadastro-1.webp`, `cadastro-2.webp`, `cadastro-3.webp`, `questionario.webp`.
- Leia `lya-comandos/medidas/31-novo-paciente.md` e `lya-comandos/textos/31-novo-paciente.json`.
- No protótipo (`lya-comandos/referencia/prototipo-lya.html`), a tela é a rota `cadastro`: abra o arquivo no navegador com `#cadastro` no fim do endereço e escolha o perfil em "Protótipo › Ver como".
- Leia na `lya-comandos/referencia/lya-ao-vivo.html` só as seções: "02 · Home: iniciar atendimento"; "03 · Questionário feito durante a consulta". O arquivo é grande: procure pelo título, não leia inteiro.
- Localize no projeto a página atual desta tela, com os componentes e serviços que ela usa, e entenda antes de mudar.

**Pare aqui e responda em até 15 linhas:** o que será reaproveitado, o que muda, quais dados a API já entrega e quais faltam. Espere o ok para continuar.

## 2. Como construir

- Cartão centralizado de 940 px com trilha no topo, três passos e rodapé Voltar / Continuar.
- Passo 1: duas colunas; só o nome é obrigatório. Passo 2: modelo de questionário e 10 perguntas em duas colunas, com liga e desliga. Passo 3: quatro formas de envio, mensagem e resumo.
- O consentimento LGPD é sempre incluído e não desliga.

**Cuidados neste projeto**

- O consentimento LGPD é sempre incluído e não desliga.

## 3. Estados que precisam existir

| Estado | Foto | Visto como | Observação |
|---|---|---|---|
| 1. Dados do paciente | `cadastro-1.webp` | Médico |  |
| 2. Questionário | `cadastro-2.webp` | Médico |  |
| 3. Envio | `cadastro-3.webp` | Médico |  |
| O que o paciente vê | `questionario.webp` | Médico | Uma pergunta por tela, sem login. |

Além das fotos, trate também: carregando, lista ou conteúdo vazio, erro da API com "Tentar de novo" e sem permissão.

## 5. Tudo o que se clica

Lista tirada do protótipo. Para ver o que cada ação faz, procure `case "nome-da-acao"` no arquivo do protótipo. Ações do menu lateral e do botão "Protótipo" não entram. Nomes e números das linhas são dados fictícios.

**Novo paciente · 1. Dados do paciente**

| Texto no protótipo | Ação | Quantas |  |
|---|---|---|---|
| Continuar | `reg-next` |  |  |

**Novo paciente · 2. Questionário**

| Texto no protótipo | Ação | Quantas |  |
|---|---|---|---|
| Pré-atendimento geral / Dermatologia sugerido pelo motivo / Cardiologia | `reg-tpl` | 3× |  |
| Outros modelos… / Adicionar pergunta | `toast` | 2× |  |
| Alternar | `reg-q` | 10× |  |
| Voltar | `reg-back` |  |  |
| Continuar | `reg-next` |  |  |

**Novo paciente · 3. Envio**

| Texto no protótipo | Ação | Quantas |  |
|---|---|---|---|
| Enviar por WhatsApp Link seguro para o celular informado. Va / Enviar por e-mail Para o e-mail informado. / Preencher agora No tablet ou celular da recepção, com o paci / Durante o atendimento Abre o atendimento já com um check-lis | `reg-canal` | 4× |  |
| Ver como o paciente vê | `reg-preview` |  |  |
| Voltar | `reg-back` |  |  |
| Cadastrar e enviar | `reg-save` |  |  |

**Questionário que o paciente responde**

| Texto no protótipo | Ação | Quantas |  |
|---|---|---|---|
| Próxima | `qp-next` |  |  |

**Campos e filtros**

Nomes de pessoas nas opções são fictícios; no produto, vêm da API.

**Novo paciente · 1. Dados do paciente**

| Campo ou filtro | Tipo | Opções no protótipo | Texto de exemplo no campo | Obrigatório |
|---|---|---|---|---|
| Nome completo | texto |  | Ex.: Fernando Oliveira |  |
| Data de nascimento | texto |  | dd/mm/aaaa |  |
| Celular (WhatsApp) | texto |  | (00) 00000-0000 |  |
| E-mail opcional | texto |  | nome@email.com |  |
| CPF necessário para prescrever | texto |  | 000.000.000-00 |  |
| Motivo do atendimento opcional | texto |  |  |  |

**Questionário que o paciente responde**

| Campo ou filtro | Tipo | Opções no protótipo | Texto de exemplo no campo | Obrigatório |
|---|---|---|---|---|
| Resposta | texto longo |  | Escreva aqui |  |

## 6. Quem acessa

Permissão no protótipo: `at_criar`.

- Abre para: Adm. produto, Adm. organização, Gestor, Médico, Enfermagem, B2C.
- Não abre para: Auditoria, Integração TI.
- Sem acesso, a tela mostra "Seu perfil não tem acesso a esta área".

- Caminho principal para B2C e para organização sem integração.
- Só para quem pode atender.

## 7. Back-end

- Confirmar se o envio do questionário por link, WhatsApp e e-mail já existe; no protótipo é simulado.

O que ainda não existe na API: criar o tipo e o serviço com dados de exemplo, atrás de uma chave desligada, e listar no fim o que o back precisa entregar.

## Pronto quando

- [ ] A tela bate com as fotos e as medidas em 1440×790, 1280×720 e 1920×1080, sem rolar a página.
- [ ] Em 390×844 e 768×1024 nada passa da largura.
- [ ] O modelo sugerido acompanha o motivo do atendimento.
- [ ] Na visão do paciente nenhuma opção vem marcada.
- [ ] Todas as ações da lista da seção 5 funcionam ou estão no resumo como dependência do back-end.
- [ ] Textos em português, inglês e espanhol nos arquivos de tradução do projeto.
- [ ] Teclado: Tab percorre tudo, foco visível, Esc fecha janelas e o foco volta para o botão de origem.
- [ ] Checagem de tipos, lint e testes da tela passam, sem quebrar os que já existiam.

Ao terminar, responda com: arquivos alterados, o que falta do back-end, o que ficou diferente do protótipo e por quê, e imagens da tela em 1440×790 e 1280×720. Não siga para a próxima tela.
