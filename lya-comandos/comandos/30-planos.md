# Comando 30 de 48 · Planos

Leia antes `lya-comandos/00-REGRAS.md` e siga tudo o que está lá. Construa **somente esta tela** no projeto atual, em cima do código que já existe.

**Objetivo:** Comparar e contratar.

## 1. Antes de escrever código

- Veja as fotos desta tela em `lya-comandos/fotos/`: `planos.webp`, `d-lim.webp`, `d-amp.webp`.
- Leia `lya-comandos/medidas/30-planos.md` e `lya-comandos/textos/30-planos.json`.
- No protótipo (`lya-comandos/referencia/prototipo-lya.html`), a tela é a rota `planos`: abra o arquivo no navegador com `#planos` no fim do endereço e escolha o perfil em "Protótipo › Ver como".
- Leia na `lya-comandos/referencia/lya-ao-vivo.html` só as seções: "Uso, limites e travas"; "Limites por tipo de cliente". O arquivo é grande: procure pelo título, não leia inteiro.
- Localize no projeto a página atual desta tela, com os componentes e serviços que ela usa, e entenda antes de mudar.

**Pare aqui e responda em até 15 linhas:** o que será reaproveitado, o que muda, quais dados a API já entrega e quais faltam. Espere o ok para continuar.

## 2. Como construir

- Três colunas: Gratuito, Unlimited (recomendado) e Institucional.

## 3. Estados que precisam existir

| Estado | Foto | Visto como | Observação |
|---|---|---|---|
| Planos | `planos.webp` | Médico particular (B2C) |  |

Além das fotos, trate também: carregando, lista ou conteúdo vazio, erro da API com "Tentar de novo" e sem permissão.

## 4. Janelas desta tela

| Janela | Foto | O que faz |
|---|---|---|
| Limite de atendimentos atingido | `d-lim.webp` | Explica qual limite acabou, quando renova e leva a Planos. |
| Pedir mais perguntas | `d-amp.webp` | Pedido de mais perguntas quando o limite acaba; chega à Lya e ao gestor. |

## 5. Tudo o que se clica

Lista tirada do protótipo. Para ver o que cada ação faz, procure `case "nome-da-acao"` no arquivo do protótipo. Ações do menu lateral e do botão "Protótipo" não entram. Nomes e números das linhas são dados fictícios.

**Planos**

| Texto no protótipo | Ação | Quantas |  |
|---|---|---|---|
| Assinar Unlimited | `gdlg` |  |  |
| Falar com o time comercial | `toast` |  |  |

**Limite de atendimentos atingido**

| Texto no protótipo | Ação | Quantas |  |
|---|---|---|---|
| Fechar | `close` |  |  |

**Pedir mais perguntas**

| Texto no protótipo | Ação | Quantas |  |
|---|---|---|---|
| Cancelar | `close` |  |  |
| Enviar pedido | `amp-send` |  |  |

**Campos e filtros**

Nomes de pessoas nas opções são fictícios; no produto, vêm da API.

**Pedir mais perguntas**

| Campo ou filtro | Tipo | Opções no protótipo | Texto de exemplo no campo | Obrigatório |
|---|---|---|---|---|
| Observação (opcional) | texto longo |  | Por exemplo: quantas perguntas a mais você precisa |  |

## 6. Quem acessa

Permissão no protótipo: `livre`.

- Abre para: Adm. produto, Adm. organização, Gestor, Médico, Enfermagem, Auditoria, Integração TI, B2C.
- Não abre para: ninguém.
- Sem acesso, a tela mostra "Seu perfil não tem acesso a esta área".

- Aparece no menu e na busca só para o B2C.

## 7. Back-end

- Plano Limitado: em aberto. Não criar.

O que ainda não existe na API: criar o tipo e o serviço com dados de exemplo, atrás de uma chave desligada, e listar no fim o que o back precisa entregar.

## 8. Em aberto: não decidir sozinho

- Plano Limitado (B2C): Em aberto: definir com o PM antes de criar o plano. (com Produto e PM)

## Pronto quando

- [ ] A tela bate com as fotos e as medidas em 1440×790, 1280×720 e 1920×1080, sem rolar a página.
- [ ] Em 390×844 e 768×1024 nada passa da largura.
- [ ] O plano atual mostra o botão desativado.
- [ ] O plano Limitado ainda não está nesta tela (veja Pendências).
- [ ] Todas as ações da lista da seção 5 funcionam ou estão no resumo como dependência do back-end.
- [ ] Textos em português, inglês e espanhol nos arquivos de tradução do projeto.
- [ ] Teclado: Tab percorre tudo, foco visível, Esc fecha janelas e o foco volta para o botão de origem.
- [ ] Checagem de tipos, lint e testes da tela passam, sem quebrar os que já existiam.

Ao terminar, responda com: arquivos alterados, o que falta do back-end, o que ficou diferente do protótipo e por quê, e imagens da tela em 1440×790 e 1280×720. Não siga para a próxima tela.
