# Comando 10 de 48 · Pacientes

Leia antes `lya-comandos/00-REGRAS.md` e siga tudo o que está lá. Construa **somente esta tela** no projeto atual, em cima do código que já existe.

**Objetivo:** Achar o paciente e começar o atendimento.

## 1. Antes de escrever código

- Veja as fotos desta tela em `lya-comandos/fotos/`: `pacientes.webp`.
- Leia `lya-comandos/medidas/10-pacientes.md` e `lya-comandos/textos/10-pacientes.json`.
- No protótipo (`lya-comandos/referencia/prototipo-lya.html`), a tela é a rota `pacientes`: abra o arquivo no navegador com `#pacientes` no fim do endereço e escolha o perfil em "Protótipo › Ver como".
- Leia na `lya-comandos/referencia/lya-ao-vivo.html` só as seções: "09 · Pacientes". O arquivo é grande: procure pelo título, não leia inteiro.
- Localize no projeto a página atual desta tela, com os componentes e serviços que ela usa, e entenda antes de mudar.

**Pare aqui e responda em até 15 linhas:** o que será reaproveitado, o que muda, quais dados a API já entrega e quais faltam. Espere o ok para continuar.

## 2. Como construir

- Busca, setor e período (Hoje, Últimas 36 h, Todos) na mesma linha.
- Três ações por linha: Último atendimento, Ficha e Atender.

## 3. Estados que precisam existir

| Estado | Foto | Visto como | Observação |
|---|---|---|---|
| Lista | `pacientes.webp` | Médico |  |

Além das fotos, trate também: carregando, lista ou conteúdo vazio, erro da API com "Tentar de novo" e sem permissão.

## 5. Tudo o que se clica

Lista tirada do protótipo. Para ver o que cada ação faz, procure `case "nome-da-acao"` no arquivo do protótipo. Ações do menu lateral e do botão "Protótipo" não entram. Nomes e números das linhas são dados fictícios.

**Pacientes**

| Texto no protótipo | Ação | Quantas |  |
|---|---|---|---|
| Novo paciente | `reg-new` |  |  |
| Hoje / Últimas 36 h / Todos | `pcf` | 3× |  |
| Último atendimento | `pt-last` | 10× |  |
| Atender | `pt-atender` | 10× |  |
| Página anterior / 1 / 2 / 3 / Próxima página | `pg` | 5× | algum desativado neste estado |

**Campos e filtros**

Nomes de pessoas nas opções são fictícios; no produto, vêm da API.

**Pacientes**

| Campo ou filtro | Tipo | Opções no protótipo | Texto de exemplo no campo | Obrigatório |
|---|---|---|---|---|
| Buscar paciente | texto |  | Nome, setor ou ID externo |  |
| Setor | lista | Todos os setores / Ala A / Ala B / Ambulatório / Cardiologia / Pediatria / Pronto-socorro / UTI adulto … (9 opções) |  |  |
| Registros por página | lista | 10 / 25 / 50 |  |  |

## 6. Quem acessa

Permissão no protótipo: `clin` (qualquer permissão clínica).

- Abre para: Adm. produto, Adm. organização, Gestor, Médico, Enfermagem, Auditoria, B2C.
- Não abre para: Integração TI.
- Sem acesso, a tela mostra "Seu perfil não tem acesso a esta área".

- Médico vê só os pacientes dele.
- Auditoria e qualidade vê a lista, mas não atende.

## 7. Back-end

- Médico recebe só os pacientes dele: regra do servidor.

O que ainda não existe na API: criar o tipo e o serviço com dados de exemplo, atrás de uma chave desligada, e listar no fim o que o back precisa entregar.

## Pronto quando

- [ ] A tela bate com as fotos e as medidas em 1440×790, 1280×720 e 1920×1080, sem rolar a página.
- [ ] Em 390×844 e 768×1024 nada passa da largura.
- [ ] Novo paciente abre o cadastro em três passos.
- [ ] Todas as ações da lista da seção 5 funcionam ou estão no resumo como dependência do back-end.
- [ ] Textos em português, inglês e espanhol nos arquivos de tradução do projeto.
- [ ] Teclado: Tab percorre tudo, foco visível, Esc fecha janelas e o foco volta para o botão de origem.
- [ ] Checagem de tipos, lint e testes da tela passam, sem quebrar os que já existiam.

Ao terminar, responda com: arquivos alterados, o que falta do back-end, o que ficou diferente do protótipo e por quê, e imagens da tela em 1440×790 e 1280×720. Não siga para a próxima tela.
