# Comando 34 de 48 · Fale com a Lya

Leia antes `lya-comandos/00-REGRAS.md` e siga tudo o que está lá. Construa **somente esta tela** no projeto atual, em cima do código que já existe.

**Objetivo:** Conversa de apoio ao médico, com fontes. Não gera documentos.

## 1. Antes de escrever código

- Veja as fotos desta tela em `lya-comandos/fotos/`: `chat.webp`, `d-amp.webp`.
- Leia `lya-comandos/medidas/34-fale-com-a-lya.md` e `lya-comandos/textos/34-fale-com-a-lya.json`.
- No protótipo (`lya-comandos/referencia/prototipo-lya.html`), a tela é a rota `chat`: abra o arquivo no navegador com `#chat` no fim do endereço e escolha o perfil em "Protótipo › Ver como".
- Leia na `lya-comandos/referencia/lya-ao-vivo.html` só as seções: "05 · Fale com a Lya"; "05 · Fale com a Lya: respostas com citações e fontes"; "Separar pergunta do atendimento e pergunta geral"; "Uso, limites e travas". O arquivo é grande: procure pelo título, não leia inteiro.
- Esta tela não existe hoje no projeto: criar. Localize antes os componentes parecidos que dá para reaproveitar.

**Pare aqui e responda em até 15 linhas:** o que será reaproveitado, o que muda, quais dados a API já entrega e quais faltam. Espere o ok para continuar.

## 2. Como construir

- Lista de conversas à esquerda (260 px) e conversa à direita. Só a lista e as mensagens rolam por dentro.
- Antes da primeira pergunta: título, caixa de texto e três sugestões.

**Cuidados neste projeto**

- Sem fonte segura, a resposta é a frase padrão da seção; nunca inventar.

## 3. Estados que precisam existir

| Estado | Foto | Visto como | Observação |
|---|---|---|---|
| Conversa nova | `chat.webp` | Médico |  |

Além das fotos, trate também: carregando, lista ou conteúdo vazio, erro da API com "Tentar de novo" e sem permissão.

## 4. Janelas desta tela

| Janela | Foto | O que faz |
|---|---|---|
| Pedir mais perguntas | `d-amp.webp` | Pedido de mais perguntas quando o limite acaba; chega à Lya e ao gestor. |

## 5. Tudo o que se clica

Lista tirada do protótipo. Para ver o que cada ação faz, procure `case "nome-da-acao"` no arquivo do protótipo. Ações do menu lateral e do botão "Protótipo" não entram. Nomes e números das linhas são dados fictícios.

**Fale com a Lya**

| Texto no protótipo | Ação | Quantas |  |
|---|---|---|---|
| Nova conversa | `chat-new` |  |  |
| Mesalazina x corticoide na RCU Paulo Mendes 09:32 / Margem para lesão pigmentada Fernando Oliveira 08:50 / Losartana com ibuprofeno Sem paciente 08:15 / Amoxicilina com anticoagulante Sem paciente 17:40 / Dose na rinossinusite aguda Sem paciente 11:05 / Gravidade na colite aguda Paulo Mendes Ter / Critérios ABCDE do melanoma Sem paciente Seg | `chat-load` | 7× |  |
| Mais opções | `chat-plus` |  |  |
| Fontes 3 de 3 | `chat-fontes` |  |  |
| Ditar pergunta | `chat-dict` |  |  |
| Enviar | `chat-send` |  |  |
| Prompts salvos | `chat-prompts` |  |  |
| Experimentar | `c-ask` | 3× |  |

**Pedir mais perguntas**

| Texto no protótipo | Ação | Quantas |  |
|---|---|---|---|
| Cancelar | `close` |  |  |
| Enviar pedido | `amp-send` |  |  |

**Campos e filtros**

Nomes de pessoas nas opções são fictícios; no produto, vêm da API.

**Fale com a Lya**

| Campo ou filtro | Tipo | Opções no protótipo | Texto de exemplo no campo | Obrigatório |
|---|---|---|---|---|
| Buscar conversa | texto |  | Buscar conversa ou paciente |  |
| Pergunta para a Lya | texto longo |  | Fale com a Lya |  |
| Arquivos | arquivo |  |  |  |

**Pedir mais perguntas**

| Campo ou filtro | Tipo | Opções no protótipo | Texto de exemplo no campo | Obrigatório |
|---|---|---|---|---|
| Observação (opcional) | texto longo |  | Por exemplo: quantas perguntas a mais você precisa |  |

## 6. Quem acessa

Permissão no protótipo: `at_chat`.

- Abre para: Adm. produto, Adm. organização, Gestor, Médico, B2C.
- Não abre para: Enfermagem, Auditoria, Integração TI.
- Sem acesso, a tela mostra "Seu perfil não tem acesso a esta área".

- Administradores, gestor, médico e B2C. Enfermagem, auditoria e TI não usam.
- O limite de interações vem do plano ou do parâmetro perfil_limite_chat.

## 7. Back-end

- Função nova: conversa, contexto do atendimento, fontes citadas e limites por plano.

O que ainda não existe na API: criar o tipo e o serviço com dados de exemplo, atrás de uma chave desligada, e listar no fim o que o back precisa entregar.

## 8. Em aberto: não decidir sozinho

- Anexos: limites propostos: 20 MB por arquivo, 10 arquivos e 30 páginas são proposta; decidir também se a primeira fase só guarda. (com Produto)

## Pronto quando

- [ ] A tela bate com as fotos e as medidas em 1440×790, 1280×720 e 1920×1080, sem rolar a página.
- [ ] Em 390×844 e 768×1024 nada passa da largura.
- [ ] Pedido de documento recebe a explicação de que o chat não gera documentos.
- [ ] Todas as ações da lista da seção 5 funcionam ou estão no resumo como dependência do back-end.
- [ ] Textos em português, inglês e espanhol nos arquivos de tradução do projeto.
- [ ] Teclado: Tab percorre tudo, foco visível, Esc fecha janelas e o foco volta para o botão de origem.
- [ ] Checagem de tipos, lint e testes da tela passam, sem quebrar os que já existiam.

Ao terminar, responda com: arquivos alterados, o que falta do back-end, o que ficou diferente do protótipo e por quê, e imagens da tela em 1440×790 e 1280×720. Não siga para a próxima tela.
