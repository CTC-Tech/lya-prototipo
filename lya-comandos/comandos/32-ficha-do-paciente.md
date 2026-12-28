# Comando 32 de 48 · Ficha do paciente

Leia antes `lya-comandos/00-REGRAS.md` e siga tudo o que está lá. Construa **somente esta tela** no projeto atual, em cima do código que já existe.

**Objetivo:** Resumo, exames e cadastro do paciente em três abas.

## 1. Antes de escrever código

- Veja as fotos desta tela em `lya-comandos/fotos/`: `paciente-res.webp`, `paciente-exa.webp`, `paciente-cad.webp`.
- Leia `lya-comandos/medidas/32-ficha-do-paciente.md` e `lya-comandos/textos/32-ficha-do-paciente.json`.
- No protótipo (`lya-comandos/referencia/prototipo-lya.html`), a tela é a rota `paciente`. Ela depende de um passo anterior: abra Pacientes › Ficha.
- Leia na `lya-comandos/referencia/lya-ao-vivo.html` só as seções: "09 · Pacientes". O arquivo é grande: procure pelo título, não leia inteiro.
- Localize no projeto a página atual desta tela, com os componentes e serviços que ela usa, e entenda antes de mudar.

**Pare aqui e responda em até 15 linhas:** o que será reaproveitado, o que muda, quais dados a API já entrega e quais faltam. Espere o ok para continuar.

## 2. Como construir

- Aqui os cartões são aceitos porque separam dados de origens diferentes, com contorno muito suave.
- Cada campo do Cadastro mostra a origem: Prontuário ou Manual, com data e autor.

## 3. Estados que precisam existir

| Estado | Foto | Visto como | Observação |
|---|---|---|---|
| Resumo clínico | `paciente-res.webp` | Médico |  |
| Exames e linha do tempo | `paciente-exa.webp` | Médico |  |
| Cadastro | `paciente-cad.webp` | Médico |  |

Além das fotos, trate também: carregando, lista ou conteúdo vazio, erro da API com "Tentar de novo" e sem permissão.

## 5. Tudo o que se clica

Lista tirada do protótipo. Para ver o que cada ação faz, procure `case "nome-da-acao"` no arquivo do protótipo. Ações do menu lateral e do botão "Protótipo" não entram. Nomes e números das linhas são dados fictícios.

**Paciente · Resumo clínico**

| Texto no protótipo | Ação | Quantas |  |
|---|---|---|---|
| Último atendimento | `pt-last` |  |  |
| atualizar | `toast` |  |  |

**Paciente · Exames e linha do tempo**

| Texto no protótipo | Ação | Quantas |  |
|---|---|---|---|
| Último atendimento | `pt-last` |  |  |

**Paciente · Cadastro**

| Texto no protótipo | Ação | Quantas |  |
|---|---|---|---|
| Último atendimento | `pt-last` |  |  |
| sincronizar agora | `toast` |  |  |
| Editar ficha | `ficha-edit` |  |  |

**Campos e filtros**

Nomes de pessoas nas opções são fictícios; no produto, vêm da API.

**Paciente · Exames e linha do tempo**

| Campo ou filtro | Tipo | Opções no protótipo | Texto de exemplo no campo | Obrigatório |
|---|---|---|---|---|
| Enviar anexo | arquivo |  |  |  |

## 6. Quem acessa

Permissão no protótipo: `clin` (qualquer permissão clínica).

- Abre para: Adm. produto, Adm. organização, Gestor, Médico, Enfermagem, Auditoria, B2C.
- Não abre para: Integração TI.
- Sem acesso, a tela mostra "Seu perfil não tem acesso a esta área".

- Exames dependem de at_exam.
- Iniciar atendimento só aparece para quem pode atender.

## 7. Back-end

- Origem de cada dado (Prontuário ou Manual), com data e autor.

O que ainda não existe na API: criar o tipo e o serviço com dados de exemplo, atrás de uma chave desligada, e listar no fim o que o back precisa entregar.

## Pronto quando

- [ ] A tela bate com as fotos e as medidas em 1440×790, 1280×720 e 1920×1080, sem rolar a página.
- [ ] Em 390×844 e 768×1024 nada passa da largura.
- [ ] CPF e telefone aparecem mascarados.
- [ ] Todas as ações da lista da seção 5 funcionam ou estão no resumo como dependência do back-end.
- [ ] Textos em português, inglês e espanhol nos arquivos de tradução do projeto.
- [ ] Teclado: Tab percorre tudo, foco visível, Esc fecha janelas e o foco volta para o botão de origem.
- [ ] Checagem de tipos, lint e testes da tela passam, sem quebrar os que já existiam.

Ao terminar, responda com: arquivos alterados, o que falta do back-end, o que ficou diferente do protótipo e por quê, e imagens da tela em 1440×790 e 1280×720. Não siga para a próxima tela.
