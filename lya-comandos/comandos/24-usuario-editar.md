# Comando 24 de 48 · Adicionar e editar usuário

Leia antes `lya-comandos/00-REGRAS.md` e siga tudo o que está lá. Construa **somente esta tela** no projeto atual, em cima do código que já existe.

**Objetivo:** Cadastro em três abas, para caber na tela.

## 1. Antes de escrever código

- Veja as fotos desta tela em `lya-comandos/fotos/`: `usuario-dados.webp`, `usuario-reg.webp`, `usuario-end.webp`.
- Leia `lya-comandos/medidas/24-usuario-editar.md` e `lya-comandos/textos/24-usuario-editar.json`.
- No protótipo (`lya-comandos/referencia/prototipo-lya.html`), a tela é a rota `usuario`: abra o arquivo no navegador com `#usuario` no fim do endereço e escolha o perfil em "Protótipo › Ver como".
- Leia na `lya-comandos/referencia/lya-ao-vivo.html` só as seções: "14 · Usuários: cadastro e edição"; "14 · Usuários: ajustes de padrão e validação"; "Validação do cadastro de usuário". O arquivo é grande: procure pelo título, não leia inteiro.
- Localize no projeto a página atual desta tela, com os componentes e serviços que ela usa, e entenda antes de mudar.

**Pare aqui e responda em até 15 linhas:** o que será reaproveitado, o que muda, quais dados a API já entrega e quais faltam. Espere o ok para continuar.

## 2. Como construir

- Título da seção à esquerda (230 px) e campos à direita, em duas ou três colunas.
- A mesma tela serve para criar (usuario-novo) e editar.

## 3. Estados que precisam existir

| Estado | Foto | Visto como | Observação |
|---|---|---|---|
| Dados e contato | `usuario-dados.webp` | Administrador do produto |  |
| Registro e acesso | `usuario-reg.webp` | Administrador do produto |  |
| Endereço | `usuario-end.webp` | Administrador do produto | Opcional. |

Além das fotos, trate também: carregando, lista ou conteúdo vazio, erro da API com "Tentar de novo" e sem permissão.

## 5. Tudo o que se clica

Lista tirada do protótipo. Para ver o que cada ação faz, procure `case "nome-da-acao"` no arquivo do protótipo. Ações do menu lateral e do botão "Protótipo" não entram. Nomes e números das linhas são dados fictícios.

**Usuário · Dados e contato**

| Texto no protótipo | Ação | Quantas |  |
|---|---|---|---|
| Voltar / Cancelar | `uw-cancel` | 2× |  |
| Dados e contato / Registro e acesso / Endereço | `ed-tab` | 3× |  |
| Atualizar | `uw-save` |  | algum desativado neste estado |

**Usuário · Registro e acesso**

| Texto no protótipo | Ação | Quantas |  |
|---|---|---|---|
| Voltar / Cancelar | `uw-cancel` | 2× |  |
| Dados e contato / Registro e acesso / Endereço | `ed-tab` | 3× |  |
| Atualizar | `uw-save` |  | algum desativado neste estado |

**Usuário · Endereço**

| Texto no protótipo | Ação | Quantas |  |
|---|---|---|---|
| Voltar / Cancelar | `uw-cancel` | 2× |  |
| Dados e contato / Registro e acesso / Endereço | `ed-tab` | 3× |  |
| Atualizar | `uw-save` |  | algum desativado neste estado |

**Campos e filtros**

Nomes de pessoas nas opções são fictícios; no produto, vêm da API.

**Usuário · Dados e contato**

| Campo ou filtro | Tipo | Opções no protótipo | Texto de exemplo no campo | Obrigatório |
|---|---|---|---|---|
| Nome completo * | texto |  | Ex.: Helena Duarte Vieira |  |
| Data de nascimento * | texto |  | dd/mm/aaaa |  |
| CPF * | texto |  | 000.000.000-00 |  |
| E-mail * | texto |  | nome@instituicao.com.br |  |
| Telefone * | texto |  | (00) 00000-0000 |  |

