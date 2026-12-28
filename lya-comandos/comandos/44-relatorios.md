# Comando 44 de 48 · Relatórios

Leia antes `lya-comandos/00-REGRAS.md` e siga tudo o que está lá. Construa **somente esta tela** no projeto atual, em cima do código que já existe.

**Objetivo:** Indicadores de uso e qualidade.

## 1. Antes de escrever código

- Veja as fotos desta tela em `lya-comandos/fotos/`: `rel-ger.webp`, `rel-evo.webp`, `rel-agt.webp`, `rel-usu.webp`, `rel-det.webp`, `rel-bas.webp`, `d-export.webp`.
- Leia `lya-comandos/medidas/44-relatorios.md` e `lya-comandos/textos/44-relatorios.json`.
- No protótipo (`lya-comandos/referencia/prototipo-lya.html`), a tela é a rota `relatorios`: abra o arquivo no navegador com `#relatorios` no fim do endereço e escolha o perfil em "Protótipo › Ver como".
- Leia na `lya-comandos/referencia/lya-ao-vivo.html` só as seções: "17 · Relatórios". O arquivo é grande: procure pelo título, não leia inteiro.
- Localize no projeto a página atual desta tela, com os componentes e serviços que ela usa, e entenda antes de mudar.

**Pare aqui e responda em até 15 linhas:** o que será reaproveitado, o que muda, quais dados a API já entrega e quais faltam. Espere o ok para continuar.

## 2. Como construir

- O filtro de datas fica no cabeçalho e vale para as seis abas.
- Tabelas com 10 linhas; as que ficam lado a lado têm 5 ou 6.
- Tabela lado a lado usa a largura da coluna: nunca largura mínima fixa, senão a última coluna é cortada.

**Cuidados neste projeto**

- Manter a biblioteca de gráficos que o projeto já usa.

## 3. Estados que precisam existir

| Estado | Foto | Visto como | Observação |
|---|---|---|---|
| Visão geral | `rel-ger.webp` | Administrador do produto |  |
| Evolução | `rel-evo.webp` | Administrador do produto |  |
| Agentes e especialidades | `rel-agt.webp` | Administrador do produto |  |
| Usuários | `rel-usu.webp` | Administrador do produto |  |
| Atendimentos | `rel-det.webp` | Administrador do produto |  |
| Base de usuários | `rel-bas.webp` | Administrador do produto |  |

Além das fotos, trate também: carregando, lista ou conteúdo vazio, erro da API com "Tentar de novo" e sem permissão.

## 4. Janelas desta tela

| Janela | Foto | O que faz |
|---|---|---|
| Exportar atendimentos | `d-export.webp` | Usa os filtros da tela. CPF e telefone sempre mascarados. Fica na Auditoria. |

## 5. Tudo o que se clica

Lista tirada do protótipo. Para ver o que cada ação faz, procure `case "nome-da-acao"` no arquivo do protótipo. Ações do menu lateral e do botão "Protótipo" não entram. Nomes e números das linhas são dados fictícios.

**Relatórios · Visão geral**

| Texto no protótipo | Ação | Quantas |  |
|---|---|---|---|
| Hoje / 7 dias / 30 dias / Este mês | `rt-per` | 4× |  |
| Perfil / Usuários / Atendimentos (Percentual) | `rt-sort` | 3× |  |

**Relatórios · Evolução**

| Texto no protótipo | Ação | Quantas |  |
|---|---|---|---|
| Hoje / 7 dias / 30 dias / Este mês | `rt-per` | 4× |  |
| Mês / Usuários / Atendimentos / Semana | `rt-sort` | 5× |  |
| Página anterior / 1 / 2 / Próxima página | `pg` | 8× | algum desativado neste estado |

**Relatórios · Agentes e especialidades**

| Texto no protótipo | Ação | Quantas |  |
|---|---|---|---|
| Hoje / 7 dias / 30 dias / Este mês | `rt-per` | 4× |  |
| Especialidade / Total de Atendimentos / Hospital / Médico | `rt-sort` | 5× |  |
| Página anterior / 1 / 2 / Próxima página | `pg` | 4× | algum desativado neste estado |

**Relatórios · Usuários**

| Texto no protótipo | Ação | Quantas |  |
|---|---|---|---|
| Hoje / 7 dias / 30 dias / Este mês | `rt-per` | 4× |  |
| Usuário / Atendimentos / Último atendimento / Tempo médio | `rt-sort` | 4× |  |
| Página anterior / 1 / 2 / Próxima página | `pg` | 4× | algum desativado neste estado |

