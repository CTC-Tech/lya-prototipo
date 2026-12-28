# Comando 43 de 48 · Versões dos documentos

Leia antes `lya-comandos/00-REGRAS.md` e siga tudo o que está lá. Construa **somente esta tela** no projeto atual, em cima do código que já existe.

**Objetivo:** Comparar o que a Lya escreveu com o que o médico salvou.

## 1. Antes de escrever código

- Veja as fotos desta tela em `lya-comandos/fotos/`: `versoes.webp`.
- Leia `lya-comandos/medidas/43-versoes-dos-documentos.md` e `lya-comandos/textos/43-versoes-dos-documentos.json`.
- No protótipo (`lya-comandos/referencia/prototipo-lya.html`), a tela é a rota `versoes`. Ela depende de um passo anterior: abra Histórico › Ver.
- Leia na `lya-comandos/referencia/lya-ao-vivo.html` só as seções: "08 · Histórico". O arquivo é grande: procure pelo título, não leia inteiro.
- Localize no projeto a página atual desta tela, com os componentes e serviços que ela usa, e entenda antes de mudar.

**Pare aqui e responda em até 15 linhas:** o que será reaproveitado, o que muda, quais dados a API já entrega e quais faltam. Espere o ok para continuar.

## 2. Como construir

- Lista de documentos à esquerda (230 px) e comparação à direita, com Alterações ou Lado a lado.
- Texto incluído em verde suave e removido em vermelho suave riscado.

## 3. Estados que precisam existir

| Estado | Foto | Visto como | Observação |
|---|---|---|---|
| Comparação | `versoes.webp` | Médico |  |

Além das fotos, trate também: carregando, lista ou conteúdo vazio, erro da API com "Tentar de novo" e sem permissão.

## 5. Tudo o que se clica

Lista tirada do protótipo. Para ver o que cada ação faz, procure `case "nome-da-acao"` no arquivo do protótipo. Ações do menu lateral e do botão "Protótipo" não entram. Nomes e números das linhas são dados fictícios.

**Versões dos documentos**

| Texto no protótipo | Ação | Quantas |  |
|---|---|---|---|
| Relatório clínico 3 trechos alterados EDITADO / Prescrição Sem alterações FINAL = LYA / Atestado médico 1 trecho alterado EDITADO / Orientações ao paciente Sem alterações FINAL = LYA | `ver-doc` | 4× |  |
| Alterações / Lado a lado | `ver-mode` | 2× |  |
| Copiar versão final / Baixar original (Lya) | `toast` | 2× |  |

## 6. Quem acessa

Permissão no protótipo: `clin` (qualquer permissão clínica).

- Abre para: Adm. produto, Adm. organização, Gestor, Médico, Enfermagem, Auditoria, B2C.
- Não abre para: Integração TI.
- Sem acesso, a tela mostra "Seu perfil não tem acesso a esta área".

- Mesma permissão do Histórico; Integração TI não acessa.

## 7. Back-end

- Duas versões de cada documento: a que a Lya gerou e a que o profissional salvou.

O que ainda não existe na API: criar o tipo e o serviço com dados de exemplo, atrás de uma chave desligada, e listar no fim o que o back precisa entregar.

## Pronto quando

- [ ] A tela bate com as fotos e as medidas em 1440×790, 1280×720 e 1920×1080, sem rolar a página.
- [ ] Em 390×844 e 768×1024 nada passa da largura.
- [ ] Só leitura: as duas versões ficam guardadas para auditoria.
- [ ] Todas as ações da lista da seção 5 funcionam ou estão no resumo como dependência do back-end.
- [ ] Textos em português, inglês e espanhol nos arquivos de tradução do projeto.
- [ ] Teclado: Tab percorre tudo, foco visível, Esc fecha janelas e o foco volta para o botão de origem.
- [ ] Checagem de tipos, lint e testes da tela passam, sem quebrar os que já existiam.

Ao terminar, responda com: arquivos alterados, o que falta do back-end, o que ficou diferente do protótipo e por quê, e imagens da tela em 1440×790 e 1280×720. Não siga para a próxima tela.
