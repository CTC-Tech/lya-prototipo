# Comando 35 de 48 · Início

Leia antes `lya-comandos/00-REGRAS.md` e siga tudo o que está lá. Construa **somente esta tela** no projeto atual, em cima do código que já existe.

**Objetivo:** O médico confere paciente, agente, modalidade e microfone e começa a atender com um clique.

## 1. Antes de escrever código

- Veja as fotos desta tela em `lya-comandos/fotos/`: `inicio.webp`, `inicio-b2c.webp`, `preparar.webp`, `d-tele.webp`, `d-cir.webp`, `d-mic.webp`, `d-lim.webp`, `d-nw.webp`, `d-video.webp`.
- Leia `lya-comandos/medidas/35-inicio.md` e `lya-comandos/textos/35-inicio.json`.
- No protótipo (`lya-comandos/referencia/prototipo-lya.html`), a tela é a rota `inicio`: abra o arquivo no navegador com `#inicio` no fim do endereço e escolha o perfil em "Protótipo › Ver como".
- Leia na `lya-comandos/referencia/lya-ao-vivo.html` só as seções: "02 · Home: iniciar atendimento"; "Telemedicina: manter o médico na Lya"; "Primeiros passos: jornada inicial do cliente". O arquivo é grande: procure pelo título, não leia inteiro.
- Localize no projeto a página atual desta tela, com os componentes e serviços que ela usa, e entenda antes de mudar.

**Pare aqui e responda em até 15 linhas:** o que será reaproveitado, o que muda, quais dados a API já entrega e quais faltam. Espere o ok para continuar.

## 2. Como construir

- Três colunas coladas, sem margem de página: lista de atendimentos (256 px), centro e painel do atendimento (288 px).
- Centro: saudação (20 px, única exceção ao título de 24), data, botão Iniciar atendimento e a caixa Fale com a Lya no rodapé.
- Painel da direita: paciente, agente, modalidade, microfone com nível de sinal, conexão, estilo do texto, idioma e data. Abaixo, Ferramentas: Calculadoras e Anexar arquivo. Calculadoras abre no próprio painel.
- Agente com Fluxo cirúrgico abre antes a janela "Confirmar aviso de cirurgia". Telemedicina troca o botão por "Compartilhar e iniciar" e abre a janela da videochamada.

**Cuidados neste projeto**

- Não alterar a conexão de transcrição. Aqui muda a tela, não o motor.
- A Lya não grava áudio: transcreve ao vivo. Não escrever gravação em nenhum texto.

## 3. Estados que precisam existir

| Estado | Foto | Visto como | Observação |
|---|---|---|---|
| Organização (B2B) | `inicio.webp` | Médico |  |
| B2C | `inicio-b2c.webp` | Médico particular (B2C) | Nome do médico no lugar do hospital e faixa de plano no rodapé. |
| Preparar atendimento | `preparar.webp` | Médico | Abre por Pacientes › Atender sem cadastro. Os mesmos dados do painel da direita, em página própria. |

Além das fotos, trate também: carregando, lista ou conteúdo vazio, erro da API com "Tentar de novo" e sem permissão.

## 4. Janelas desta tela

| Janela | Foto | O que faz |
|---|---|---|
| Telemedicina: compartilhar a aba | `d-tele.webp` | Duas colunas: onde está a chamada e o áudio. Cabe sem rolar em 1280×720. |
| Iniciar atendimento cirúrgico | `d-cir.webp` | Aviso, procedimentos e equipe numa janela só. Iniciar libera com a equipe completa. |
| Microfone sem sinal | `d-mic.webp` | Aparece no lugar de começar: o que conferir, qual microfone e Testar de novo. |
| Limite de atendimentos atingido | `d-lim.webp` | Explica qual limite acabou, quando renova e leva a Planos. |
| Novidades | `d-nw.webp` | Uma novidade por vez, com Ver tudo e Próximo. |
| Vídeo dos primeiros passos | `d-video.webp` | Espaço do vídeo de 90 segundos; o vídeo ainda não existe. |

## 5. Tudo o que se clica

Lista tirada do protótipo. Para ver o que cada ação faz, procure `case "nome-da-acao"` no arquivo do protótipo. Ações do menu lateral e do botão "Protótipo" não entram. Nomes e números das linhas são dados fictícios.

**Início**

