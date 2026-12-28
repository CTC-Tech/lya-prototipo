# Comando 17 de 48 · Siglário e Abreviaturas

Leia antes `lya-comandos/00-REGRAS.md` e siga tudo o que está lá. Construa **somente esta tela** no projeto atual, em cima do código que já existe.

**Objetivo:** O cliente define as siglas e abreviaturas da organização e como a Lya escreve cada uma.

## 1. Antes de escrever código

- Veja as fotos desta tela em `lya-comandos/fotos/`: `tab-sig.webp`, `tab-abr.webp`, `d-sig.webp`, `d-abr.webp`, `d-imp.webp`.
- Leia `lya-comandos/medidas/17-siglario-e-abreviaturas.md` e `lya-comandos/textos/17-siglario-e-abreviaturas.json`.
- No protótipo (`lya-comandos/referencia/prototipo-lya.html`), a tela é a rota `tabelas`: abra o arquivo no navegador com `#tabelas` no fim do endereço e escolha o perfil em "Protótipo › Ver como".
- Leia na `lya-comandos/referencia/lya-ao-vivo.html` só as seções: "Tabelas clínicas, Siglário e Abreviaturas"; "Como a Lya usa tabelas e siglas sem encher o contexto". O arquivo é grande: procure pelo título, não leia inteiro.
- Localize no projeto a página atual desta tela, com os componentes e serviços que ela usa, e entenda antes de mudar.

**Pare aqui e responda em até 15 linhas:** o que será reaproveitado, o que muda, quais dados a API já entrega e quais faltam. Espere o ok para continuar.

## 2. Como construir

- Duas abas novas de Tabelas clínicas, ao lado de Exames e CIDs. A mesma estrutura serve às duas, com a coluna Origem, o Padrão Lya e a importação descritos em Tabelas clínicas.
- Busca por termo ou significado, filtro "No relatório", origem, status, ordenação e tabela de 10: termo, Significado, Área, No relatório, Origem, Status.
- Janela de criar e editar: termo, significado, área, como a Lya escreve, um exemplo que muda enquanto se digita e Ativo.
- Como a Lya escreve: Usa a forma curta; Por extenso na 1ª vez; Sempre por extenso; Não usa (para abreviaturas de risco, como U e QD).
- Áreas: Geral, Cardiologia, Clínica Médica, Enfermagem, Nefrologia, Cirurgia e Emergência.
- Tela nova: o back-end ainda não tem. Precisa guardar por organização e entregar a lista à Lya na hora de montar o relatório.

**Cuidados neste projeto**

- Os itens de exemplo são fictícios: não usar como carga inicial.
- Fazer depois do comando de Tabelas clínicas: usa as mesmas abas e a mesma importação.

## 3. Estados que precisam existir

| Estado | Foto | Visto como | Observação |
|---|---|---|---|
| Siglário | `tab-sig.webp` | Administrador do produto | Proposta. |
| Abreviaturas | `tab-abr.webp` | Administrador do produto | Proposta. |

Além das fotos, trate também: carregando, lista ou conteúdo vazio, erro da API com "Tentar de novo" e sem permissão.

## 4. Janelas desta tela

| Janela | Foto | O que faz |
|---|---|---|
| Sigla | `d-sig.webp` | Sigla do Padrão Lya: termo e significado travados; a organização escolhe como a Lya escreve e ativa ou desativa. O exemplo abaixo mostra o resultado. |
| Abreviatura | `d-abr.webp` | Abreviatura de risco do Padrão Lya, marcada como Não usa: a Lya nunca a escreve. |
| Importar planilha | `d-imp.webp` | Conferência antes de importar: cada linha diz se é nova, se atualiza, se vale no lugar do Padrão Lya ou se fica de fora, e por quê. |

## 5. Tudo o que se clica

Lista tirada do protótipo. Para ver o que cada ação faz, procure `case "nome-da-acao"` no arquivo do protótipo. Ações do menu lateral e do botão "Protótipo" não entram. Nomes e números das linhas são dados fictícios.

**Tabelas clínicas · Siglário**

| Texto no protótipo | Ação | Quantas |  |
|---|---|---|---|
| Importar | `imp-open` |  |  |
| Nova sigla | `gl-new` |  |  |
| AVC Acidente vascular cerebral Geral Usa a forma curta Padrã (e os demais da lista) | `gl-open` | 10× |  |
| Página anterior / 1 / 2 / Próxima página | `pg` | 4× | algum desativado neste estado |

**Tabelas clínicas · Abreviaturas**

| Texto no protótipo | Ação | Quantas |  |
|---|---|---|---|
| Importar | `imp-open` |  |  |
| Nova abreviatura | `gl-new` |  |  |
| amp. Ampola Enfermagem Usa a forma curta Padrão Lya Ativo (e os demais da lista) | `gl-open` | 10× |  |
| Página anterior / 1 / 2 / Próxima página | `pg` | 4× | algum desativado neste estado |

**Sigla**

| Texto no protótipo | Ação | Quantas |  |
|---|---|---|---|
| Alternar | `gl-st` |  |  |
| Cancelar | `close` |  |  |
| Salvar | `gl-save` |  |  |

**Abreviatura**

| Texto no protótipo | Ação | Quantas |  |
|---|---|---|---|
| Alternar | `gl-st` |  |  |
| Cancelar | `close` |  |  |
| Salvar | `gl-save` |  |  |

