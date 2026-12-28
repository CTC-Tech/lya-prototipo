# Comando 13 de 48 · Perfis e permissões (lista)

Leia antes `lya-comandos/00-REGRAS.md` e siga tudo o que está lá. Construa **somente esta tela** no projeto atual, em cima do código que já existe.

**Objetivo:** Os sete perfis da organização.

## 1. Antes de escrever código

- Veja as fotos desta tela em `lya-comandos/fotos/`: `perfis.webp`, `d-pessoas.webp`, `d-excluir.webp`.
- Leia `lya-comandos/medidas/13-perfis.md` e `lya-comandos/textos/13-perfis.json`.
- No protótipo (`lya-comandos/referencia/prototipo-lya.html`), a tela é a rota `perfis`: abra o arquivo no navegador com `#perfis` no fim do endereço e escolha o perfil em "Protótipo › Ver como".
- Leia na `lya-comandos/referencia/lya-ao-vivo.html` só as seções: "15 · Perfis e Permissões". O arquivo é grande: procure pelo título, não leia inteiro.
- Localize no projeto a página atual desta tela, com os componentes e serviços que ela usa, e entenda antes de mudar.

**Pare aqui e responda em até 15 linhas:** o que será reaproveitado, o que muda, quais dados a API já entrega e quais faltam. Espere o ok para continuar.

## 2. Como construir

- Aviso suave no topo quando há usuário sem perfil, com Revisar.
- Comparar perfis leva ao Mapa de acesso.

## 3. Estados que precisam existir

| Estado | Foto | Visto como | Observação |
|---|---|---|---|
| Lista | `perfis.webp` | Administrador do produto |  |

Além das fotos, trate também: carregando, lista ou conteúdo vazio, erro da API com "Tentar de novo" e sem permissão.

## 4. Janelas desta tela

| Janela | Foto | O que faz |
|---|---|---|
| Escolher usuários | `d-pessoas.webp` | Serve para grupo e perfil: busca, adicionar e lista de adicionados. |
| Confirmar exclusão | `d-excluir.webp` | Padrão de toda confirmação que apaga: o que muda, Cancelar e a ação em vermelho suave. |

## 5. Tudo o que se clica

Lista tirada do protótipo. Para ver o que cada ação faz, procure `case "nome-da-acao"` no arquivo do protótipo. Ações do menu lateral e do botão "Protótipo" não entram. Nomes e números das linhas são dados fictícios.

**Perfis e permissões**

| Texto no protótipo | Ação | Quantas |  |
|---|---|---|---|
| Revisar | `rev-open` |  |  |
| Enfermagem Gustavo Peixoto, Camila Ramos, Patrícia Vieira +4 (e os demais da lista) | `prf-open` | 7× |  |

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

**Perfis e permissões**

| Campo ou filtro | Tipo | Opções no protótipo | Texto de exemplo no campo | Obrigatório |
|---|---|---|---|---|
| Digite o nome do perfil | texto |  | Digite o nome do perfil |  |
| Ordenação | lista | Mais novo / Mais antigo / De A a Z / De Z a A |  |  |
| Registros por página | lista | 10 / 25 / 50 |  |  |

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

Nada novo identificado: usar os serviços que já existem. Se faltar algum dado, avisar em vez de inventar.

O que ainda não existe na API: criar o tipo e o serviço com dados de exemplo, atrás de uma chave desligada, e listar no fim o que o back precisa entregar.

## Pronto quando

- [ ] A tela bate com as fotos e as medidas em 1440×790, 1280×720 e 1920×1080, sem rolar a página.
- [ ] Em 390×844 e 768×1024 nada passa da largura.
- [ ] O aviso some quando não há ninguém sem perfil.
- [ ] Todas as ações da lista da seção 5 funcionam ou estão no resumo como dependência do back-end.
- [ ] Textos em português, inglês e espanhol nos arquivos de tradução do projeto.
- [ ] Teclado: Tab percorre tudo, foco visível, Esc fecha janelas e o foco volta para o botão de origem.
- [ ] Checagem de tipos, lint e testes da tela passam, sem quebrar os que já existiam.

Ao terminar, responda com: arquivos alterados, o que falta do back-end, o que ficou diferente do protótipo e por quê, e imagens da tela em 1440×790 e 1280×720. Não siga para a próxima tela.
