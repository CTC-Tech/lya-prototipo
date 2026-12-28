# Comando 14 de 48 · Auditoria

Leia antes `lya-comandos/00-REGRAS.md` e siga tudo o que está lá. Construa **somente esta tela** no projeto atual, em cima do código que já existe.

**Objetivo:** Quem alterou o quê e quando.

## 1. Antes de escrever código

- Veja as fotos desta tela em `lya-comandos/fotos/`: `auditoria.webp`.
- Leia `lya-comandos/medidas/14-auditoria.md` e `lya-comandos/textos/14-auditoria.json`.
- No protótipo (`lya-comandos/referencia/prototipo-lya.html`), a tela é a rota `auditoria`: abra o arquivo no navegador com `#auditoria` no fim do endereço e escolha o perfil em "Protótipo › Ver como".
- Leia na `lya-comandos/referencia/lya-ao-vivo.html` só as seções: "18 · Auditoria". O arquivo é grande: procure pelo título, não leia inteiro.
- Localize no projeto a página atual desta tela, com os componentes e serviços que ela usa, e entenda antes de mudar.

**Pare aqui e responda em até 15 linhas:** o que será reaproveitado, o que muda, quais dados a API já entrega e quais faltam. Espere o ok para continuar.

## 2. Como construir

- Data e hora na mesma linha. Ação em etiqueta: Alteração, Criação e Exclusão.
- A seta abre os campos alterados.

## 3. Estados que precisam existir

| Estado | Foto | Visto como | Observação |
|---|---|---|---|
| Lista | `auditoria.webp` | Administrador do produto |  |

Além das fotos, trate também: carregando, lista ou conteúdo vazio, erro da API com "Tentar de novo" e sem permissão.

## 5. Tudo o que se clica

Lista tirada do protótipo. Para ver o que cada ação faz, procure `case "nome-da-acao"` no arquivo do protótipo. Ações do menu lateral e do botão "Protótipo" não entram. Nomes e números das linhas são dados fictícios.

**Auditoria**

| Texto no protótipo | Ação | Quantas |  |
|---|---|---|---|
| Atualizar | `aud-refresh` |  |  |
| Ver os campos alterados de Administração Aurora / Ver os campos alterados de Pediatria / Ver os campos alterados de Cardiologia / Ver os campos alterados de Médico / Ver os campos alterados de Clínica Médica / Ver os campos alterados de Bianca Moreira / Ver os campos alterados de Alergias / Ver os campos alterados de Teste | `aud-x` | 10× |  |
| Página anterior / 1 / 2 / 4 / 5 / Próxima página | `pg` | 6× | algum desativado neste estado |

**Campos e filtros**

Nomes de pessoas nas opções são fictícios; no produto, vêm da API.

**Auditoria**

| Campo ou filtro | Tipo | Opções no protótipo | Texto de exemplo no campo | Obrigatório |
|---|---|---|---|---|
| Buscar | texto |  | Nome do item ou de quem alterou |  |
| Tipo | lista | Todos os tipos / Prompt / Agente / Grupo / Categoria / Comportamento / Perfil |  |  |
| Ação | lista | Todas as ações / Criação / Alteração / Exclusão |  |  |
| Registros por página | lista | 10 / 25 / 50 |  |  |

## 6. Quem acessa

Permissão no protótipo: `aud_view`.

- Abre para: Adm. produto, Adm. organização, Gestor, Auditoria.
- Não abre para: Médico, Enfermagem, Integração TI, B2C.
- Sem acesso, a tela mostra "Seu perfil não tem acesso a esta área".

- Administradores, gestor e auditoria, só leitura.

## 7. Back-end

- Eventos de auditoria dos recursos novos (calculadoras, anexos, siglário, mapeamentos).

O que ainda não existe na API: criar o tipo e o serviço com dados de exemplo, atrás de uma chave desligada, e listar no fim o que o back precisa entregar.

## Pronto quando

- [ ] A tela bate com as fotos e as medidas em 1440×790, 1280×720 e 1920×1080, sem rolar a página.
- [ ] Em 390×844 e 768×1024 nada passa da largura.
- [ ] Encerrar, exportar e ver payload também geram registro.
- [ ] Todas as ações da lista da seção 5 funcionam ou estão no resumo como dependência do back-end.
- [ ] Textos em português, inglês e espanhol nos arquivos de tradução do projeto.
- [ ] Teclado: Tab percorre tudo, foco visível, Esc fecha janelas e o foco volta para o botão de origem.
- [ ] Checagem de tipos, lint e testes da tela passam, sem quebrar os que já existiam.

Ao terminar, responda com: arquivos alterados, o que falta do back-end, o que ficou diferente do protótipo e por quê, e imagens da tela em 1440×790 e 1280×720. Não siga para a próxima tela.
