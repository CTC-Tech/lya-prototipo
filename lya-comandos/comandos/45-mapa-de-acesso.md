# Comando 45 de 48 · Mapa de acesso

Leia antes `lya-comandos/00-REGRAS.md` e siga tudo o que está lá. Construa **somente esta tela** no projeto atual, em cima do código que já existe.

**Objetivo:** Quem pode fazer o quê, num só lugar.

## 1. Antes de escrever código

- Veja as fotos desta tela em `lya-comandos/fotos/`: `gov-tel.webp`, `gov-perm.webp`, `gov-grp.webp`.
- Leia `lya-comandos/medidas/45-mapa-de-acesso.md` e `lya-comandos/textos/45-mapa-de-acesso.json`.
- No protótipo (`lya-comandos/referencia/prototipo-lya.html`), a tela é a rota `governanca`: abra o arquivo no navegador com `#governanca` no fim do endereço e escolha o perfil em "Protótipo › Ver como".
- Leia na `lya-comandos/referencia/lya-ao-vivo.html` só as seções: "Mapa de acesso: telas por usuário". O arquivo é grande: procure pelo título, não leia inteiro.
- Esta tela não existe hoje no projeto: criar. Localize antes os componentes parecidos que dá para reaproveitar.

**Pare aqui e responda em até 15 linhas:** o que será reaproveitado, o que muda, quais dados a API já entrega e quais faltam. Espere o ok para continuar.

## 2. Como construir

- Indicadores em etiquetas ao lado do título.
- Telas por usuário: nomes das telas na vertical, com o nome inteiro na dica. Em telas com menos de 760 px de altura a linha de totais some.

## 3. Estados que precisam existir

| Estado | Foto | Visto como | Observação |
|---|---|---|---|
| Telas por usuário | `gov-tel.webp` | Administrador do produto |  |
| Perfis × permissões | `gov-perm.webp` | Administrador do produto |  |
| Grupos × agentes | `gov-grp.webp` | Administrador do produto |  |

Além das fotos, trate também: carregando, lista ou conteúdo vazio, erro da API com "Tentar de novo" e sem permissão.

## 5. Tudo o que se clica

Lista tirada do protótipo. Para ver o que cada ação faz, procure `case "nome-da-acao"` no arquivo do protótipo. Ações do menu lateral e do botão "Protótipo" não entram. Nomes e números das linhas são dados fictícios.

**Mapa de acesso · Telas por usuário**

| Texto no protótipo | Ação | Quantas |  |
|---|---|---|---|
| Exportar CSV | `gdlg` |  |  |
| AR Alice Rocha — — — — — — — — — — — — — — — (e os demais da lista) | `usr-open` | 10× |  |
| Página anterior / 1 / 2 / 4 / 5 / Próxima página | `pg` | 6× | algum desativado neste estado |

**Mapa de acesso · Perfis × permissões**

| Texto no protótipo | Ação | Quantas |  |
|---|---|---|---|
| Exportar CSV | `gdlg` |  |  |
| Administrador produto / Administrador da organização / Gestor clínico / Médico / Enfermagem / Auditoria e qualidade / Integração TI | `open-prof` | 7× |  |

**Mapa de acesso · Grupos × agentes**

| Texto no protótipo | Ação | Quantas |  |
|---|---|---|---|
| Exportar CSV | `gdlg` |  |  |

**Campos e filtros**

Nomes de pessoas nas opções são fictícios; no produto, vêm da API.

**Mapa de acesso · Telas por usuário**

| Campo ou filtro | Tipo | Opções no protótipo | Texto de exemplo no campo | Obrigatório |
|---|---|---|---|---|
| Buscar usuário | texto |  | Buscar usuário |  |
| Perfil | lista | Todos os perfis / Administrador produto / Administrador da organização / Gestor clínico / Médico (padrão) / Enfermagem / Auditoria e qualidade / Integração TI |  |  |
| Quem acessa a tela | lista | Qualquer tela / Quem acessa: Iniciar atendimento / Quem acessa: Pacientes / Quem acessa: Histórico / Quem acessa: Fale com a Lya / Quem acessa: Prompts / Quem acessa: Agentes / Quem acessa: Fluxos … (20 opções) |  |  |
| Registros por página | lista | 10 / 25 / 50 |  |  |

## 6. Quem acessa

Permissão no protótipo: `aud_view`.

- Abre para: Adm. produto, Adm. organização, Gestor, Auditoria.
- Não abre para: Médico, Enfermagem, Integração TI, B2C.
- Sem acesso, a tela mostra "Seu perfil não tem acesso a esta área".

- Administradores, gestor e auditoria.

## 7. Back-end

- Confirmar se dá para montar com perfis, grupos e usuários que a API já devolve.

O que ainda não existe na API: criar o tipo e o serviço com dados de exemplo, atrás de uma chave desligada, e listar no fim o que o back precisa entregar.

## Pronto quando

- [ ] A tela bate com as fotos e as medidas em 1440×790, 1280×720 e 1920×1080, sem rolar a página.
- [ ] Em 390×844 e 768×1024 nada passa da largura.
- [ ] Clicar na linha abre o usuário.
- [ ] Todas as ações da lista da seção 5 funcionam ou estão no resumo como dependência do back-end.
- [ ] Textos em português, inglês e espanhol nos arquivos de tradução do projeto.
- [ ] Teclado: Tab percorre tudo, foco visível, Esc fecha janelas e o foco volta para o botão de origem.
- [ ] Checagem de tipos, lint e testes da tela passam, sem quebrar os que já existiam.

Ao terminar, responda com: arquivos alterados, o que falta do back-end, o que ficou diferente do protótipo e por quê, e imagens da tela em 1440×790 e 1280×720. Não siga para a próxima tela.
