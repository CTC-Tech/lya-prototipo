# Comando 47 de 48 · Ajuda

Leia antes `lya-comandos/00-REGRAS.md` e siga tudo o que está lá. Construa **somente esta tela** no projeto atual, em cima do código que já existe.

**Objetivo:** Caminhos para a documentação.

## 1. Antes de escrever código

- Veja as fotos desta tela em `lya-comandos/fotos/`: `ajuda.webp`, `d-video.webp`.
- Leia `lya-comandos/medidas/47-ajuda.md` e `lya-comandos/textos/47-ajuda.json`.
- No protótipo (`lya-comandos/referencia/prototipo-lya.html`), a tela é a rota `ajuda`: abra o arquivo no navegador com `#ajuda` no fim do endereço e escolha o perfil em "Protótipo › Ver como".
- Leia na `lya-comandos/referencia/lya-ao-vivo.html` só as seções: "22 · Suporte"; "Primeiros passos: jornada inicial do cliente". O arquivo é grande: procure pelo título, não leia inteiro.
- Localize no projeto a página atual desta tela, com os componentes e serviços que ela usa, e entenda antes de mudar.

**Pare aqui e responda em até 15 linhas:** o que será reaproveitado, o que muda, quais dados a API já entrega e quais faltam. Espere o ok para continuar.

## 2. Como construir

- Quatro atalhos em linha, sem cartão.

**Cuidados neste projeto**

- O vídeo ainda não existe: mostrar o espaço Vídeo em breve.

## 3. Estados que precisam existir

| Estado | Foto | Visto como | Observação |
|---|---|---|---|
| Atalhos | `ajuda.webp` | Médico |  |

Além das fotos, trate também: carregando, lista ou conteúdo vazio, erro da API com "Tentar de novo" e sem permissão.

## 4. Janelas desta tela

| Janela | Foto | O que faz |
|---|---|---|
| Vídeo dos primeiros passos | `d-video.webp` | Espaço do vídeo de 90 segundos; o vídeo ainda não existe. |

## 5. Tudo o que se clica

Lista tirada do protótipo. Para ver o que cada ação faz, procure `case "nome-da-acao"` no arquivo do protótipo. Ações do menu lateral e do botão "Protótipo" não entram. Nomes e números das linhas são dados fictícios.

**Vídeo dos primeiros passos**

| Texto no protótipo | Ação | Quantas |  |
|---|---|---|---|
| Fechar | `close` |  |  |

## 6. Quem acessa

Permissão no protótipo: `livre`.

- Abre para: Adm. produto, Adm. organização, Gestor, Médico, Enfermagem, Auditoria, Integração TI, B2C.
- Não abre para: ninguém.
- Sem acesso, a tela mostra "Seu perfil não tem acesso a esta área".

- Todos os perfis.

## 7. Back-end

Nada novo identificado: usar os serviços que já existem. Se faltar algum dado, avisar em vez de inventar.

O que ainda não existe na API: criar o tipo e o serviço com dados de exemplo, atrás de uma chave desligada, e listar no fim o que o back precisa entregar.

## Pronto quando

- [ ] A tela bate com as fotos e as medidas em 1440×790, 1280×720 e 1920×1080, sem rolar a página.
- [ ] Em 390×844 e 768×1024 nada passa da largura.
- [ ] No menu, Ajuda abre a documentação em outra aba.
- [ ] Todas as ações da lista da seção 5 funcionam ou estão no resumo como dependência do back-end.
- [ ] Textos em português, inglês e espanhol nos arquivos de tradução do projeto.
- [ ] Teclado: Tab percorre tudo, foco visível, Esc fecha janelas e o foco volta para o botão de origem.
- [ ] Checagem de tipos, lint e testes da tela passam, sem quebrar os que já existiam.

Ao terminar, responda com: arquivos alterados, o que falta do back-end, o que ficou diferente do protótipo e por quê, e imagens da tela em 1440×790 e 1280×720. Não siga para a próxima tela.