| Texto no protótipo | Ação | Quantas |  |
|---|---|---|---|
| Ocultar a lista | `wk-list` |  |  |
| PM Paulo Mendes Clínica Médica 09:21 / BL Beatriz Lopes Clínica Médica 24/10 / SC Sem cadastro Clínica Médica 24/10 / RA Rogério Alves Gastroenterologia 20/10 / BL Beatriz Lopes Cardiologia 24/10 / BL Beatriz Lopes Clínica Médica 23/10 / BL Beatriz Lopes Urologia 21/10 / AR Ana Ribeiro Gastroenterologia 21/10 | `hist-ver` | 8× |  |
| Iniciar atendimento | `hp-start` |  |  |
| Mais opções | `chat-plus` |  |  |
| Fontes 3 de 3 | `chat-fontes` |  |  |
| Ditar pergunta | `chat-dict` |  |  |
| Enviar | `chat-send` |  |  |
| Ocultar o painel do atendimento | `wk-info` |  |  |
| Paulo Mendes Trocar / Presencial / Telemedicina / Conciso / Detalhado | `prep` | 5× |  |
| Clínica Médica | `ag-tg` |  |  |
| Jabra Speak 510 | `mic-tg` |  |  |
| Português | `lang-tg` |  |  |
| Calculadoras | `home-calc` |  |  |

**Início no B2C**

| Texto no protótipo | Ação | Quantas |  |
|---|---|---|---|
| Ocultar a lista | `wk-list` |  |  |
| FO Fernando Oliveira Dermatologia 08:40 / AR Ana Ribeiro Dermatologia 16:02 / CS Clara Souza Dermatologia 24/10 / SC Sem cadastro Dermatologia 23/10 / ML Marcos Lima Dermatologia 02/10 | `hist-ver` | 5× |  |
| Iniciar atendimento | `hp-start` |  |  |
| Ocultar o painel do atendimento | `wk-info` |  |  |
| Fernando Oliveira Trocar / Presencial / Telemedicina / Conciso / Detalhado | `prep` | 5× |  |
| Clínica Médica | `ag-tg` |  |  |
| Jabra Speak 510 | `mic-tg` |  |  |
| Português | `lang-tg` |  |  |
| Calculadoras | `home-calc` |  |  |

**Preparar atendimento**

| Texto no protótipo | Ação | Quantas |  |
|---|---|---|---|
| Trocar paciente / Presencial / Telemedicina | `prep` | 3× |  |
| Clínica Médica Gastroenterologia Cardiologia Dermatologia Pe | `prep-as` |  |  |

**Telemedicina: compartilhar a aba**

| Texto no protótipo | Ação | Quantas |  |
|---|---|---|---|
| Ver no painel lateral (demonstração) | `lat-open` |  |  |
| Google Meet / Zoom no navegador / Teams no navegador / WhatsApp Web / Outra no navegador | `tele-plat` | 5× |  |
| Meet · Consulta Paulo Mendes / Lya Health · Atendimento / Gmail · Caixa de entrada | `tele-tab` | 3× |  |
| Alternar | `tele-audio` |  |  |
| Alternar | `tele-keep` |  |  |
| Cancelar | `close` |  |  |
| Compartilhar e iniciar | `tele-go` |  |  |

**Iniciar atendimento cirúrgico**

| Texto no protótipo | Ação | Quantas |  |
|---|---|---|---|
| Remover Artrodese de médias e grandes articulações de membro / Remover Retirada de material de síntese | `cir-rmp` | 2× |  |
| Tornar principal | `cir-main` |  |  |
| Limpar Cirurgião principal / Limpar 1º assistente | `cir-clr` | 2× |  |
| Cancelar | `close` |  |  |
| Iniciar atendimento | `cir-go` |  | algum desativado neste estado |

**Microfone sem sinal**

| Texto no protótipo | Ação | Quantas |  |
|---|---|---|---|
| Cancelar | `close` |  |  |
| Testar de novo | `mic-test` |  |  |

**Limite de atendimentos atingido**

| Texto no protótipo | Ação | Quantas |  |
|---|---|---|---|
| Fechar | `close` |  |  |

**Novidades**

| Texto no protótipo | Ação | Quantas |  |
|---|---|---|---|
| Fechar | `nw-x` |  |  |
| Ver mais | `nw-more` |  |  |
| Anterior | `nw-p` |  | algum desativado neste estado |
| Próximo | `nw-n` |  |  |

**Vídeo dos primeiros passos**

| Texto no protótipo | Ação | Quantas |  |
|---|---|---|---|
| Fechar | `close` |  |  |

**Campos e filtros**

Nomes de pessoas nas opções são fictícios; no produto, vêm da API.

**Início**

| Campo ou filtro | Tipo | Opções no protótipo | Texto de exemplo no campo | Obrigatório |
|---|---|---|---|---|
| Buscar paciente | texto |  | Buscar paciente |  |
| Pergunta para a Lya | texto longo |  | Pergunte para a Lya |  |
| Arquivos | arquivo |  |  |  |
| Anexar arquivo | arquivo |  |  |  |

**Início no B2C**

