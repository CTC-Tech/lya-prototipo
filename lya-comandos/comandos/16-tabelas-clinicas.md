# Comando 16 de 48 · Tabelas clínicas: Exames e CIDs

Leia antes `lya-comandos/00-REGRAS.md` e siga tudo o que está lá. Construa **somente esta tela** no projeto atual, em cima do código que já existe.

**Objetivo:** Exames e CIDs que a Lya usa para vincular os itens do relatório.

## 1. Antes de escrever código

- Veja as fotos desta tela em `lya-comandos/fotos/`: `tab-ex.webp`, `tab-cid.webp`, `d-exame.webp`, `d-cid.webp`, `d-imp.webp`.
- Leia `lya-comandos/medidas/16-tabelas-clinicas.md` e `lya-comandos/textos/16-tabelas-clinicas.json`.
- No protótipo (`lya-comandos/referencia/prototipo-lya.html`), a tela é a rota `tabelas`: abra o arquivo no navegador com `#tabelas` no fim do endereço e escolha o perfil em "Protótipo › Ver como".
- Leia na `lya-comandos/referencia/lya-ao-vivo.html` só as seções: "Tabelas clínicas, Fluxos e fonte dos itens"; "Tabelas clínicas, Siglário e Abreviaturas"; "Padrão Lya e itens da organização"; "Importar e exportar por planilha". O arquivo é grande: procure pelo título, não leia inteiro.
- Localize no projeto a página atual desta tela, com os componentes e serviços que ela usa, e entenda antes de mudar.

**Pare aqui e responda em até 15 linhas:** o que será reaproveitado, o que muda, quais dados a API já entrega e quais faltam. Espere o ok para continuar.

## 2. Como construir

- Quatro abas: Exames, CIDs, Siglário e Abreviaturas. No topo, Importar e o botão de criar.
- Cada linha mostra a Origem: Padrão Lya (vem pronto) ou Da organização.
- Exames: criar e editar em janela. CIDs: a categoria abre os códigos; a organização pode criar códigos internos (Novo código).
- Importar: escolher a planilha, conferir linha a linha o que vai acontecer e só então confirmar.

**Cuidados neste projeto**

- Hoje são duas páginas; no desenho novo são abas da mesma tela.

## 3. Estados que precisam existir

| Estado | Foto | Visto como | Observação |
|---|---|---|---|
| Exames | `tab-ex.webp` | Administrador do produto |  |
| CIDs | `tab-cid.webp` | Administrador do produto |  |

Além das fotos, trate também: carregando, lista ou conteúdo vazio, erro da API com "Tentar de novo" e sem permissão.

## 4. Janelas desta tela

| Janela | Foto | O que faz |
|---|---|---|
| Exame | `d-exame.webp` | Exame do Padrão Lya: campos travados, só dá para ativar ou desativar. No exame da organização os campos são editáveis. |
| Novo código CID | `d-cid.webp` | Código interno da organização, sem usar um código que já existe. |
| Importar planilha | `d-imp.webp` | Conferência antes de importar: cada linha diz se é nova, se atualiza, se vale no lugar do Padrão Lya ou se fica de fora, e por quê. |

## 5. Tudo o que se clica

Lista tirada do protótipo. Para ver o que cada ação faz, procure `case "nome-da-acao"` no arquivo do protótipo. Ações do menu lateral e do botão "Protótipo" não entram. Nomes e números das linhas são dados fictícios.

**Tabelas clínicas · Exames**

| Texto no protótipo | Ação | Quantas |  |
|---|---|---|---|
| Importar | `imp-open` |  |  |
| Novo exame | `ex-new` |  |  |
| Ácido fólico 1421 Sim — Padrão Lya Ativo (e os demais da lista) | `ex-open` | 10× |  |
| Página anterior / 1 / 2 / 6 / 7 / Próxima página | `pg` | 6× | algum desativado neste estado |

**Tabelas clínicas · CIDs**

| Texto no protótipo | Ação | Quantas |  |
|---|---|---|---|
| Importar | `imp-open` |  |  |
| Novo código | `cid-new` |  |  |
| Editar HA-01 / Editar HA-02 / Editar A00 / Editar A01 / Editar A02 / Editar A03 / Editar A04 / Editar A09 / Editar B34 | `cid-open` | 10× |  |
| A00 Cólera Categoria Padrão Lya Ativo (e os demais da lista) | `cid-tg` | 8× |  |
| Página anterior / 1 / 2 / 3 / 4 / Próxima página | `pg` | 6× | algum desativado neste estado |

**Exame**