**Usuário · Registro e acesso**

| Campo ou filtro | Tipo | Opções no protótipo | Texto de exemplo no campo | Obrigatório |
|---|---|---|---|---|
| Profissão * | lista | Selecione / Enfermeiro / Fisioterapeuta / Nutricionista / Psicólogo / Tecnologia da Informação (TI) / Médico / Assistente Social … (9 opções) |  |  |
| Especialidade * | lista | Selecione / Clínico geral / Cardiologista / Dermatologista / Endocrinologista / Ginecologista / Neurologista / Oftalmologista … (30 opções) |  |  |
| Tipo de registro * | lista | Selecione / CRM / CRO / CRF / CRN / COREN / CRP / CREFITO … (11 opções) |  |  |
| Número do registro * | texto |  |  |  |
| UF do registro * | lista | Selecione / AC / AL / AP / AM / BA / CE / DF … (28 opções) |  |  |
| Grupo * | lista | Selecione / Padrão (padrão) / Neurocirurgia / Oftalmologia / Urologia / Cardiologia / Dermatologia / Endocrinologia … (35 opções) |  |  |
| Perfil e permissão * | lista | Selecione / Administrador produto / Administrador da organização / Gestor clínico / Médico (padrão) / Enfermagem / Auditoria e qualidade / Integração TI |  |  |
| Status * | lista | Selecione / Ativo / Inativo |  |  |
| Usuário de prontuário | texto |  |  |  |
| Agente padrão | lista | Selecione um agente / Ortopedia · Cirurgia / Clínica Médica / Cardiologia / Pronto-socorro / Urologia / Centro cirúrgico |  |  |

**Usuário · Endereço**

| Campo ou filtro | Tipo | Opções no protótipo | Texto de exemplo no campo | Obrigatório |
|---|---|---|---|---|
| Rua | texto |  |  |  |
| CEP | texto |  | 00000-000 |  |
| Número | texto |  |  |  |
| Complemento | texto |  |  |  |
| Bairro | texto |  |  |  |
| Cidade | texto |  |  |  |
| Estado | lista | Selecione / AC / AL / AP / AM / BA / CE / DF … (28 opções) |  |  |

## 6. Quem acessa

Permissão no protótipo: `us_list`.

- Abre para: Adm. produto, Adm. organização, Gestor, Auditoria, Integração TI.
- Não abre para: Médico, Enfermagem, B2C.
- Sem acesso, a tela mostra "Seu perfil não tem acesso a esta área".

- Só administradores salvam.

## 7. Back-end

Nada novo identificado: usar os serviços que já existem. Se faltar algum dado, avisar em vez de inventar.

O que ainda não existe na API: criar o tipo e o serviço com dados de exemplo, atrás de uma chave desligada, e listar no fim o que o back precisa entregar.

## Pronto quando

- [ ] A tela bate com as fotos e as medidas em 1440×790, 1280×720 e 1920×1080, sem rolar a página.
- [ ] Em 390×844 e 768×1024 nada passa da largura.
- [ ] Salvar valida as três abas, abre a que tem erro, foca o primeiro campo e marca a aba com um ponto.
- [ ] CPF, e-mail e telefone são validados; trocar a profissão troca o tipo de registro.
- [ ] Todas as ações da lista da seção 5 funcionam ou estão no resumo como dependência do back-end.
- [ ] Textos em português, inglês e espanhol nos arquivos de tradução do projeto.
- [ ] Teclado: Tab percorre tudo, foco visível, Esc fecha janelas e o foco volta para o botão de origem.
- [ ] Checagem de tipos, lint e testes da tela passam, sem quebrar os que já existiam.

Ao terminar, responda com: arquivos alterados, o que falta do back-end, o que ficou diferente do protótipo e por quê, e imagens da tela em 1440×790 e 1280×720. Não siga para a próxima tela.
