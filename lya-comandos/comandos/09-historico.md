# Comando 09 de 48 · Histórico

Leia antes `lya-comandos/00-REGRAS.md` e siga tudo o que está lá. Construa **somente esta tela** no projeto atual, em cima do código que já existe.

**Objetivo:** Encontrar, revisar e reabrir atendimentos.

## 1. Antes de escrever código

- Veja as fotos desta tela em `lya-comandos/fotos/`: `historico.webp`, `historico-m.webp`, `d-export.webp`, `d-comprov.webp`, `d-resend.webp`.
- Leia `lya-comandos/medidas/09-historico.md` e `lya-comandos/textos/09-historico.json`.
- No protótipo (`lya-comandos/referencia/prototipo-lya.html`), a tela é a rota `historico`: abra o arquivo no navegador com `#historico` no fim do endereço e escolha o perfil em "Protótipo › Ver como".
- Leia na `lya-comandos/referencia/lya-ao-vivo.html` só as seções: "08 · Histórico". O arquivo é grande: procure pelo título, não leia inteiro.
- Localize no projeto a página atual desta tela, com os componentes e serviços que ela usa, e entenda antes de mudar.

**Pare aqui e responda em até 15 linhas:** o que será reaproveitado, o que muda, quais dados a API já entrega e quais faltam. Espere o ok para continuar.

## 2. Como construir

- Abas por situação com contagem: Todos, Para revisar, Integrados, Com erro de envio, Não sumarizados.
- Filtros numa linha: busca, período, agente, profissional e "Só com documentos editados". O escopo aparece como etiqueta no fim da linha.
- Em 1280 de largura as células reduzem a margem lateral para caber todas as colunas.

## 3. Estados que precisam existir

| Estado | Foto | Visto como | Observação |
|---|---|---|---|
| Visão da organização | `historico.webp` | Administrador do produto |  |
| Visão do médico | `historico-m.webp` | Médico |  |

Além das fotos, trate também: carregando, lista ou conteúdo vazio, erro da API com "Tentar de novo" e sem permissão.

## 4. Janelas desta tela

| Janela | Foto | O que faz |
|---|---|---|
| Exportar atendimentos | `d-export.webp` | Usa os filtros da tela. CPF e telefone sempre mascarados. Fica na Auditoria. |
| Comprovante do envio | `d-comprov.webp` | Protocolo, destino, quem assinou e o que foi enviado. |
| Reenviar ao prontuário | `d-resend.webp` | Avisa que o prontuário pode receber duas vezes. |

## 5. Tudo o que se clica

Lista tirada do protótipo. Para ver o que cada ação faz, procure `case "nome-da-acao"` no arquivo do protótipo. Ações do menu lateral e do botão "Protótipo" não entram. Nomes e números das linhas são dados fictícios.

**Histórico (organização)**

| Texto no protótipo | Ação | Quantas |  |
|---|---|---|---|
| Exportar | `hist-exp` |  |  |
| Todos 126 / Para revisar 17 / Integrados 75 / Com erro de envio 16 / Não sumarizados 18 | `hf` | 5× |  |
| Continuar revisão | `hist-open` |  |  |
| Ver | `hist-ver` | 7× |  |
| Por quê? | `toast` | 2× |  |
| Página anterior / 1 / 2 / 12 / 13 / Próxima página | `pg` | 6× | algum desativado neste estado |

**Histórico (médico)**

| Texto no protótipo | Ação | Quantas |  |
|---|---|---|---|
| Exportar | `hist-exp` |  |  |
| Todos 40 / Para revisar 9 / Integrados 20 / Com erro de envio 5 / Não sumarizados 6 | `hf` | 5× |  |
| Continuar revisão | `hist-open` | 2× |  |
| Ver | `hist-ver` | 7× |  |
| Por quê? | `toast` |  |  |
| Página anterior / 1 / 2 / 3 / 4 / Próxima página | `pg` | 6× | algum desativado neste estado |

**Exportar atendimentos**

| Texto no protótipo | Ação | Quantas |  |
|---|---|---|---|
| Planilha (CSV) / PDF dos relatórios | `seg-pick` | 2× |  |
| Alternar | `tog` | 3× |  |
| Cancelar | `close` |  |  |
| Exportar | `hist-exp-go` |  |  |

