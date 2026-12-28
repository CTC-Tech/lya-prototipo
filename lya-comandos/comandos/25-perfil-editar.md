# Comando 25 de 48 · Criar e editar perfil

Leia antes `lya-comandos/00-REGRAS.md` e siga tudo o que está lá. Construa **somente esta tela** no projeto atual, em cima do código que já existe.

**Objetivo:** Nível de acesso por área.

## 1. Antes de escrever código

- Veja as fotos desta tela em `lya-comandos/fotos/`: `perfil-perm.webp`, `perfil-id.webp`, `d-pessoas.webp`.
- Leia `lya-comandos/medidas/25-perfil-editar.md` e `lya-comandos/textos/25-perfil-editar.json`.
- No protótipo (`lya-comandos/referencia/prototipo-lya.html`), a tela é a rota `perfil`: abra o arquivo no navegador com `#perfil` no fim do endereço e escolha o perfil em "Protótipo › Ver como".
- Leia na `lya-comandos/referencia/lya-ao-vivo.html` só as seções: "15 · Perfis: edição por nível de acesso"; "15 · Perfis e Permissões". O arquivo é grande: procure pelo título, não leia inteiro.
- Localize no projeto a página atual desta tela, com os componentes e serviços que ela usa, e entenda antes de mudar.

**Pare aqui e responda em até 15 linhas:** o que será reaproveitado, o que muda, quais dados a API já entrega e quais faltam. Espere o ok para continuar.

## 2. Como construir

- Quatro grupos em abas: Clínico, Lya, Gestão e Sistema, com contagem.
- Cada área tem Sem acesso, Consulta, Edição e Total. A seta abre permissão por permissão.

## 3. Estados que precisam existir

| Estado | Foto | Visto como | Observação |
|---|---|---|---|
| Permissões | `perfil-perm.webp` | Administrador do produto |  |
| Nome e usuários | `perfil-id.webp` | Administrador do produto |  |

Além das fotos, trate também: carregando, lista ou conteúdo vazio, erro da API com "Tentar de novo" e sem permissão.

## 4. Janelas desta tela

| Janela | Foto | O que faz |
|---|---|---|
| Escolher usuários | `d-pessoas.webp` | Serve para grupo e perfil: busca, adicionar e lista de adicionados. |

## 5. Tudo o que se clica

Lista tirada do protótipo. Para ver o que cada ação faz, procure `case "nome-da-acao"` no arquivo do protótipo. Ações do menu lateral e do botão "Protótipo" não entram. Nomes e números das linhas são dados fictícios.

**Perfil · Permissões**

| Texto no protótipo | Ação | Quantas |  |
|---|---|---|---|
| Voltar / Cancelar | `pe-cancel` | 2× |  |
| Permissões / Nome e usuários | `ed-tab` | 2× |  |
| Clínico 13/29 / Lya 19/29 / Gestão 9/24 / Sistema 3/8 | `pe-tab` | 4× |  |
| Sem acesso / Consulta / Edição / Total | `pe-lv` | 12× |  |
| 9/9 Detalhes de Atendimentos / 2/2 Detalhes de Cirurgias / 2/17 Detalhes de Catálogos (Exames, Grupos, Materiais, CID) / 0/1 Detalhes de CIDs da organização | `pe-open` | 4× |  |
| Salvar alterações | `pe-save` |  | algum desativado neste estado |

**Perfil · Nome e usuários**

| Texto no protótipo | Ação | Quantas |  |
|---|---|---|---|
| Voltar / Cancelar | `pe-cancel` | 2× |  |
| Permissões / Nome e usuários | `ed-tab` | 2× |  |
| Ver lista | `ed-users` |  |  |
| Gerenciar usuários | `mem-open` |  |  |
| Salvar alterações | `pe-save` |  | algum desativado neste estado |

**Escolher usuários**

| Texto no protótipo | Ação | Quantas |  |
|---|---|---|---|
| Adicionar | `dx-add` | 6× |  |
| Remover Alice Rocha / Remover Renato Ibrahim | `dx-rm` | 2× |  |
| Cancelar | `close` |  |  |
| Confirmar | `dx-ok` |  |  |

**Campos e filtros**

Nomes de pessoas nas opções são fictícios; no produto, vêm da API.

**Perfil · Permissões**

| Campo ou filtro | Tipo | Opções no protótipo | Texto de exemplo no campo | Obrigatório |
|---|---|---|---|---|
| Buscar permissão | texto |  | Buscar permissão... |  |

**Perfil · Nome e usuários**

| Campo ou filtro | Tipo | Opções no protótipo | Texto de exemplo no campo | Obrigatório |
|---|---|---|---|---|
| Nome do perfil * | texto |  |  |  |

**Escolher usuários**

| Campo ou filtro | Tipo | Opções no protótipo | Texto de exemplo no campo | Obrigatório |
|---|---|---|---|---|
| Adicionar usuário | texto |  | Buscar por nome... |  |

## 6. Quem acessa

Permissão no protótipo: `us_perm`.

- Abre para: Adm. produto, Adm. organização.
- Não abre para: Gestor, Médico, Enfermagem, Auditoria, Integração TI, B2C.
- Sem acesso, a tela mostra "Seu perfil não tem acesso a esta área".

- Só administradores.

## 7. Back-end

- Permissões dos recursos novos (sg_list, sg_edit, int_map e as demais listadas na seção).

O que ainda não existe na API: criar o tipo e o serviço com dados de exemplo, atrás de uma chave desligada, e listar no fim o que o back precisa entregar.

## Pronto quando

- [ ] A tela bate com as fotos e as medidas em 1440×790, 1280×720 e 1920×1080, sem rolar a página.
- [ ] Em 390×844 e 768×1024 nada passa da largura.
- [ ] Combinação fora dos níveis prontos mostra a etiqueta Personalizado.
- [ ] Todas as ações da lista da seção 5 funcionam ou estão no resumo como dependência do back-end.
- [ ] Textos em português, inglês e espanhol nos arquivos de tradução do projeto.
- [ ] Teclado: Tab percorre tudo, foco visível, Esc fecha janelas e o foco volta para o botão de origem.
- [ ] Checagem de tipos, lint e testes da tela passam, sem quebrar os que já existiam.

Ao terminar, responda com: arquivos alterados, o que falta do back-end, o que ficou diferente do protótipo e por quê, e imagens da tela em 1440×790 e 1280×720. Não siga para a próxima tela.
