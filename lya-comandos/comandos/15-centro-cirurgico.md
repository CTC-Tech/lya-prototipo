# Comando 15 de 48 · Centro cirúrgico: procedimentos e prestadores

Leia antes `lya-comandos/00-REGRAS.md` e siga tudo o que está lá. Construa **somente esta tela** no projeto atual, em cima do código que já existe.

**Objetivo:** Catálogos usados no fluxo cirúrgico.

## 1. Antes de escrever código

- Veja as fotos desta tela em `lya-comandos/fotos/`: `cir-proc.webp`, `cir-prest.webp`, `d-proc.webp`.
- Leia `lya-comandos/medidas/15-centro-cirurgico.md` e `lya-comandos/textos/15-centro-cirurgico.json`.
- No protótipo (`lya-comandos/referencia/prototipo-lya.html`), a tela é a rota `cirurgia`: abra o arquivo no navegador com `#cirurgia` no fim do endereço e escolha o perfil em "Protótipo › Ver como".
- Leia na `lya-comandos/referencia/lya-ao-vivo.html` só as seções: "20 · Cirurgia: procedimentos e prestadores". O arquivo é grande: procure pelo título, não leia inteiro.
- Localize no projeto a página atual desta tela, com os componentes e serviços que ela usa, e entenda antes de mudar.

**Pare aqui e responda em até 15 linhas:** o que será reaproveitado, o que muda, quais dados a API já entrega e quais faltam. Espere o ok para continuar.

## 2. Como construir

- O título da página acompanha a aba.
- Criar e editar em janela de 560 px.

**Cuidados neste projeto**

- Hoje são duas páginas; no desenho novo são duas abas da mesma tela. Manter as rotas antigas redirecionando para a aba.

## 3. Estados que precisam existir

| Estado | Foto | Visto como | Observação |
|---|---|---|---|
| Procedimentos | `cir-proc.webp` | Administrador do produto |  |
| Prestadores | `cir-prest.webp` | Administrador do produto |  |

Além das fotos, trate também: carregando, lista ou conteúdo vazio, erro da API com "Tentar de novo" e sem permissão.

## 4. Janelas desta tela

| Janela | Foto | O que faz |
|---|---|---|
| Procedimento cirúrgico | `d-proc.webp` | Mesmo desenho para prestador. |

## 5. Tudo o que se clica

Lista tirada do protótipo. Para ver o que cada ação faz, procure `case "nome-da-acao"` no arquivo do protótipo. Ações do menu lateral e do botão "Protótipo" não entram. Nomes e números das linhas são dados fictícios.

**Centro cirúrgico · Procedimentos**

| Texto no protótipo | Ação | Quantas |  |
|---|---|---|---|
| Novo procedimento | `cx-new` |  |  |
| Angioplastia coronária com stent 31009336 0406030073 Ativo (e os demais da lista) | `cx-open` | 10× |  |
| Página anterior / 1 / 2 / Próxima página | `pg` | 4× | algum desativado neste estado |

**Centro cirúrgico · Prestadores**

| Texto no protótipo | Ação | Quantas |  |
|---|---|---|---|
| Novo prestador | `cx-new` |  |  |
| Dr. Caio Mendonça Anestesista 76310 Ativo (e os demais da lista) | `cx-open` | 10× |  |
| Página anterior / 1 / 2 / Próxima página | `pg` | 4× | algum desativado neste estado |

**Procedimento cirúrgico**

| Texto no protótipo | Ação | Quantas |  |
|---|---|---|---|
| Alternar | `cx-st` |  |  |
| Excluir | `cx-del` |  |  |
| Cancelar | `close` |  |  |
| Salvar | `cx-save` |  |  |

**Campos e filtros**

Nomes de pessoas nas opções são fictícios; no produto, vêm da API.

**Centro cirúrgico · Procedimentos**

| Campo ou filtro | Tipo | Opções no protótipo | Texto de exemplo no campo | Obrigatório |
|---|---|---|---|---|
| Buscar | texto |  | Buscar por descrição ou código |  |
| Status | lista | Todos os status / Ativo / Inativo |  |  |
| Ordenar por | lista | Descrição (A-Z) / Descrição (Z-A) |  |  |

**Centro cirúrgico · Prestadores**

| Campo ou filtro | Tipo | Opções no protótipo | Texto de exemplo no campo | Obrigatório |
|---|---|---|---|---|
| Buscar | texto |  | Buscar por nome |  |
| Tipo de atividade | lista | Todos os tipos / Cirurgião / Anestesista |  |  |
| Status | lista | Todos os status / Ativo / Inativo |  |  |
| Ordenar por | lista | Nome (A-Z) / Nome (Z-A) |  |  |

**Procedimento cirúrgico**

| Campo ou filtro | Tipo | Opções no protótipo | Texto de exemplo no campo | Obrigatório |
|---|---|---|---|---|
| Descrição da cirurgia * | texto |  | Ex.: Artroplastia total de joelho |  |
| Código da cirurgia | texto |  |  |  |
| Código SIGTAP | texto |  |  |  |
| Código procedimento SIA | texto |  |  |  |
| Código procedimento SIH | texto |  |  |  |

## 6. Quem acessa

Permissão no protótipo: `cp_list`.

- Abre para: Adm. produto, Adm. organização, Gestor.
- Não abre para: Médico, Enfermagem, Auditoria, Integração TI, B2C.
- Sem acesso, a tela mostra "Seu perfil não tem acesso a esta área".

- Administradores e gestor.

## 7. Back-end

Nada novo identificado: usar os serviços que já existem. Se faltar algum dado, avisar em vez de inventar.

O que ainda não existe na API: criar o tipo e o serviço com dados de exemplo, atrás de uma chave desligada, e listar no fim o que o back precisa entregar.

## Pronto quando

- [ ] A tela bate com as fotos e as medidas em 1440×790, 1280×720 e 1920×1080, sem rolar a página.
- [ ] Em 390×844 e 768×1024 nada passa da largura.
- [ ] Item inativo não aparece para escolha no fluxo cirúrgico.
- [ ] Todas as ações da lista da seção 5 funcionam ou estão no resumo como dependência do back-end.
- [ ] Textos em português, inglês e espanhol nos arquivos de tradução do projeto.
- [ ] Teclado: Tab percorre tudo, foco visível, Esc fecha janelas e o foco volta para o botão de origem.
- [ ] Checagem de tipos, lint e testes da tela passam, sem quebrar os que já existiam.

Ao terminar, responda com: arquivos alterados, o que falta do back-end, o que ficou diferente do protótipo e por quê, e imagens da tela em 1440×790 e 1280×720. Não siga para a próxima tela.
