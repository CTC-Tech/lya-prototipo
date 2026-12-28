# Comando 20 de 48 · Novo Prompt

Leia antes `lya-comandos/00-REGRAS.md` e siga tudo o que está lá. Construa **somente esta tela** no projeto atual, em cima do código que já existe.

**Objetivo:** Duplicar um Prompt pronto ou criar do zero.

## 1. Antes de escrever código

- Veja as fotos desta tela em `lya-comandos/fotos/`: `novo-0.webp`, `novo-zero.webp`, `novo-dup.webp`, `d-estruturar.webp`.
- Leia `lya-comandos/medidas/20-novo-prompt.md` e `lya-comandos/textos/20-novo-prompt.json`.
- No protótipo (`lya-comandos/referencia/prototipo-lya.html`), a tela é a rota `smartapp-novo`: abra o arquivo no navegador com `#smartapp-novo` no fim do endereço e escolha o perfil em "Protótipo › Ver como".
- Leia na `lya-comandos/referencia/lya-ao-vivo.html` só as seções: "10 · Prompts". O arquivo é grande: procure pelo título, não leia inteiro.
- Localize no projeto a página atual desta tela, com os componentes e serviços que ela usa, e entenda antes de mudar.

**Pare aqui e responda em até 15 linhas:** o que será reaproveitado, o que muda, quais dados a API já entrega e quais faltam. Espere o ok para continuar.

## 2. Como construir

- Passo 1: duas linhas largas, sem cartão. O destaque ao passar o mouse é só o fundo.
- Criar do zero: o que quer criar, descrição e PDF opcional. Esta caixa de texto é a exceção: branca com contorno suave.
- Duplicar: clicar na linha cria a cópia como rascunho e abre o editor.

## 3. Estados que precisam existir

| Estado | Foto | Visto como | Observação |
|---|---|---|---|
| Escolha | `novo-0.webp` | Administrador do produto |  |
| Criar do zero | `novo-zero.webp` | Administrador do produto |  |
| Duplicar | `novo-dup.webp` | Administrador do produto |  |

Além das fotos, trate também: carregando, lista ou conteúdo vazio, erro da API com "Tentar de novo" e sem permissão.

## 4. Janelas desta tela

| Janela | Foto | O que faz |
|---|---|---|
| Estruturar com a Lya | `d-estruturar.webp` | Avisa que os campos atuais são substituídos. |

## 5. Tudo o que se clica

Lista tirada do protótipo. Para ver o que cada ação faz, procure `case "nome-da-acao"` no arquivo do protótipo. Ações do menu lateral e do botão "Protótipo" não entram. Nomes e números das linhas são dados fictícios.

**Novo Prompt · escolha**

| Texto no protótipo | Ação | Quantas |  |
|---|---|---|---|
| Duplicar um Prompt existente Parta de um Prompt pronto (rela / Criar do zero Escolha o que quer criar e descreva com suas p | `nv-step` | 2× |  |

**Novo Prompt · criar do zero**

| Texto no protótipo | Ação | Quantas |  |
|---|---|---|---|
| Voltar | `nv-step` |  |  |
| Subir um PDF | `nv-pick` |  |  |
| Continuar | `nv-go` |  | algum desativado neste estado |

**Novo Prompt · duplicar**

| Texto no protótipo | Ação | Quantas |  |
|---|---|---|---|
| Voltar | `nv-step` |  |  |
| Triagem de risco do pacienteClassificação de risco e sinais  (e os demais da lista) | `nv-dup` | 10× |  |
| Página anterior / 1 / 2 / Próxima página | `pg` | 4× | algum desativado neste estado |

**Estruturar com a Lya**

| Texto no protótipo | Ação | Quantas |  |
|---|---|---|---|
| Sinais vitais em tabela / Perguntas que faltam / Classificação de risco / Evolução da dor / Medicações em uso / Material usado na cirurgia | `se-isug` | 6× |  |
| Estruturar com a Lya | `se-intent` |  |  |
| Cancelar | `close` |  |  |

**Campos e filtros**

Nomes de pessoas nas opções são fictícios; no produto, vêm da API.

**Novo Prompt · criar do zero**

| Campo ou filtro | Tipo | Opções no protótipo | Texto de exemplo no campo | Obrigatório |
|---|---|---|---|---|
| O que você quer criar? | lista | Relatório / Documento sob demanda (atestado, encaminhamento…) / Checklist de tempo real / Aviso fixo (texto da instituição, sem a Lya) / Função agente / Extrair informações (tempo real) / Risco do paciente (tempo real) / Classificar ou pontuar (tempo real) … (9 opções) |  |  |
| Descreva o que a Lya deve fazer | texto longo |  | Ex.: registrar os fatores de risco cardiovascular citados na consulta, |  |

**Novo Prompt · duplicar**

| Campo ou filtro | Tipo | Opções no protótipo | Texto de exemplo no campo | Obrigatório |
|---|---|---|---|---|
| Buscar Prompt para duplicar | texto |  | Buscar o Prompt que você quer copiar |  |
| Registros por página | lista | 10 / 25 / 50 |  |  |

**Estruturar com a Lya**

| Campo ou filtro | Tipo | Opções no protótipo | Texto de exemplo no campo | Obrigatório |
|---|---|---|---|---|
| Cole o texto ou escreva o que quer | texto longo |  | Cole um texto, um modelo de relatório ou um prompt antigo. Ex.: Queixa |  |

## 6. Quem acessa

Permissão no protótipo: `sa_criar`.

- Abre para: Adm. produto, Adm. organização, Gestor, B2C.
- Não abre para: Médico, Enfermagem, Auditoria, Integração TI.
- Sem acesso, a tela mostra "Seu perfil não tem acesso a esta área".

- Cliente cria Relatório, Documento sob demanda, Aviso fixo e Checklist de tempo real (sa_chk). Os demais formatos de tempo real são da equipe do produto (sa_rt).
- Função agente, só com o parâmetro ligado.

## 7. Back-end

- Montar o Prompt a partir de texto ou PDF: o protótipo só simula a espera.
- Validar no servidor quem cria cada tipo.

O que ainda não existe na API: criar o tipo e o serviço com dados de exemplo, atrás de uma chave desligada, e listar no fim o que o back precisa entregar.

## 8. Em aberto: não decidir sozinho

- Estruturação real do Novo Prompt com PDF: Ligar no back-end. (com Dev)

## Pronto quando

- [ ] A tela bate com as fotos e as medidas em 1440×790, 1280×720 e 1920×1080, sem rolar a página.
- [ ] Em 390×844 e 768×1024 nada passa da largura.
- [ ] Continuar só fica ativo com texto ou PDF; Aviso fixo é a exceção.
- [ ] A espera mostra os passos da estruturação e o editor abre já preenchido.
- [ ] Todas as ações da lista da seção 5 funcionam ou estão no resumo como dependência do back-end.
- [ ] Textos em português, inglês e espanhol nos arquivos de tradução do projeto.
- [ ] Teclado: Tab percorre tudo, foco visível, Esc fecha janelas e o foco volta para o botão de origem.
- [ ] Checagem de tipos, lint e testes da tela passam, sem quebrar os que já existiam.

Ao terminar, responda com: arquivos alterados, o que falta do back-end, o que ficou diferente do protótipo e por quê, e imagens da tela em 1440×790 e 1280×720. Não siga para a próxima tela.