| Texto no protótipo | Ação | Quantas |  |
|---|---|---|---|
| Alternar | `ex-st` |  |  |
| Cancelar | `close` |  |  |
| Salvar | `ex-save` |  |  |

**Novo código CID**

| Texto no protótipo | Ação | Quantas |  |
|---|---|---|---|
| Alternar | `cid-st` |  |  |
| Cancelar | `close` |  |  |
| Salvar | `cid-save` |  |  |

**Importar planilha**

| Texto no protótipo | Ação | Quantas |  |
|---|---|---|---|
| Trocar arquivo | `imp-back` |  |  |
| Cancelar | `close` |  |  |
| Importar 3 | `imp-go` |  |  |

**Campos e filtros**

Nomes de pessoas nas opções são fictícios; no produto, vêm da API.

**Tabelas clínicas · Exames**

| Campo ou filtro | Tipo | Opções no protótipo | Texto de exemplo no campo | Obrigatório |
|---|---|---|---|---|
| Buscar | texto |  | Buscar por nome ou código |  |
| Laboratorial | lista | Laboratorial: todos / Sim / Não |  |  |
| Origem | lista | Todas as origens / Padrão Lya / Da organização |  |  |
| Status | lista | Todos os status / Ativo / Inativo |  |  |
| Ordenar por | lista | Exame (A-Z) / Exame (Z-A) |  |  |
| Registros por página | lista | 10 / 25 / 50 |  |  |

**Tabelas clínicas · CIDs**

| Campo ou filtro | Tipo | Opções no protótipo | Texto de exemplo no campo | Obrigatório |
|---|---|---|---|---|
| Buscar | texto |  | Buscar por código ou descrição |  |
| Origem | lista | Todas as origens / Padrão Lya / Da organização |  |  |
| Registros por página | lista | 10 / 25 / 50 |  |  |

**Exame**

| Campo ou filtro | Tipo | Opções no protótipo | Texto de exemplo no campo | Obrigatório |
|---|---|---|---|---|
| Nome do exame * | texto |  | Ex.: Hemograma completo |  |
| Código * | texto |  | Ex.: 1964 |  |

**Novo código CID**

| Campo ou filtro | Tipo | Opções no protótipo | Texto de exemplo no campo | Obrigatório |
|---|---|---|---|---|
| Código * | texto |  | ex.: HA-03 |  |
| Descrição * | texto |  | ex.: Protocolo interno |  |

## 6. Quem acessa

Permissão no protótipo: `ex_list`.

- Abre para: Adm. produto, Adm. organização, Gestor, Auditoria.
- Não abre para: Médico, Enfermagem, Integração TI, B2C.
- Sem acesso, a tela mostra "Seu perfil não tem acesso a esta área".

- Administradores e gestor; auditoria consulta.

## 7. Back-end

- Origem do item: Padrão Lya ou organização.
- Item da organização vale no lugar do Padrão Lya; o Padrão Lya nunca é alterado por ela.
- Importar por planilha soma e atualiza; nunca apaga.
- Código CID interno da organização, sem repetir um que já existe.

O que ainda não existe na API: criar o tipo e o serviço com dados de exemplo, atrás de uma chave desligada, e listar no fim o que o back precisa entregar.

## Pronto quando

- [ ] A tela bate com as fotos e as medidas em 1440×790, 1280×720 e 1920×1080, sem rolar a página.
- [ ] Em 390×844 e 768×1024 nada passa da largura.
- [ ] Sem item compatível aqui, o médico não consegue integrar: a tabela precisa cobrir o que os Prompts pedem.
- [ ] O Padrão Lya não é editado nem excluído pela organização: ela só ativa ou desativa e, em siglas e abreviaturas, escolhe como a Lya escreve.
- [ ] Item da organização com a mesma chave vale no lugar do padrão.
- [ ] Importar soma e atualiza; nunca apaga.
- [ ] Padrão Lya, origem e importação são novos: o back-end ainda não tem.
- [ ] Todas as ações da lista da seção 5 funcionam ou estão no resumo como dependência do back-end.
- [ ] Textos em português, inglês e espanhol nos arquivos de tradução do projeto.
- [ ] Teclado: Tab percorre tudo, foco visível, Esc fecha janelas e o foco volta para o botão de origem.
- [ ] Checagem de tipos, lint e testes da tela passam, sem quebrar os que já existiam.

Ao terminar, responda com: arquivos alterados, o que falta do back-end, o que ficou diferente do protótipo e por quê, e imagens da tela em 1440×790 e 1280×720. Não siga para a próxima tela.