| Campo ou filtro | Tipo | Opções no protótipo | Texto de exemplo no campo | Obrigatório |
|---|---|---|---|---|
| Buscar paciente | texto |  | Buscar paciente |  |
| Anexar arquivo | arquivo |  |  |  |

**Preparar atendimento**

| Campo ou filtro | Tipo | Opções no protótipo | Texto de exemplo no campo | Obrigatório |
|---|---|---|---|---|
| Agente | lista | Clínica Médica / Gastroenterologia / Cardiologia / Dermatologia / Pediatria / Pronto-socorro / Centro cirúrgico |  |  |
| Anexar exame ou laudo | arquivo |  |  |  |
| Microfone | lista | Jabra Speak 510 · USB / Microfone interno |  |  |

**Iniciar atendimento cirúrgico**

| Campo ou filtro | Tipo | Opções no protótipo | Texto de exemplo no campo | Obrigatório |
|---|---|---|---|---|
| Aviso de cirurgia * | lista | Escolher o aviso / AV-331240 / AV-331198 |  |  |
| Data do aviso | texto |  |  |  |
| Incluir procedimento | lista | Incluir procedimento / 30733057 · Artroscopia de joelho / 30727049 · Tenorrafia / 30725178 · Fixação externa |  |  |
| Cirurgião principal * | lista | Buscar por nome / Dra. Helena Duarte · CRM 123456/SP / Dra. Júlia Prado · CRM 190334/SP / Dr. Eduardo Faria · CRM 99120/SP / Dra. Lívia Castro · CRM 140552/SP / Dr. Caio Moreira · CRM 175330/SP |  |  |
| 1º assistente * | lista | Buscar por nome / Dr. Rafael Nunes · CRM 220981/SP / Dra. Júlia Prado · CRM 190334/SP / Dr. Eduardo Faria · CRM 99120/SP / Dra. Lívia Castro · CRM 140552/SP / Dr. Caio Moreira · CRM 175330/SP |  |  |
| 2º assistente | lista | Buscar por nome / Dra. Júlia Prado · CRM 190334/SP / Dr. Eduardo Faria · CRM 99120/SP / Dra. Lívia Castro · CRM 140552/SP / Dr. Caio Moreira · CRM 175330/SP |  |  |
| Anestesista * | lista | Buscar por nome / Dra. Júlia Prado · CRM 190334/SP / Dr. Eduardo Faria · CRM 99120/SP / Dra. Lívia Castro · CRM 140552/SP / Dr. Caio Moreira · CRM 175330/SP |  |  |

**Microfone sem sinal**

| Campo ou filtro | Tipo | Opções no protótipo | Texto de exemplo no campo | Obrigatório |
|---|---|---|---|---|
| Microfone | lista | Jabra Speak 510 / Microfone interno |  |  |

## 6. Quem acessa

Permissão no protótipo: `at_criar`.

- Abre para: Adm. produto, Adm. organização, Gestor, Médico, Enfermagem, B2C.
- Não abre para: Auditoria, Integração TI.
- Sem acesso, a tela mostra "Seu perfil não tem acesso a esta área".

- Médico vê só os próprios atendimentos na lista.
- B2C gratuito: no lugar da caixa Fale com a Lya aparece a faixa que leva a Planos.
- Auditoria e qualidade e Integração TI não atendem: não têm esta tela.

## 7. Back-end

Nada novo identificado: usar os serviços que já existem. Se faltar algum dado, avisar em vez de inventar.

O que ainda não existe na API: criar o tipo e o serviço com dados de exemplo, atrás de uma chave desligada, e listar no fim o que o back precisa entregar.

## 8. Em aberto: não decidir sozinho

- Extensão do Chrome: Usar a extensão que a Lya já tem, sem criar outra: testar nela o áudio da chamada na transcrição ao vivo, sem gravar (Lya ao vivo). (com Dev)

## Pronto quando

- [ ] A tela bate com as fotos e as medidas em 1440×790, 1280×720 e 1920×1080, sem rolar a página.
- [ ] Em 390×844 e 768×1024 nada passa da largura.
- [ ] A lista da esquerda recolhe e volta pelo botão do topo dela.
- [ ] Com o microfone sem sinal ou sem permissão, Iniciar abre um aviso com o que conferir, em vez de começar.
- [ ] Todas as ações da lista da seção 5 funcionam ou estão no resumo como dependência do back-end.
- [ ] Textos em português, inglês e espanhol nos arquivos de tradução do projeto.
- [ ] Teclado: Tab percorre tudo, foco visível, Esc fecha janelas e o foco volta para o botão de origem.
- [ ] Checagem de tipos, lint e testes da tela passam, sem quebrar os que já existiam.

Ao terminar, responda com: arquivos alterados, o que falta do back-end, o que ficou diferente do protótipo e por quê, e imagens da tela em 1440×790 e 1280×720. Não siga para a próxima tela.
