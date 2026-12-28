# Comando 11 de 48 · Usuários (lista)

Leia antes `lya-comandos/00-REGRAS.md` e siga tudo o que está lá. Construa **somente esta tela** no projeto atual, em cima do código que já existe.

**Objetivo:** Pessoas da organização.

## 1. Antes de escrever código

- Veja as fotos desta tela em `lya-comandos/fotos/`: `usuarios.webp`, `d-excluir.webp`.
- Leia `lya-comandos/medidas/11-usuarios.md` e `lya-comandos/textos/11-usuarios.json`.
- No protótipo (`lya-comandos/referencia/prototipo-lya.html`), a tela é a rota `usuarios`: abra o arquivo no navegador com `#usuarios` no fim do endereço e escolha o perfil em "Protótipo › Ver como".
- Leia na `lya-comandos/referencia/lya-ao-vivo.html` só as seções: "14 · Usuários: cadastro e edição". O arquivo é grande: procure pelo título, não leia inteiro.
- Localize no projeto a página atual desta tela, com os componentes e serviços que ela usa, e entenda antes de mudar.

**Pare aqui e responda em até 15 linhas:** o que será reaproveitado, o que muda, quais dados a API já entrega e quais faltam. Espere o ok para continuar.

## 2. Como construir

- Linha de 44 px com avatar de 30 px, nome e profissão.

## 3. Estados que precisam existir

| Estado | Foto | Visto como | Observação |
|---|---|---|---|
| Lista | `usuarios.webp` | Administrador do produto |  |

Além das fotos, trate também: carregando, lista ou conteúdo vazio, erro da API com "Tentar de novo" e sem permissão.

## 4. Janelas desta tela

| Janela | Foto | O que faz |
|---|---|---|
| Confirmar exclusão | `d-excluir.webp` | Padrão de toda confirmação que apaga: o que muda, Cancelar e a ação em vermelho suave. |

## 5. Tudo o que se clica

Lista tirada do protótipo. Para ver o que cada ação faz, procure `case "nome-da-acao"` no arquivo do protótipo. Ações do menu lateral e do botão "Protótipo" não entram. Nomes e números das linhas são dados fictícios.

**Usuários**

| Texto no protótipo | Ação | Quantas |  |
|---|---|---|---|
| AR Alice Rocha Psicólogo · Outros alice.rocha@hospitalaurora (e os demais da lista) | `usr-open` | 10× |  |
| Página anterior / 1 / 2 / 4 / 5 / Próxima página | `pg` | 6× | algum desativado neste estado |

**Confirmar exclusão**

| Texto no protótipo | Ação | Quantas |  |
|---|---|---|---|
| Cancelar | `close` |  |  |
| Excluir | `gdlg-ok` |  |  |

**Campos e filtros**

Nomes de pessoas nas opções são fictícios; no produto, vêm da API.

**Usuários**

| Campo ou filtro | Tipo | Opções no protótipo | Texto de exemplo no campo | Obrigatório |
|---|---|---|---|---|
| Buscar usuário | texto |  | Digite o nome do usuário |  |
| Status | lista | Todos os status / Ativo / Pendente / Inativo |  |  |
| Profissão | lista | Todas as profissões / Enfermeiro / Fisioterapeuta / Nutricionista / Psicólogo / Tecnologia da Informação (TI) / Médico / Assistente Social … (9 opções) |  |  |
| Ordenar por | lista | Mais antigo / Mais novo / De A a Z / De Z a A |  |  |
| Registros por página | lista | 10 / 25 / 50 |  |  |

## 6. Quem acessa

Permissão no protótipo: `us_list`.

- Abre para: Adm. produto, Adm. organização, Gestor, Auditoria, Integração TI.
- Não abre para: Médico, Enfermagem, B2C.
- Sem acesso, a tela mostra "Seu perfil não tem acesso a esta área".

- Administradores criam. Gestor, auditoria e Integração TI só consultam.

## 7. Back-end

Nada novo identificado: usar os serviços que já existem. Se faltar algum dado, avisar em vez de inventar.

O que ainda não existe na API: criar o tipo e o serviço com dados de exemplo, atrás de uma chave desligada, e listar no fim o que o back precisa entregar.

## Pronto quando

- [ ] A tela bate com as fotos e as medidas em 1440×790, 1280×720 e 1920×1080, sem rolar a página.
- [ ] Em 390×844 e 768×1024 nada passa da largura.
- [ ] Inativo aparece em vermelho, com ícone.
- [ ] Todas as ações da lista da seção 5 funcionam ou estão no resumo como dependência do back-end.
- [ ] Textos em português, inglês e espanhol nos arquivos de tradução do projeto.
- [ ] Teclado: Tab percorre tudo, foco visível, Esc fecha janelas e o foco volta para o botão de origem.
- [ ] Checagem de tipos, lint e testes da tela passam, sem quebrar os que já existiam.

Ao terminar, responda com: arquivos alterados, o que falta do back-end, o que ficou diferente do protótipo e por quê, e imagens da tela em 1440×790 e 1280×720. Não siga para a próxima tela.
