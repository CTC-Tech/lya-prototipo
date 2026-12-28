# Comando 26 de 48 · Mapeamentos de integração

Leia antes `lya-comandos/00-REGRAS.md` e siga tudo o que está lá. Construa **somente esta tela** no projeto atual, em cima do código que já existe.

**Objetivo:** Dizer qual agente gera o conteúdo de cada código que o sistema do hospital envia.

## 1. Antes de escrever código

- Veja as fotos desta tela em `lya-comandos/fotos/`: `int-map.webp`, `d-map.webp`, `d-excluir.webp`.
- Leia `lya-comandos/medidas/26-mapeamentos.md` e `lya-comandos/textos/26-mapeamentos.json`.
- No protótipo (`lya-comandos/referencia/prototipo-lya.html`), a tela é a rota `integracao`: abra o arquivo no navegador com `#integracao` no fim do endereço e escolha o perfil em "Protótipo › Ver como".
- Leia na `lya-comandos/referencia/lya-ao-vivo.html` só as seções: "Mapeamentos de integração". O arquivo é grande: procure pelo título, não leia inteiro.
- Localize no projeto a página atual desta tela, com os componentes e serviços que ela usa, e entenda antes de mudar.

**Pare aqui e responda em até 15 linhas:** o que será reaproveitado, o que muda, quais dados a API já entrega e quais faltam. Espere o ok para continuar.

## 2. Como construir

- Segunda aba de Integração. Título, botão Novo mapeamento, busca por código ou nome, filtro de grupo, ordenação (Código A-Z, Código Z-A, Nome A-Z) e tabela de 10.
- Colunas: Grupo, Código, Nome, Agentes vinculados e Status. A linha inteira abre a edição.
- Criar e editar em janela: Identificação (Grupo, Código, Nome), Vínculo (um ou mais agentes, opcional) e Situação (Ativo). Excluir fica dentro da edição e pede confirmação.
- Grupo aceita escolher um existente ou digitar um novo. Os agentes entram pela lista e viram etiquetas; clicar na etiqueta remove.
- Referência: tela Mapeamentos de Integração da homologação, só observada em 22/12/2026. Lá aparece "Assistentes"; aqui é "Agentes".

## 3. Estados que precisam existir

| Estado | Foto | Visto como | Observação |
|---|---|---|---|
| Lista | `int-map.webp` | Administrador do produto |  |

Além das fotos, trate também: carregando, lista ou conteúdo vazio, erro da API com "Tentar de novo" e sem permissão.

## 4. Janelas desta tela

| Janela | Foto | O que faz |
|---|---|---|
| Mapeamento de integração | `d-map.webp` | Código que o hospital envia, grupo e agentes que geram o conteúdo. Excluir só aparece na edição. |
| Confirmar exclusão | `d-excluir.webp` | Padrão de toda confirmação que apaga: o que muda, Cancelar e a ação em vermelho suave. |

## 5. Tudo o que se clica

Lista tirada do protótipo. Para ver o que cada ação faz, procure `case "nome-da-acao"` no arquivo do protótipo. Ações do menu lateral e do botão "Protótipo" não entram. Nomes e números das linhas são dados fictícios.

**Integração · Mapeamentos**

| Texto no protótipo | Ação | Quantas |  |
|---|---|---|---|
| Novo mapeamento | `map-new` |  |  |
| HA AD Admissão Clínica Médica Ativo (e os demais da lista) | `map-open` | 8× |  |

**Mapeamento de integração**

| Texto no protótipo | Ação | Quantas |  |
|---|---|---|---|
| Clínica Médica / Cardiologia | `map-ag-x` | 2× |  |
| Alternar | `map-st` |  |  |
| Excluir | `map-del` |  |  |
| Cancelar | `close` |  |  |
| Salvar | `map-save` |  |  |

**Confirmar exclusão**

| Texto no protótipo | Ação | Quantas |  |
|---|---|---|---|
| Cancelar | `close` |  |  |
| Excluir | `gdlg-ok` |  |  |

**Campos e filtros**

Nomes de pessoas nas opções são fictícios; no produto, vêm da API.

**Integração · Mapeamentos**

| Campo ou filtro | Tipo | Opções no protótipo | Texto de exemplo no campo | Obrigatório |
|---|---|---|---|---|
| Buscar | texto |  | Buscar por código ou nome |  |
| Grupo | lista | Todos os grupos / HA |  |  |
| Ordenar por | lista | Código (A-Z) / Código (Z-A) / Nome (A-Z) |  |  |
| Registros por página | lista | 10 / 25 / 50 |  |  |

**Mapeamento de integração**

| Campo ou filtro | Tipo | Opções no protótipo | Texto de exemplo no campo | Obrigatório |
|---|---|---|---|---|
| Grupo * | texto |  | ex.: HA |  |
| Código * | texto |  | ex.: H3 |  |
| Nome * | texto |  | ex.: Evolução médica |  |
| Agentes vinculados | lista | Adicionar agente… / Alergia e Imunologia / Angiologia / Avaliação pré-anestésica / Centro cirúrgico / Cirurgia Geral / Cirurgia Plástica / Cirurgia Vascular … (45 opções) |  |  |

## 6. Quem acessa

Permissão no protótipo: `int_view`.

- Abre para: Adm. produto, Adm. organização, Auditoria, Integração TI.
- Não abre para: Gestor, Médico, Enfermagem, B2C.
- Sem acesso, a tela mostra "Seu perfil não tem acesso a esta área".

- A aba abre para quem vê Integração. Criar, editar e excluir pedem int_map: administradores e Integração TI.

## 7. Back-end

- Código único dentro do grupo; só int_map altera; mapeamento inativo não é usado.

O que ainda não existe na API: criar o tipo e o serviço com dados de exemplo, atrás de uma chave desligada, e listar no fim o que o back precisa entregar.

## Pronto quando

- [ ] A tela bate com as fotos e as medidas em 1440×790, 1280×720 e 1920×1080, sem rolar a página.
- [ ] Em 390×844 e 768×1024 nada passa da largura.
- [ ] Código não repete dentro do mesmo grupo (confirmar se o back já garante).
- [ ] Mapeamento inativo não é usado na integração.
- [ ] Todas as ações da lista da seção 5 funcionam ou estão no resumo como dependência do back-end.
- [ ] Textos em português, inglês e espanhol nos arquivos de tradução do projeto.
- [ ] Teclado: Tab percorre tudo, foco visível, Esc fecha janelas e o foco volta para o botão de origem.
- [ ] Checagem de tipos, lint e testes da tela passam, sem quebrar os que já existiam.

Ao terminar, responda com: arquivos alterados, o que falta do back-end, o que ficou diferente do protótipo e por quê, e imagens da tela em 1440×790 e 1280×720. Não siga para a próxima tela.
