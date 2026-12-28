# Comando 42 de 48 · Atendimento anterior

Leia antes `lya-comandos/00-REGRAS.md` e siga tudo o que está lá. Construa **somente esta tela** no projeto atual, em cima do código que já existe.

**Objetivo:** Consultar o que foi feito antes sem sair do atendimento em andamento.

## 1. Antes de escrever código

- Veja as fotos desta tela em `lya-comandos/fotos/`: `anterior.webp`.
- Leia `lya-comandos/medidas/42-atendimento-anterior.md` e `lya-comandos/textos/42-atendimento-anterior.json`.
- No protótipo (`lya-comandos/referencia/prototipo-lya.html`), a tela é a rota `anterior`. Ela depende de um passo anterior: abra um atendimento anterior pela ficha do paciente.
- Leia na `lya-comandos/referencia/lya-ao-vivo.html` só as seções: "08 · Histórico". O arquivo é grande: procure pelo título, não leia inteiro.
- Localize no projeto a página atual desta tela, com os componentes e serviços que ela usa, e entenda antes de mudar.

**Pare aqui e responda em até 15 linhas:** o que será reaproveitado, o que muda, quais dados a API já entrega e quais faltam. Espere o ok para continuar.

## 2. Como construir

- Faixa no topo com Voltar ao atendimento. Texto à esquerda; combinado e documentos à direita.
- "Trazer para o relatório de hoje" fica logo abaixo de cada trecho.

## 3. Estados que precisam existir

| Estado | Foto | Visto como | Observação |
|---|---|---|---|
| Leitura | `anterior.webp` | Médico |  |

Além das fotos, trate também: carregando, lista ou conteúdo vazio, erro da API com "Tentar de novo" e sem permissão.

## 5. Tudo o que se clica

Lista tirada do protótipo. Para ver o que cada ação faz, procure `case "nome-da-acao"` no arquivo do protótipo. Ações do menu lateral e do botão "Protótipo" não entram. Nomes e números das linhas são dados fictícios.

**Atendimento anterior**

| Texto no protótipo | Ação | Quantas |  |
|---|---|---|---|
| Baixar PDF | `toast` |  |  |
| Trazer para o relatório de hoje | `c-bring` | 3× |  |

## 6. Quem acessa

Permissão no protótipo: `clin` (qualquer permissão clínica).

- Abre para: Adm. produto, Adm. organização, Gestor, Médico, Enfermagem, Auditoria, B2C.
- Não abre para: Integração TI.
- Sem acesso, a tela mostra "Seu perfil não tem acesso a esta área".

- Quem não atende vê "Voltar ao Histórico" no lugar de "Voltar ao atendimento".

## 7. Back-end

Nada novo identificado: usar os serviços que já existem. Se faltar algum dado, avisar em vez de inventar.

O que ainda não existe na API: criar o tipo e o serviço com dados de exemplo, atrás de uma chave desligada, e listar no fim o que o back precisa entregar.

## Pronto quando

- [ ] A tela bate com as fotos e as medidas em 1440×790, 1280×720 e 1920×1080, sem rolar a página.
- [ ] Em 390×844 e 768×1024 nada passa da largura.
- [ ] A escuta do atendimento em andamento continua.
- [ ] Todas as ações da lista da seção 5 funcionam ou estão no resumo como dependência do back-end.
- [ ] Textos em português, inglês e espanhol nos arquivos de tradução do projeto.
- [ ] Teclado: Tab percorre tudo, foco visível, Esc fecha janelas e o foco volta para o botão de origem.
- [ ] Checagem de tipos, lint e testes da tela passam, sem quebrar os que já existiam.

Ao terminar, responda com: arquivos alterados, o que falta do back-end, o que ficou diferente do protótipo e por quê, e imagens da tela em 1440×790 e 1280×720. Não siga para a próxima tela.
