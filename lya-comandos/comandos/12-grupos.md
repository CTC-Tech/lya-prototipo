# Comando 12 de 48 · Grupos (lista e edição)

Leia antes `lya-comandos/00-REGRAS.md` e siga tudo o que está lá. Construa **somente esta tela** no projeto atual, em cima do código que já existe.

**Objetivo:** Quem usa quais agentes.

## 1. Antes de escrever código

- Veja as fotos desta tela em `lya-comandos/fotos/`: `grupos.webp`, `grupo.webp`, `d-pessoas.webp`, `d-excluir.webp`.
- Leia `lya-comandos/medidas/12-grupos.md` e `lya-comandos/textos/12-grupos.json`.
- No protótipo (`lya-comandos/referencia/prototipo-lya.html`), a tela é a rota `grupos`: abra o arquivo no navegador com `#grupos` no fim do endereço e escolha o perfil em "Protótipo › Ver como".
- Leia na `lya-comandos/referencia/lya-ao-vivo.html` só as seções: "16 · Grupos". O arquivo é grande: procure pelo título, não leia inteiro.
- Localize no projeto a página atual desta tela, com os componentes e serviços que ela usa, e entenda antes de mudar.

**Pare aqui e responda em até 15 linhas:** o que será reaproveitado, o que muda, quais dados a API já entrega e quais faltam. Espere o ok para continuar.

## 2. Como construir

- Etiqueta Global nos grupos que vêm do painel administrativo.

## 3. Estados que precisam existir

| Estado | Foto | Visto como | Observação |
|---|---|---|---|
| Lista | `grupos.webp` | Administrador do produto |  |
| Editar grupo | `grupo.webp` | Administrador do produto |  |

Além das fotos, trate também: carregando, lista ou conteúdo vazio, erro da API com "Tentar de novo" e sem permissão.

## 4. Janelas desta tela

| Janela | Foto | O que faz |
|---|---|---|
| Escolher usuários | `d-pessoas.webp` | Serve para grupo e perfil: busca, adicionar e lista de adicionados. |
| Confirmar exclusão | `d-excluir.webp` | Padrão de toda confirmação que apaga: o que muda, Cancelar e a ação em vermelho suave. |

## 5. Tudo o que se clica

Lista tirada do protótipo. Para ver o que cada ação faz, procure `case "nome-da-acao"` no arquivo do protótipo. Ações do menu lateral e do botão "Protótipo" não entram. Nomes e números das linhas são dados fictícios.

**Grupos**

| Texto no protótipo | Ação | Quantas |  |
|---|---|---|---|
| Revisar | `rev-open` |  |  |
| Neurocirurgia Global Alice Rocha, Renato Ibrahim 04/10/2026, (e os demais da lista) | `grp-open` | 10× |  |
| Página anterior / 1 / 2 / 3 / 4 / Próxima página | `pg` | 6× | algum desativado neste estado |

**Editar grupo**

| Texto no protótipo | Ação | Quantas |  |
|---|---|---|---|
| Voltar / Cancelar | `ge-cancel` | 2× |  |
| Ver lista | `ed-users` |  |  |
| Gerenciar usuários | `mem-open` |  |  |
| Atualizar | `ge-save` |  | algum desativado neste estado |

**Escolher usuários**

| Texto no protótipo | Ação | Quantas |  |
|---|---|---|---|
| Adicionar | `dx-add` | 6× |  |
| Remover Alice Rocha / Remover Renato Ibrahim | `dx-rm` | 2× |  |
| Cancelar | `close` |  |  |
| Confirmar | `dx-ok` |  |  |

**Confirmar exclusão**

| Texto no protótipo | Ação | Quantas |  |
|---|---|---|---|
| Cancelar | `close` |  |  |
| Excluir | `gdlg-ok` |  |  |

**Campos e filtros**

Nomes de pessoas nas opções são fictícios; no produto, vêm da API.

**Grupos**

| Campo ou filtro | Tipo | Opções no protótipo | Texto de exemplo no campo | Obrigatório |
|---|---|---|---|---|
| Digite o nome do grupo | texto |  | Digite o nome do grupo |  |
| Ordenação | lista | Mais novo / Mais antigo / De A a Z / De Z a A |  |  |
| Registros por página | lista | 10 / 25 / 50 |  |  |

**Editar grupo**

| Campo ou filtro | Tipo | Opções no protótipo | Texto de exemplo no campo | Obrigatório |
|---|---|---|---|---|
| Nome do grupo * Global | texto |  |  |  |

**Escolher usuários**

| Campo ou filtro | Tipo | Opções no protótipo | Texto de exemplo no campo | Obrigatório |
|---|---|---|---|---|
| Adicionar usuário | texto |  | Buscar por nome... |  |

## 6. Quem acessa

Permissão no protótipo: `gr_list`.

- Abre para: Adm. produto, Adm. organização, Gestor, Auditoria.
- Não abre para: Médico, Enfermagem, Integração TI, B2C.
- Sem acesso, a tela mostra "Seu perfil não tem acesso a esta área".

- Administradores criam; gestor e auditoria consultam.

## 7. Back-end

Nada novo identificado: usar os serviços que já existem. Se faltar algum dado, avisar em vez de inventar.

O que ainda não existe na API: criar o tipo e o serviço com dados de exemplo, atrás de uma chave desligada, e listar no fim o que o back precisa entregar.

## Pronto quando

- [ ] A tela bate com as fotos e as medidas em 1440×790, 1280×720 e 1920×1080, sem rolar a página.
- [ ] Em 390×844 e 768×1024 nada passa da largura.
- [ ] Nome de grupo global não muda; só os membros.
- [ ] Todas as ações da lista da seção 5 funcionam ou estão no resumo como dependência do back-end.
- [ ] Textos em português, inglês e espanhol nos arquivos de tradução do projeto.
- [ ] Teclado: Tab percorre tudo, foco visível, Esc fecha janelas e o foco volta para o botão de origem.
- [ ] Checagem de tipos, lint e testes da tela passam, sem quebrar os que já existiam.

Ao terminar, responda com: arquivos alterados, o que falta do back-end, o que ficou diferente do protótipo e por quê, e imagens da tela em 1440×790 e 1280×720. Não siga para a próxima tela.
