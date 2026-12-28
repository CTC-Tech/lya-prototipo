# Comando 27 de 48 · Configurações da organização

Leia antes `lya-comandos/00-REGRAS.md` e siga tudo o que está lá. Construa **somente esta tela** no projeto atual, em cima do código que já existe.

**Objetivo:** Parâmetros da organização.

## 1. Antes de escrever código

- Veja as fotos desta tela em `lya-comandos/fotos/`: `cfg-org-id.webp`, `cfg-org-end.webp`, `cfg-ger.webp`, `cfg-docu-cab.webp`, `cfg-docu-prev.webp`.
- Leia `lya-comandos/medidas/27-configuracoes.md` e `lya-comandos/textos/27-configuracoes.json`.
- No protótipo (`lya-comandos/referencia/prototipo-lya.html`), a tela é a rota `configuracoes`: abra o arquivo no navegador com `#configuracoes` no fim do endereço e escolha o perfil em "Protótipo › Ver como".
- Leia na `lya-comandos/referencia/lya-ao-vivo.html` só as seções: "19 · Configurações da organização"; "19 · Configurações: nova estrutura". O arquivo é grande: procure pelo título, não leia inteiro.
- Localize no projeto a página atual desta tela, com os componentes e serviços que ela usa, e entenda antes de mudar.

**Pare aqui e responda em até 15 linhas:** o que será reaproveitado, o que muda, quais dados a API já entrega e quais faltam. Espere o ok para continuar.

## 2. Como construir

- Coluna de 1040 px: título da seção à esquerda, campos à direita, rodapé com Cancelar e Salvar alterações.
- Três abas: Dados da organização, Configurações gerais e Documento. Dados da organização e Documento têm um segundo nível, com 2 partes cada.
- Avisos da plataforma e chaves por organização não ficam aqui: são da Lya Admin, outra plataforma. A especificação está no guia Lya ao vivo.

**Cuidados neste projeto**

- Calculadoras, anexos e resumo do último atendimento são ligados na Lya Admin, outra plataforma: não criar essas chaves aqui.

## 3. Estados que precisam existir

| Estado | Foto | Visto como | Observação |
|---|---|---|---|
| Dados da organização · Identidade e contato | `cfg-org-id.webp` | Administrador do produto |  |
| Dados da organização · Endereço | `cfg-org-end.webp` | Administrador do produto |  |
| Configurações gerais | `cfg-ger.webp` | Administrador do produto |  |
| Documento · Cabeçalho e rodapé | `cfg-docu-cab.webp` | Administrador do produto |  |
| Documento · Prévia | `cfg-docu-prev.webp` | Administrador do produto |  |

Além das fotos, trate também: carregando, lista ou conteúdo vazio, erro da API com "Tentar de novo" e sem permissão.

## 5. Tudo o que se clica

Lista tirada do protótipo. Para ver o que cada ação faz, procure `case "nome-da-acao"` no arquivo do protótipo. Ações do menu lateral e do botão "Protótipo" não entram. Nomes e números das linhas são dados fictícios.

**Configurações · Dados da organização · Identidade**

| Texto no protótipo | Ação | Quantas |  |
|---|---|---|---|
| Dados da organização / Configurações gerais / Documento | `co-tab` | 3× |  |
| Identidade e contato / Endereço | `co-sub` | 2× |  |
| Remover logo | `co-logo` |  |  |
| Cancelar | `co-cancel` |  | algum desativado neste estado |
| Salvar alterações | `co-save` |  | algum desativado neste estado |

**Configurações · Dados da organização · Endereço**

| Texto no protótipo | Ação | Quantas |  |
|---|---|---|---|
| Dados da organização / Configurações gerais / Documento | `co-tab` | 3× |  |
| Identidade e contato / Endereço | `co-sub` | 2× |  |
| Cancelar | `co-cancel` |  | algum desativado neste estado |
| Salvar alterações | `co-save` |  | algum desativado neste estado |

**Configurações · Configurações gerais**

| Texto no protótipo | Ação | Quantas |  |
|---|---|---|---|
| Dados da organização / Configurações gerais / Documento | `co-tab` | 3× |  |
| Alternar | `co-tg` | 3× |  |
| Últimas 36h / Sempre ativo | `co-jan` | 2× |  |
| Cancelar | `co-cancel` |  | algum desativado neste estado |
| Salvar alterações | `co-save` |  | algum desativado neste estado |

