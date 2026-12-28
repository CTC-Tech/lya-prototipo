# Comando 06 de 48 · Agentes (lista)

Leia antes `lya-comandos/00-REGRAS.md` e siga tudo o que está lá. Construa **somente esta tela** no projeto atual, em cima do código que já existe.

**Objetivo:** Agentes de tempo real e agentes de relatório.

## 1. Antes de escrever código

- Veja as fotos desta tela em `lya-comandos/fotos/`: `assistentes.webp`, `d-agente.webp`, `d-excluir.webp`.
- Leia `lya-comandos/medidas/06-agentes.md` e `lya-comandos/textos/06-agentes.json`.
- No protótipo (`lya-comandos/referencia/prototipo-lya.html`), a tela é a rota `assistentes`: abra o arquivo no navegador com `#assistentes` no fim do endereço e escolha o perfil em "Protótipo › Ver como".
- Leia na `lya-comandos/referencia/lya-ao-vivo.html` só as seções: "11 · Agentes". O arquivo é grande: procure pelo título, não leia inteiro.
- Localize no projeto a página atual desta tela, com os componentes e serviços que ela usa, e entenda antes de mudar.

**Pare aqui e responda em até 15 linhas:** o que será reaproveitado, o que muda, quais dados a API já entrega e quais faltam. Espere o ok para continuar.

## 2. Como construir

- A coluna Prompts mostra a quantidade e abre uma janela com a lista.

**Cuidados neste projeto**

- Atenção ao nome: na tela, Agentes são os antigos Assistentes. No código pode haver outra coisa com o nome agentes: confira antes de mexer.

## 3. Estados que precisam existir

| Estado | Foto | Visto como | Observação |
|---|---|---|---|
| Lista | `assistentes.webp` | Administrador do produto |  |

Além das fotos, trate também: carregando, lista ou conteúdo vazio, erro da API com "Tentar de novo" e sem permissão.

## 4. Janelas desta tela

| Janela | Foto | O que faz |
|---|---|---|
| Prompts do agente | `d-agente.webp` | Prompts do agente, na ordem em que rodam. |
| Confirmar exclusão | `d-excluir.webp` | Padrão de toda confirmação que apaga: o que muda, Cancelar e a ação em vermelho suave. |

## 5. Tudo o que se clica

Lista tirada do protótipo. Para ver o que cada ação faz, procure `case "nome-da-acao"` no arquivo do protótipo. Ações do menu lateral e do botão "Protótipo" não entram. Nomes e números das linhas são dados fictícios.

**Agentes**

| Texto no protótipo | Ação | Quantas |  |
|---|---|---|---|
| Novo agente de tempo real / Novo agente de relatório | `ag-new` | 2× |  |
| Ortopedia · CirurgiaDescrição cirúrgica de ortopedia, com su (e os demais da lista) | `ag-ed` | 10× |  |
| i 3 / i 4 | `ag-info` | 10× |  |
| Página anterior / 1 / 2 / 5 / 6 / Próxima página | `pg` | 6× | algum desativado neste estado |

**Prompts do agente**

| Texto no protótipo | Ação | Quantas |  |
|---|---|---|---|
| Fechar | `close` |  |  |
| Abrir agente | `agp-open` |  |  |

**Confirmar exclusão**

| Texto no protótipo | Ação | Quantas |  |
|---|---|---|---|
| Cancelar | `close` |  |  |
| Excluir | `gdlg-ok` |  |  |

**Campos e filtros**

Nomes de pessoas nas opções são fictícios; no produto, vêm da API.

**Agentes**

| Campo ou filtro | Tipo | Opções no protótipo | Texto de exemplo no campo | Obrigatório |
|---|---|---|---|---|
| Buscar agente | texto |  | Nome do agente |  |
| Tipo de agente | lista | Todos os tipos / Tempo real / Relatório |  |  |
| Prompt | lista | Qualquer Prompt / Triagem de risco do paciente / Alergias / Hipóteses diagnósticas / Fatores de risco cardiovascular / Sugestões de perguntas / Check-list cirúrgico / Sugestões de OPME … (19 opções) |  |  |
| Grupo | lista | Qualquer grupo / Centro cirúrgico / Cardiologia / Padrão |  |  |
| Ordenação | lista | Mais novo / Mais usado / A a Z |  |  |
| Registros por página | lista | 10 / 25 / 50 |  |  |

## 6. Quem acessa

Permissão no protótipo: `as_list`.

- Abre para: Adm. produto, Adm. organização, Gestor, Auditoria, B2C.
- Não abre para: Médico, Enfermagem, Integração TI.
- Sem acesso, a tela mostra "Seu perfil não tem acesso a esta área".

- Agente de tempo real é criado só pela equipe do produto; o cliente cria agente de relatório.

## 7. Back-end

Nada novo identificado: usar os serviços que já existem. Se faltar algum dado, avisar em vez de inventar.

O que ainda não existe na API: criar o tipo e o serviço com dados de exemplo, atrás de uma chave desligada, e listar no fim o que o back precisa entregar.

## Pronto quando

- [ ] A tela bate com as fotos e as medidas em 1440×790, 1280×720 e 1920×1080, sem rolar a página.
- [ ] Em 390×844 e 768×1024 nada passa da largura.
- [ ] Tipo, Prompt, grupo e ordem filtram na mesma linha.
- [ ] Todas as ações da lista da seção 5 funcionam ou estão no resumo como dependência do back-end.
- [ ] Textos em português, inglês e espanhol nos arquivos de tradução do projeto.
- [ ] Teclado: Tab percorre tudo, foco visível, Esc fecha janelas e o foco volta para o botão de origem.
- [ ] Checagem de tipos, lint e testes da tela passam, sem quebrar os que já existiam.

Ao terminar, responda com: arquivos alterados, o que falta do back-end, o que ficou diferente do protótipo e por quê, e imagens da tela em 1440×790 e 1280×720. Não siga para a próxima tela.