**Importar planilha**

| Texto no protótipo | Ação | Quantas |  |
|---|---|---|---|
| Trocar arquivo | `imp-back` |  |  |
| Cancelar | `close` |  |  |
| Importar 3 | `imp-go` |  |  |

**Campos e filtros**

Nomes de pessoas nas opções são fictícios; no produto, vêm da API.

**Tabelas clínicas · Siglário**

| Campo ou filtro | Tipo | Opções no protótipo | Texto de exemplo no campo | Obrigatório |
|---|---|---|---|---|
| Buscar | texto |  | Buscar por sigla ou significado |  |
| No relatório | lista | No relatório: todos / Usa a forma curta / Por extenso na 1ª vez / Sempre por extenso / Não usa |  |  |
| Origem | lista | Todas as origens / Padrão Lya / Da organização |  |  |
| Status | lista | Todos os status / Ativo / Inativo |  |  |
| Ordenar por | lista | Sigla (A-Z) / Sigla (Z-A) |  |  |
| Registros por página | lista | 10 / 25 / 50 |  |  |

**Tabelas clínicas · Abreviaturas**

| Campo ou filtro | Tipo | Opções no protótipo | Texto de exemplo no campo | Obrigatório |
|---|---|---|---|---|
| Buscar | texto |  | Buscar por abreviatura ou significado |  |
| No relatório | lista | No relatório: todos / Usa a forma curta / Por extenso na 1ª vez / Sempre por extenso / Não usa |  |  |
| Origem | lista | Todas as origens / Padrão Lya / Da organização |  |  |
| Status | lista | Todos os status / Ativo / Inativo |  |  |
| Ordenar por | lista | Abreviatura (A-Z) / Abreviatura (Z-A) |  |  |
| Registros por página | lista | 10 / 25 / 50 |  |  |

**Sigla**

| Campo ou filtro | Tipo | Opções no protótipo | Texto de exemplo no campo | Obrigatório |
|---|---|---|---|---|
| Sigla * | texto |  | ex.: HAS |  |
| Significado * | texto |  | ex.: Hipertensão arterial sistêmica |  |
| Área | lista | Geral / Cardiologia / Clínica Médica / Enfermagem / Nefrologia / Cirurgia / Emergência |  |  |
| No relatório, a Lya | lista | Usa a forma curta / Por extenso na 1ª vez / Sempre por extenso / Não usa |  |  |

**Abreviatura**

| Campo ou filtro | Tipo | Opções no protótipo | Texto de exemplo no campo | Obrigatório |
|---|---|---|---|---|
| Abreviatura * | texto |  | ex.: pcte |  |
| Significado * | texto |  | ex.: Paciente |  |
| Área | lista | Geral / Cardiologia / Clínica Médica / Enfermagem / Nefrologia / Cirurgia / Emergência |  |  |
| No relatório, a Lya | lista | Usa a forma curta / Por extenso na 1ª vez / Sempre por extenso / Não usa |  |  |

## 6. Quem acessa

Permissão no protótipo: `sg_list`.

- Abre para: Adm. produto, Adm. organização, Gestor, Auditoria.
- Não abre para: Médico, Enfermagem, Integração TI, B2C.
- Sem acesso, a tela mostra "Seu perfil não tem acesso a esta área".
- O Siglário e as Abreviaturas usam `sg_list` para ver e `sg_edit` para alterar.

- Ver pede sg_list; criar, editar e excluir pedem sg_edit: administradores e gestor clínico.

## 7. Back-end

- Função nova: cadastro por organização, permissões sg_list e sg_edit.
- Impedir o mesmo termo duas vezes na mesma área.
- Enviar para a Lya só os termos que aparecem no atendimento, não a tabela inteira.

O que ainda não existe na API: criar o tipo e o serviço com dados de exemplo, atrás de uma chave desligada, e listar no fim o que o back precisa entregar.

## 8. Em aberto: não decidir sozinho

- Siglário e Abreviaturas no back-end: Não existem hoje: criar o cadastro e fazer a Lya usar ao escrever o relatório. (com Dev)
- Como a Lya escreve cada termo: Confirmar as quatro opções e as áreas propostas. (com Produto)
- Itens de exemplo do Siglário e das Abreviaturas: São fictícios; não carregar como base sem validação clínica. (com Produto)

## Pronto quando

- [ ] A tela bate com as fotos e as medidas em 1440×790, 1280×720 e 1920×1080, sem rolar a página.
- [ ] Em 390×844 e 768×1024 nada passa da largura.
- [ ] O mesmo termo pode existir em áreas diferentes, nunca duas vezes na mesma área.
- [ ] Item inativo fica no cadastro e não é usado.
- [ ] A Lya entende o termo quando é dito, em qualquer opção; a regra vale só para a escrita.
- [ ] Todas as ações da lista da seção 5 funcionam ou estão no resumo como dependência do back-end.
- [ ] Textos em português, inglês e espanhol nos arquivos de tradução do projeto.
- [ ] Teclado: Tab percorre tudo, foco visível, Esc fecha janelas e o foco volta para o botão de origem.
- [ ] Checagem de tipos, lint e testes da tela passam, sem quebrar os que já existiam.

Ao terminar, responda com: arquivos alterados, o que falta do back-end, o que ficou diferente do protótipo e por quê, e imagens da tela em 1440×790 e 1280×720. Não siga para a próxima tela.