**Relatórios · Atendimentos**

| Texto no protótipo | Ação | Quantas |  |
|---|---|---|---|
| Hoje / 7 dias / 30 dias / Este mês | `rt-per` | 4× |  |
| Hospital / Médico / CPF / Conselho / Especialidade / Início / Duração | `rt-sort` | 7× |  |
| Página anterior / 1 / 2 / 5 / 6 / Próxima página | `pg` | 6× | algum desativado neste estado |

**Relatórios · Base de usuários**

| Texto no protótipo | Ação | Quantas |  |
|---|---|---|---|
| Hoje / 7 dias / 30 dias / Este mês | `rt-per` | 4× |  |
| Nome / CPF / E-mail / Usuário de prontuário / Agente favorito / Telefone / Status / Último atendimento | `rt-sort` | 8× |  |
| Página anterior / 1 / 2 / 3 / 4 / Próxima página | `pg` | 6× | algum desativado neste estado |

**Exportar atendimentos**

| Texto no protótipo | Ação | Quantas |  |
|---|---|---|---|
| Planilha (CSV) / PDF dos relatórios | `seg-pick` | 2× |  |
| Alternar | `tog` | 3× |  |
| Cancelar | `close` |  |  |
| Exportar | `hist-exp-go` |  |  |

**Campos e filtros**

Nomes de pessoas nas opções são fictícios; no produto, vêm da API.

**Relatórios · Visão geral**

| Campo ou filtro | Tipo | Opções no protótipo | Texto de exemplo no campo | Obrigatório |
|---|---|---|---|---|
| De | data |  |  |  |
| até | data |  |  |  |

**Relatórios · Evolução**

| Campo ou filtro | Tipo | Opções no protótipo | Texto de exemplo no campo | Obrigatório |
|---|---|---|---|---|
| De | data |  |  |  |
| até | data |  |  |  |

**Relatórios · Agentes e especialidades**

| Campo ou filtro | Tipo | Opções no protótipo | Texto de exemplo no campo | Obrigatório |
|---|---|---|---|---|
| De | data |  |  |  |
| até | data |  |  |  |

**Relatórios · Usuários**

| Campo ou filtro | Tipo | Opções no protótipo | Texto de exemplo no campo | Obrigatório |
|---|---|---|---|---|
| De | data |  |  |  |
| até | data |  |  |  |

**Relatórios · Atendimentos**

| Campo ou filtro | Tipo | Opções no protótipo | Texto de exemplo no campo | Obrigatório |
|---|---|---|---|---|
| De | data |  |  |  |
| até | data |  |  |  |

**Relatórios · Base de usuários**

| Campo ou filtro | Tipo | Opções no protótipo | Texto de exemplo no campo | Obrigatório |
|---|---|---|---|---|
| De | data |  |  |  |
| até | data |  |  |  |

## 6. Quem acessa

Permissão no protótipo: `rel_view`.

- Abre para: Adm. produto, Adm. organização, Gestor, Auditoria.
- Não abre para: Médico, Enfermagem, Integração TI, B2C.
- Sem acesso, a tela mostra "Seu perfil não tem acesso a esta área".

- Administradores, gestor e auditoria.

## 7. Back-end

- CPF e telefone mascarados em relatórios e exportações.

O que ainda não existe na API: criar o tipo e o serviço com dados de exemplo, atrás de uma chave desligada, e listar no fim o que o back precisa entregar.

## Pronto quando

- [ ] A tela bate com as fotos e as medidas em 1440×790, 1280×720 e 1920×1080, sem rolar a página.
- [ ] Em 390×844 e 768×1024 nada passa da largura.
- [ ] CPF e telefone sempre mascarados.
- [ ] Todas as ações da lista da seção 5 funcionam ou estão no resumo como dependência do back-end.
- [ ] Textos em português, inglês e espanhol nos arquivos de tradução do projeto.
- [ ] Teclado: Tab percorre tudo, foco visível, Esc fecha janelas e o foco volta para o botão de origem.
- [ ] Checagem de tipos, lint e testes da tela passam, sem quebrar os que já existiam.

Ao terminar, responda com: arquivos alterados, o que falta do back-end, o que ficou diferente do protótipo e por quê, e imagens da tela em 1440×790 e 1280×720. Não siga para a próxima tela.