**Configurações · Documento · Cabeçalho e rodapé**

| Texto no protótipo | Ação | Quantas |  |
|---|---|---|---|
| Dados da organização / Configurações gerais / Documento | `co-tab` | 3× |  |
| Cabeçalho e rodapé / Prévia do documento | `co-sub` | 2× |  |
| Alternar | `co-tg` | 6× |  |
| Esquerda / Centro | `co-ali` | 2× |  |
| Restaurar Padrão Lya | `co-padrao` |  |  |
| Cancelar | `co-cancel` |  | algum desativado neste estado |
| Salvar alterações | `co-save` |  | algum desativado neste estado |

**Configurações · Documento · Prévia**

| Texto no protótipo | Ação | Quantas |  |
|---|---|---|---|
| Dados da organização / Configurações gerais / Documento | `co-tab` | 3× |  |
| Cabeçalho e rodapé / Prévia do documento | `co-sub` | 2× |  |
| Restaurar Padrão Lya | `co-padrao` |  |  |
| Cancelar | `co-cancel` |  | algum desativado neste estado |
| Salvar alterações | `co-save` |  | algum desativado neste estado |

**Campos e filtros**

Nomes de pessoas nas opções são fictícios; no produto, vêm da API.

**Configurações · Dados da organização · Identidade**

| Campo ou filtro | Tipo | Opções no protótipo | Texto de exemplo no campo | Obrigatório |
|---|---|---|---|---|
| Nome da organização * | texto |  |  |  |
| CPF / CNPJ | texto |  | 00.000.000/0000-00 |  |
| Telefone | texto |  | (00) 00000-0000 |  |
| E-mail corporativo | texto |  | nome@instituicao.com.br |  |

**Configurações · Dados da organização · Endereço**

| Campo ou filtro | Tipo | Opções no protótipo | Texto de exemplo no campo | Obrigatório |
|---|---|---|---|---|
| Rua / Logradouro | texto |  |  |  |
| CEP | texto |  | 00000-000 |  |
| Número | texto |  |  |  |
| Complemento | texto |  |  |  |
| Bairro | texto |  |  |  |
| Cidade | texto |  |  |  |
| UF | lista | Selecione / AC / AL / AP / AM / BA / CE / DF … (28 opções) |  |  |

**Configurações · Configurações gerais**

| Campo ou filtro | Tipo | Opções no protótipo | Texto de exemplo no campo | Obrigatório |
|---|---|---|---|---|
| Agente padrão | lista | Ortopedia · Cirurgia / Clínica Médica / Cardiologia / Pronto-socorro / Urologia / Centro cirúrgico |  |  |

## 6. Quem acessa

Permissão no protótipo: `cfg` (B2C, ou quem edita ou vê a organização, ou Integração).

- Abre para: Adm. produto, Adm. organização, Gestor, Auditoria, Integração TI, B2C.
- Não abre para: Médico, Enfermagem.
- Sem acesso, a tela mostra "Seu perfil não tem acesso a esta área".

- Administradores, gestor, auditoria, TI e B2C entram; o que cada um edita depende da permissão.
- No B2C fala em consultório, não em instituição.

## 7. Back-end

Nada novo identificado: usar os serviços que já existem. Se faltar algum dado, avisar em vez de inventar.

O que ainda não existe na API: criar o tipo e o serviço com dados de exemplo, atrás de uma chave desligada, e listar no fim o que o back precisa entregar.

## Pronto quando

- [ ] A tela bate com as fotos e as medidas em 1440×790, 1280×720 e 1920×1080, sem rolar a página.
- [ ] Em 390×844 e 768×1024 nada passa da largura.
- [ ] Salvar só acende quando algo muda.
- [ ] Sair com alteração pendente pede confirmação.
- [ ] Todas as ações da lista da seção 5 funcionam ou estão no resumo como dependência do back-end.
- [ ] Textos em português, inglês e espanhol nos arquivos de tradução do projeto.
- [ ] Teclado: Tab percorre tudo, foco visível, Esc fecha janelas e o foco volta para o botão de origem.
- [ ] Checagem de tipos, lint e testes da tela passam, sem quebrar os que já existiam.

Ao terminar, responda com: arquivos alterados, o que falta do back-end, o que ficou diferente do protótipo e por quê, e imagens da tela em 1440×790 e 1280×720. Não siga para a próxima tela.