**Comprovante do envio**

| Texto no protótipo | Ação | Quantas |  |
|---|---|---|---|
| Copiar | `toast` |  |  |
| Fechar | `close` |  |  |

**Reenviar ao prontuário**

| Texto no protótipo | Ação | Quantas |  |
|---|---|---|---|
| Cancelar | `close` |  |  |
| Reenviar | `resend-go` |  |  |

**Campos e filtros**

Nomes de pessoas nas opções são fictícios; no produto, vêm da API.

**Histórico (organização)**

| Campo ou filtro | Tipo | Opções no protótipo | Texto de exemplo no campo | Obrigatório |
|---|---|---|---|---|
| Buscar | texto |  | Paciente ou agente |  |
| Período | lista | Hoje / Últimos 7 dias / Últimos 30 dias |  |  |
| Agente | lista | Todos os agentes / Anestesia · Ambulatório / Cardiologia / Centro cirúrgico / Clínica Médica / Dermatologia · Ambulatório / Endocrinologia · Ambulatório / Gastroenterologia … (31 opções) |  |  |
| Profissional | lista | Todos os profissionais / Dra. Helena Duarte / Dr. Rafael Nunes / Dra. Júlia Prado / Enf. Tiago Rocha |  |  |
| Só com documentos editados | liga e desliga |  |  |  |
| Registros por página | lista | 10 / 25 / 50 |  |  |

**Histórico (médico)**

| Campo ou filtro | Tipo | Opções no protótipo | Texto de exemplo no campo | Obrigatório |
|---|---|---|---|---|
| Buscar | texto |  | Paciente ou agente |  |
| Período | lista | Hoje / Últimos 7 dias / Últimos 30 dias |  |  |
| Agente | lista | Todos os agentes / Anestesia · Ambulatório / Cardiologia / Centro cirúrgico / Clínica Médica / Dermatologia · Ambulatório / Endocrinologia · Ambulatório / Gastroenterologia … (31 opções) |  |  |
| Profissional | lista | Dra. Helena Duarte |  |  |
| Só com documentos editados | liga e desliga |  |  |  |
| Registros por página | lista | 10 / 25 / 50 |  |  |

## 6. Quem acessa

Permissão no protótipo: `clin` (qualquer permissão clínica).

- Abre para: Adm. produto, Adm. organização, Gestor, Médico, Enfermagem, Auditoria, B2C.
- Não abre para: Integração TI.
- Sem acesso, a tela mostra "Seu perfil não tem acesso a esta área".

- Quem tem at_org (administradores, gestor, auditoria) vê a organização inteira.
- Médico: só os próprios, sem a coluna Profissional e com o nome dele travado no filtro. A regra é do servidor, na lista, na busca e na exportação.

## 7. Back-end

- Filtrar por profissional no servidor (lista, busca e exportação).
- Exportação com CPF e telefone mascarados e registro na Auditoria.

O que ainda não existe na API: criar o tipo e o serviço com dados de exemplo, atrás de uma chave desligada, e listar no fim o que o back precisa entregar.

## Pronto quando

- [ ] A tela bate com as fotos e as medidas em 1440×790, 1280×720 e 1920×1080, sem rolar a página.
- [ ] Em 390×844 e 768×1024 nada passa da largura.
- [ ] Os filtros de agente e profissional têm "Todos…" no topo; período tem Hoje, Últimos 7 dias e Últimos 30 dias.
- [ ] O botão da linha muda com a situação: Continuar revisão, Ver ou Por quê?.
- [ ] Todas as ações da lista da seção 5 funcionam ou estão no resumo como dependência do back-end.
- [ ] Textos em português, inglês e espanhol nos arquivos de tradução do projeto.
- [ ] Teclado: Tab percorre tudo, foco visível, Esc fecha janelas e o foco volta para o botão de origem.
- [ ] Checagem de tipos, lint e testes da tela passam, sem quebrar os que já existiam.

Ao terminar, responda com: arquivos alterados, o que falta do back-end, o que ficou diferente do protótipo e por quê, e imagens da tela em 1440×790 e 1280×720. Não siga para a próxima tela.
